import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis;

function databaseUrl() {
  const supabase = process.env.SUPABASE_DB_URL?.trim() ?? "";
  if (supabase !== "") return withSsl(supabase);
  return process.env.DATABASE_URL?.trim() ?? "";
}

function withSsl(url) {
  if (/[?&]sslmode=/.test(url)) return url;
  if (!/supabase\.(co|com)/i.test(url)) return url;
  return url + (url.includes("?") ? "&" : "?") + "sslmode=require";
}

export function hasDatabase() {
  return databaseUrl() !== "" || !published;
}

function pool() {
  cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl(), max: 5 });
  return cache.dbPool;
}

export async function migrate() {
  const url = databaseUrl();
  if (url === "") return;
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  try {
    await client.query("set lock_timeout = '60s'");
    await client.query("select pg_advisory_lock(7272741)");
    await client.query(
      "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    const done = new Set(
      (await client.query("select name from schema_migrations")).rows.map((row) => row.name),
    );
    const files = (await readdir("migrations").catch(() => []))
      .filter((file) => file.endsWith(".sql"))
      .sort();
    for (const file of files.filter((name) => !done.has(name))) {
      await client.query("begin");
      try {
        await client.query(await readFile(`migrations/${file}`, "utf8"));
        await client.query("insert into schema_migrations (name) values ($1)", [file]);
        await client.query("commit");
      } catch (error) {
        await client.query("rollback");
        throw error;
      }
    }
  } finally {
    await client.end();
  }
}

export async function sql(text, params = []) {
  if (databaseUrl() !== "") {
    return (await pool().query(text, params)).rows;
  }
  return (await (await openLocal()).query(text, params)).rows;
}

export async function tx(run) {
  if (databaseUrl() !== "") {
    const client = await pool().connect();
    try {
      await client.query("begin");
      const result = await run((text, params = []) =>
        client.query(text, params).then((res) => res.rows),
      );
      await client.query("commit");
      return result;
    } catch (error) {
      await client.query("rollback");
      throw error;
    } finally {
      client.release();
    }
  }
  const db = await openLocal();
  return db.transaction(async (trx) =>
    run((text, params = []) => trx.query(text, params).then((res) => res.rows)),
  );
}

async function openLocal() {
  if (databaseUrl() !== "") throw new Error("local database is not used");
  const building =
    process.env.npm_lifecycle_event === "build" ||
    process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set");
  }
  cache.dbLocal ??= startLocal().catch((error) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return cache.dbLocal;
}

async function startLocal() {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec(
      "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
    );
    const done = new Set(
      (await db.query("select name from schema_migrations")).rows.map((row) => row.name),
    );
    const files = (await readdir("migrations").catch(() => []))
      .filter((file) => file.endsWith(".sql"))
      .sort();
    for (const file of files.filter((name) => !done.has(name))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.exec("begin");
      try {
        await db.exec(migration);
        await db.query("insert into schema_migrations (name) values ($1)", [file]);
        await db.exec("commit");
      } catch (error) {
        await db.exec("rollback");
        throw error;
      }
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
