import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { createReadStream, existsSync, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hasDatabase, migrate, sql, tx } from "./db.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const hosted = process.env.VERCEL === "1" || Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME);
const port = Number(process.env.PORT) || 3000;
const sessionDays = 30;
const nickPattern = /^[\p{L}\p{N}_-]{3,24}$/u;
let dummyHash = "";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".glb": "model/gltf-binary",
  ".orbiz": "application/octet-stream",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8",
};

let starting;

function startup() {
  starting ??= prepare().catch((error) => {
    console.error(error?.code || "prepare failed");
  });
  return starting;
}

export default function handler(req, res) {
  return onRequest(req, res);
}

async function onRequest(req, res) {
  try {
    await startup();
    const url = new URL(req.url || "/", "http://library.local");
    if (url.pathname.startsWith("/api/")) {
      await api(req, res, url);
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      send(res, 405, "Method not allowed", "text/plain; charset=utf-8");
      return;
    }
    file(req, res, url.pathname);
  } catch (error) {
    const status = Number(error.status) || 500;
    if (status >= 500) console.error(error.code || "request failed");
    const fallback = status === 413 ? "Слишком большой запрос." : "Сервер не смог выполнить запрос.";
    if (!res.headersSent) json(res, status, { error: status < 500 && error.message ? error.message : fallback });
  }
}

if (!hosted) {
  startup().then(() => {
    createServer(onRequest).listen(port, "0.0.0.0", () => {
      console.log(`library listening on ${port}`);
    });
  });
}

async function prepare() {
  dummyHash = await hashPassword(randomBytes(32).toString("hex"));
  if (process.env.SUPABASE_DB_URL?.trim() || process.env.DATABASE_URL?.trim()) {
    await migrate();
  }
  await ensureAdmin();
}

async function ensureAdmin() {
  if (!hasDatabase()) return;
  const nick = process.env.ADMIN_NICK?.trim() ?? "";
  const password = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (!nickPattern.test(nick) || password.length < 10 || password.length > 120) return;
  try {
  const passwordHash = await hashPassword(password);
  await sql(
    `insert into users (id, nick, password_hash, role)
     values ($1, $2, $3, 'admin')
     on conflict (nick) do update
       set password_hash = excluded.password_hash, role = 'admin'`,
    [randomBytes(16).toString("hex"), nick, passwordHash],
  );
  } catch (error) {
    console.error(error.code || "admin setup failed");
  }
}

async function api(req, res, url) {
  const route = url.pathname.slice(5);
  if (!hasDatabase() && route !== "catalog") {
    json(res, 503, { error: "База Supabase ещё не подключена." });
    return;
  }
  if (req.method === "GET" && route === "catalog") {
    json(res, 200, { items: [], hidden: [], starred: [] });
    return;
  }
  if (req.method === "GET" && route === "me") {
    const user = await currentUser(req);
    json(res, 200, { user: user ? publicUser(user) : null });
    return;
  }
  if (req.method === "POST") {
    assertWrite(req);
    const body = await readJson(req);
    if (route === "login") return login(req, res, body);
    if (route === "register") return register(req, res, body);
    if (route === "logout") return logout(req, res);
    if (route === "invite") return invite(req, res, body);
  }
  if (req.method === "GET") {
    const user = await currentUser(req);
    if (route === "summary") {
      requireUser(user);
      json(res, 200, { pending: 0, reports: 0, messages: 0 });
      return;
    }
    if (route === "queue" || route === "mine" || route === "messages" || route === "history" || route === "reports" || route === "admin-assets") {
      if (route !== "mine" && route !== "messages") requireAdmin(user);
      else requireUser(user);
      json(res, 200, { items: [], events: [], more: false });
      return;
    }
    if (route === "admin-members") return members(res, user, url);
    if (route === "profile") return profile(res, url, user);
  }
  json(res, 404, { error: "Такого запроса нет." });
}

