// Orbiz Library — Edge Function для загрузки и удаления файлов.
// Авторизация — собственный токен сессии (не Supabase JWT), поэтому функция
// разворачивается с --no-verify-jwt и сама проверяет токен через SQL (RPC svc_*).
//
// Действия (POST, JSON или заголовок x-orbiz-action):
//   prepare { token, title, description, filename, mime, size } -> { id, path, upload_url }
//   finish  { token, id }                                      -> { ok, id }
//   delete  { token, id }                                      -> { ok }   (только админ)
//   delete_account    { token, password, confirm }             -> { ok }   (свой аккаунт, кроме админа)
//   admin_delete_user { token, nick }                          -> { ok }   (только админ, не админа)
//
// Переменные окружения SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY Supabase задаёт сам.
// Необязательная ORBIZ_ALLOWED_ORIGINS — список origin через запятую.

import { createClient } from "npm:@supabase/supabase-js@2";

const BUCKET = "orbiz-library";
const MAX_SIZE = 52428800;

const allowedOrigins = (Deno.env.get("ORBIZ_ALLOWED_ORIGINS") ??
  "https://lewontiocyber.github.io,http://localhost:8000,http://127.0.0.1:8000")
  .split(",").map((s) => s.trim()).filter(Boolean);

const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") ?? "";
  const allow = allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  return {
    "access-control-allow-origin": allow,
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "authorization, apikey, content-type, x-client-info, x-orbiz-action",
    "access-control-max-age": "86400",
    "vary": "origin",
  };
}

function reply(req: Request, status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function statusFromError(error: { code?: string; message?: string }): number {
  const code = error?.code ?? "";
  if (/^PT\d{3}$/.test(code)) return Number(code.slice(2));
  if (code === "42501") return 403;
  return 500;
}

async function rpc(name: string, args: Record<string, unknown>) {
  const { data, error } = await admin.rpc(name, args);
  if (error) {
    const status = statusFromError(error);
    throw { status, message: status >= 500 ? "Сервер не смог выполнить запрос." : error.message };
  }
  return data;
}

function sessionToken(req: Request, body: Record<string, unknown>): string {
  if (typeof body.token === "string" && body.token) return body.token;
  const auth = req.headers.get("authorization") ?? "";
  return auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
}

// Проверка сигнатуры файла по первым байтам.
function looksLike(ext: string, bytes: Uint8Array): boolean {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.slice(from, to));
  switch (ext) {
    case "png": return bytes[0] === 0x89 && ascii(1, 4) === "PNG";
    case "gif": return ascii(0, 4) === "GIF8";
    case "webp": return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "jpg": case "jpeg": return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case "glb": return ascii(0, 4) === "glTF";
    case "gltf": case "orbiz": {
      const text = new TextDecoder().decode(bytes).replace(/^\uFEFF/, "").trimStart();
      return text.startsWith("{");
    }
    default: return false;
  }
}

async function objectInfo(path: string): Promise<{ size: number; head: Uint8Array } | null> {
  const { data, error } = await admin.storage.from(BUCKET).download(path);
  if (error || !data) return null;
  const buf = new Uint8Array(await data.arrayBuffer());
  return { size: buf.byteLength, head: buf.slice(0, 16) };
}

async function removeObjects(paths: string[]) {
  if (paths.length) await admin.storage.from(BUCKET).remove(paths);
}

