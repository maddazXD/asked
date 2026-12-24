// Cadangan lokal. PowerShell:
//   $env:GEMINI_API_KEY="..."; $env:KODE_AKSES="..."; node server.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import tanya from "./api/tanya.js";

createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  if (path === "/api/tanya") {
    let body = "";
    for await (const c of req) {
      body += c;
      if (body.length > 10000) return req.destroy();
    }
    req.body = body;
    return tanya(req, res);
  }
  if (path !== "/" && path !== "/index.html") { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(await readFile(new URL("./index.html", import.meta.url)));
}).listen(3430, "127.0.0.1", () => console.log("http://localtest.me:3430/index.html?kode=KODE_KAMU"));