async function login(req, res, body) {
  const nickHash = sha("login:" + String(body.nick ?? "").trim().toLowerCase().slice(0, 24));
  await assertAttemptBudget(nickHash, 8);
  let nick;
  let password;
  try {
    nick = cleanNick(body.nick);
    password = cleanPassword(body.password);
  } catch (error) {
    await sql(
      "insert into login_attempts (nick_hash, ip_hash) values ($1, $2)",
      [nickHash, connectionHash(req)],
    );
    throw error;
  }
  const rows = await sql(
    "select id, nick, role, password_hash from users where lower(nick) = lower($1)",
    [nick],
  );
  const user = rows[0];
  const ok = await verifyPassword(password, user?.password_hash ?? dummyHash);
  if (!user || !ok) {
    await sql(
      "insert into login_attempts (nick_hash, ip_hash) values ($1, $2)",
      [nickHash, connectionHash(req)],
    );
    json(res, 401, { error: "Неверный ник или пароль." });
    return;
  }
  await startSession(res, req, user);
  json(res, 200, { user: publicUser(user) });
}

async function register(req, res, body) {
  const nick = cleanNick(body.nick);
  const password = cleanPassword(body.password);
  const registerBucket = sha("register");
  await assertAttemptBudget(registerBucket, 20);
  await sql(
    "insert into login_attempts (nick_hash, ip_hash) values ($1, $2)",
    [registerBucket, connectionHash(req)],
  );
  const code = String(body.code ?? "").trim();
  if (!/^[A-Za-z0-9_-]{20,80}$/.test(code)) {
    json(res, 400, { error: "Код приглашения недействителен." });
    return;
  }
  const passwordHash = await hashPassword(password);
  const codeHash = sha(code);
  let created;
  try {
    created = await tx(async (q) => {
      const invites = await q(
        `select role from invites
         where code_hash = $1 and used_at is null
         for update`,
        [codeHash],
      );
      if (!invites[0]) {
        const error = new Error("bad code");
        error.status = 400;
        throw error;
      }
      const taken = await q(
        "select id from users where lower(nick) = lower($1)",
        [nick],
      );
      if (taken[0]) {
        const error = new Error("taken");
        error.status = 409;
        throw error;
      }
      const id = randomBytes(16).toString("hex");
      const inserted = await q(
        `insert into users (id, nick, password_hash, role)
         values ($1, $2, $3, $4)
         returning id, nick, role`,
        [id, nick, passwordHash, invites[0].role],
      );
      const used = await q(
        `update invites
         set used_by = $2, used_at = now()
         where code_hash = $1 and used_at is null
         returning code_hash`,
        [codeHash, inserted[0].id],
      );
      if (!used[0]) {
        const error = new Error("bad code");
        error.status = 400;
        throw error;
      }
      return inserted[0];
    });
  } catch (error) {
    if (error.status === 409 || error.code === "23505") {
      json(res, 409, { error: "Этот ник уже занят." });
      return;
    }
    if (error.status === 400) {
      json(res, 400, { error: "Код приглашения недействителен." });
      return;
    }
    throw error;
  }
  await startSession(res, req, created);
  json(res, 200, { user: publicUser(created) });
}

async function logout(req, res) {
  const token = readCookie(req, "library_session");
  if (token) await sql("delete from sessions where token_hash = $1", [sha(token)]);
  res.setHeader("set-cookie", sessionCookie("", req, 0));
  json(res, 200, { ok: true });
}

async function invite(req, res, body) {
  const user = await currentUser(req);
  requireAdmin(user);
  const role = body.role === "admin" ? "admin" : body.role === "author" || body.role == null ? "author" : "";
  if (!role) {
    json(res, 400, { error: "Неизвестная роль." });
    return;
  }
  const open = await sql(
    `select count(*)::int as n from invites
     where role = $1 and used_at is null and created_by = $2`,
    [role, user.id],
  );
  if (Number(open[0]?.n ?? 0) >= 12) {
    json(res, 429, { error: "Слишком много неиспользованных кодов. Сначала передайте уже созданные." });
    return;
  }
  const code = randomBytes(18).toString("base64url");
  await sql(
    "insert into invites (code_hash, role, created_by) values ($1, $2, $3)",
    [sha(code), role, user.id],
  );
  json(res, 200, { code });
}