// SQL отдаёт пути не чаще раза в 6 часов, поэтому вызов на каждом запросе дёшев.
function cleanupInBackground() {
  const job = (async () => {
    const paths = ((await rpc("svc_claim_cleanup", {})) ?? []) as string[];
    for (let i = 0; i < paths.length; i += 100) await removeObjects(paths.slice(i, i + 100));
  })().catch(() => null);
  (globalThis as { EdgeRuntime?: { waitUntil(p: Promise<unknown>): void } }).EdgeRuntime?.waitUntil(job);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(req) });
  if (req.method !== "POST") return reply(req, 405, { error: "Method not allowed" });

  let body: Record<string, unknown> = {};
  try {
    const raw = await req.text();
    if (raw.length > 16384) return reply(req, 413, { error: "Слишком большой запрос." });
    body = raw ? JSON.parse(raw) : {};
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("bad");
  } catch {
    return reply(req, 400, { error: "Нужен объект JSON." });
  }

  const action = String(body.action ?? req.headers.get("x-orbiz-action") ?? "");
  const token = sessionToken(req, body);
  if (token) cleanupInBackground();

  try {
    if (action === "prepare") {
      const size = Number(body.size);
      if (!Number.isFinite(size) || size <= 0 || size > MAX_SIZE) {
        return reply(req, 413, { error: "Файл должен быть не больше 50 МБ." });
      }
      const prepared = await rpc("svc_prepare_upload", {
        p_token: token,
        p_title: String(body.title ?? ""),
        p_description: String(body.description ?? ""),
        p_filename: String(body.filename ?? ""),
        p_mime: String(body.mime ?? ""),
        p_size: Math.floor(size),
      });
      const { data, error } = await admin.storage.from(BUCKET).createSignedUploadUrl(prepared.path);
      if (error || !data) {
        await rpc("svc_finish_upload", { p_token: token, p_id: prepared.id, p_actual_size: -1 }).catch(() => null);
        return reply(req, 502, { error: "Хранилище недоступно. Попробуйте позже." });
      }
      return reply(req, 200, { id: prepared.id, path: prepared.path, upload_url: data.signedUrl, upload_token: data.token });
    }

    if (action === "finish") {
      const id = String(body.id ?? "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return reply(req, 400, { error: "Загрузка не найдена." });
      // Путь берём из базы, а не от клиента.
      const info0 = await rpc("svc_upload_info", { p_token: token, p_id: id });
      const path = String(info0?.path ?? "");
      const ext = path.split(".").pop() ?? "";
      const info = await objectInfo(path);
      if (!info) return reply(req, 400, { error: "Файл не загрузился. Попробуйте ещё раз." });
      if (info.size > MAX_SIZE || !looksLike(ext, info.head)) {
        const result = await rpc("svc_finish_upload", { p_token: token, p_id: id, p_actual_size: -1 });
        await removeObjects([result?.path ?? path]);
        return reply(req, 415, { error: "Содержимое файла не похоже на заявленный тип." });
      }
      const result = await rpc("svc_finish_upload", { p_token: token, p_id: id, p_actual_size: info.size });
      if (!result?.ok) {
        await removeObjects([result?.path ?? path]);
        return reply(req, 400, { error: result?.error ?? "Загрузка не подтверждена." });
      }
      return reply(req, 200, { ok: true, id });
    }

    if (action === "delete") {
      const id = String(body.id ?? "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return reply(req, 400, { error: "Файл не найден." });
      const result = await rpc("svc_admin_delete_asset", { p_token: token, p_id: id });
      await removeObjects([result.path]);
      return reply(req, 200, { ok: true });
    }

    if (action === "delete_account" || action === "admin_delete_user") {
      const result = action === "delete_account"
        ? await rpc("svc_delete_account", {
          p_token: token,
          p_password: String(body.password ?? ""),
          p_confirm: String(body.confirm ?? ""),
        })
        : await rpc("svc_admin_delete_user", { p_token: token, p_nick: String(body.nick ?? "") });
      if (!result?.ok) return reply(req, Number(result?.status) || 400, { error: result?.error ?? "Не удалось удалить аккаунт." });
      const paths = Array.isArray(result.paths) ? result.paths.filter((p: unknown) => typeof p === "string") : [];
      // Записи уже удалены; если хранилище не ответит, файлы уберёт служебная очистка (svc_stale_uploads).
      for (let i = 0; i < paths.length; i += 100) await removeObjects(paths.slice(i, i + 100)).catch(() => null);
      return reply(req, 200, { ok: true });
    }

    if (action === "cleanup") {
      // Служебная очистка брошенных загрузок: только с ключом service_role в заголовке.
      const auth = req.headers.get("authorization") ?? "";
      if (auth !== "Bearer " + Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")) return reply(req, 403, { error: "forbidden" });
      const paths = (await rpc("svc_stale_uploads", {})) as string[];
      await removeObjects(paths);
      return reply(req, 200, { ok: true, removed: paths.length });
    }

    return reply(req, 400, { error: "Неизвестное действие." });
  } catch (error) {
    const e = error as { status?: number; message?: string };
    return reply(req, e.status ?? 500, { error: e.message ?? "Сервер не смог выполнить запрос." });
  }
});
