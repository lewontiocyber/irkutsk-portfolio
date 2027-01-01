import handler from "../src/server.mjs";

export default function libraryApi(req, res) {
  const current = req.url || "/";
  const url = new URL(current, "http://library.local");
  if (!url.pathname.startsWith("/api/")) {
    const parts = [req.query?.path].flat().filter(Boolean);
    const route = parts.length > 0 ? parts.join("/") : url.pathname.replace(/^\/+/, "");
    req.url = `/api/${route}${url.search}`;
  }
  return handler(req, res);
}