async function members(res, user, url) {
  requireAdmin(user);
  const q = url.searchParams.get("q")?.trim().slice(0, 24) ?? "";
  const role = url.searchParams.get("role") === "admin" || url.searchParams.get("role") === "author"
    ? url.searchParams.get("role")
    : "";
  const offset = Math.min(Math.max(Number(url.searchParams.get("offset")) || 0, 0), 10000);
  const counts = await sql(
    `select count(*)::int as total,
            count(*) filter (where role = 'admin')::int as admins
     from users`,
  );
  const items = await sql(
    `select nick, role from users
     where ($1 = '' or nick ilike $2)
       and ($3 = '' or role = $3)
     order by nick
     limit 40 offset $4`,
    [q, `%${q.replace(/[%_\\]/g, "\\$&")}%`, role, offset],
  );
  json(res, 200, {
    total: Number(counts[0]?.total ?? 0),
    admins: Number(counts[0]?.admins ?? 0),
    items,
    more: items.length === 40,
  });
}

async function profile(res, url, user) {
  requireUser(user);
  const nick = url.searchParams.get("nick")?.trim() ?? "";
  if (!nickPattern.test(nick)) {
    json(res, 404, { error: "Такого аккаунта нет." });
    return;
  }
  const rows = await sql(
    "select nick, role from users where lower(nick) = lower($1)",
    [nick],
  );
  if (!rows[0]) {
    json(res, 404, { error: "Такого аккаунта нет." });
    return;
  }
  json(res, 200, { profile: rows[0], items: [], more: false });
}

async function startSession(res, req, user) {
  const token = randomBytes(32).toString("base64url");
  await sql(
    `insert into sessions (token_hash, user_id, expires_at)
     values ($1, $2, now() + interval '30 days')`,
    [sha(token), user.id],
  );
  res.setHeader("set-cookie", sessionCookie(token, req, sessionDays * 24 * 60 * 60));
}

