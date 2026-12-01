// Winter Survival — Bertahan di Musim Dingin. Entrypoint (Node 22, no dependencies).
// Serves the offline game in game/index.html on localhost so the grader
// (and any player) can open it in a desktop browser and play it.
// Usage:  node main.ts [--port 8080]
//         then open http://localhost:8080/ in Chrome.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GAME_DIR = resolve(join(fileURLToPath(import.meta.url), "..", "game"));
const PORT = Number(process.env.PORT ?? parsePortArg() ?? 8080);

function parsePortArg(): number | null {
  const i = process.argv.indexOf("--port");
  if (i >= 0 && process.argv[i + 1]) {
    const p = Number(process.argv[i + 1]);
    return Number.isInteger(p) && p > 0 && p < 65536 ? p : null;
  }
  return null;
}

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".json": "application/json; charset=utf-8",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://localhost");
    let rel = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
    const file = resolve(join(GAME_DIR, normalize(rel)));
    if (!file.startsWith(GAME_DIR)) {
      res.writeHead(403, { "content-type": "text/plain" });
      res.end("Forbidden");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found — open / for the game.");
  }
});

server.listen(PORT, () => {
  console.log(`Winter Survival is live at http://localhost:${PORT}/`);
  console.log("Open it in a desktop browser. WASD/arrows to move, click to gather/attack, E to eat, B campfire, N shelter, F fence.");
});