async function currentUser(req) {
  const token = readCookie(req, "library_session");
  if (!token) return null;
  const rows = await sql(
    `select u.id, u.nick, u.role
     from sessions s
     join users u on u.id = s.user_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [sha(token)],
  );
  return rows[0] ?? null;
}

function requireUser(user) {
  if (!user) {
    const error = new Error("Войдите в аккаунт.");
    error.status = 401;
    throw error;
  }
}

function requireAdmin(user) {
  requireUser(user);
  if (user.role !== "admin") {
    const error = new Error("Этот раздел доступен администраторам.");
    error.status = 403;
    throw error;
  }
}

function publicUser(user) {
  return { nick: user.nick, role: user.role };
}

function cleanNick(value) {
  const nick = String(value ?? "").trim();
  if (!nickPattern.test(nick)) {
    const error = new Error("Ник: от 3 до 24 букв, цифр, _ или -.");
    error.status = 400;
    throw error;
  }
  return nick;
}

function cleanPassword(value) {
  const password = String(value ?? "");
  if (password.length < 10 || password.length > 120) {
    const error = new Error("Пароль: от 10 до 120 символов.");
    error.status = 400;
    throw error;
  }
  return password;
}

function hashPassword(password) {
  const salt = randomBytes(16);
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => {
      if (error) reject(error);
      else resolve(`scrypt$16384$8$1$${salt.toString("hex")}$${key.toString("hex")}`);
    });
  });
}

function verifyPassword(password, stored) {
  const parts = String(stored).split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return Promise.resolve(false);
  const salt = Buffer.from(parts[4], "hex");
  const expected = Buffer.from(parts[5], "hex");
  if (salt.length !== 16 || expected.length !== 64) return Promise.resolve(false);
  return new Promise((resolve) => {
    scrypt(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => {
      resolve(!error && key.length === expected.length && timingSafeEqual(key, expected));
    });
  });
}

async function assertAttemptBudget(bucket, limit) {
  await sql("delete from login_attempts where created_at < now() - interval '1 day'");
  const rows = await sql(
    `select count(*)::int as n from login_attempts
     where nick_hash = $1 and created_at > now() - interval '15 minutes'`,
    [bucket],
  );
  if (Number(rows[0]?.n ?? 0) >= limit) {
    const error = new Error("Слишком много попыток. Подождите четверть часа.");
    error.status = 429;
    throw error;
  }
}

function sha(value) {
  return createHash("sha256").update(value).digest("hex");
}

function connectionHash(req) {
  return sha(req.socket.remoteAddress || "local");
}

function assertWrite(req) {
  const site = req.headers["sec-fetch-site"];
  if (site === "same-origin" || site === "none") return;
  if (site) {
    const error = new Error("Обновите страницу и повторите действие.");
    error.status = 403;
    throw error;
  }
  const origin = req.headers.origin;
  if (!origin || origin === "null") {
    const error = new Error("Обновите страницу и повторите действие.");
    error.status = 403;
    throw error;
  }
}

function readCookie(req, name) {
  const header = req.headers.cookie;
  if (!header) return "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

function sessionCookie(token, req, maxAge) {
  const secure =
    req.headers["x-forwarded-proto"] === "https" ||
    (process.env.NODE_ENV === "production" && req.headers["x-forwarded-proto"] !== "http");
  const parts = [
    `library_session=${encodeURIComponent(token)}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${maxAge}`,
  ];
  if (secure && maxAge > 0) parts.push("Secure");
  return parts.join("; ");
}

function readJson(req) {
  return readBody(req).then((raw) => {
    if (!raw.length) return {};
    const type = String(req.headers["content-type"] || "");
    if (!type.includes("application/json")) {
      const error = new Error("Нужен запрос в формате JSON.");
      error.status = 415;
      throw error;
    }
    try {
      const value = JSON.parse(raw.toString("utf8"));
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        const error = new Error("Нужен объект JSON.");
        error.status = 400;
        throw error;
      }
      return value;
    } catch (error) {
      if (error.status) throw error;
      const bad = new Error("Не удалось прочитать запрос.");
      bad.status = 400;
      throw bad;
    }
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 65536) {
        const error = new Error("too big");
        error.status = 413;
        reject(error);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function siteRoot() {
  const candidates = [path.resolve(here, "../public"), path.resolve("public")];
  return candidates.find((dir) => existsSync(path.join(dir, "index.html"))) || candidates[0];
}

function file(req, res, pathname) {
  let name = pathname === "/" ? "/index.html" : pathname;
  if (name.includes("\0")) {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  const root = siteRoot();
  if (!existsSync(root)) {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  const target = path.resolve(root, `.${name}`);
  let realRoot;
  try {
    realRoot = realpathSync(root);
  } catch {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  if (target !== root && !target.startsWith(root + path.sep)) {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  if (!existsSync(target) || !statSync(target).isFile()) {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  let real;
  try {
    real = realpathSync(target);
  } catch {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  if (real !== realRoot && !real.startsWith(realRoot + path.sep)) {
    send(res, 404, "Нет такой страницы.", "text/plain; charset=utf-8");
    return;
  }
  const type = types[path.extname(target).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, headers(type));
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(target).pipe(res);
}

function json(res, status, value) {
  const body = JSON.stringify(value);
  res.writeHead(status, headers("application/json; charset=utf-8"));
  res.end(body);
}

function send(res, status, body, type) {
  res.writeHead(status, headers(type));
  res.end(body);
}

function headers(type) {
  return {
    "content-type": type,
    "content-security-policy":
      "default-src 'self'; img-src 'self' blob: data:; style-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'",
    "x-content-type-options": "nosniff",
    "referrer-policy": "same-origin",
    "cache-control": "no-store",
  };
}

process.on("unhandledRejection", (error) => {
  console.error(error?.code || "unhandled");
});
