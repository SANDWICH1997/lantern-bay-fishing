// Lantern Bay Fishing — entry point (Node 22+, no external dependencies).
// Usage:
//   node main.ts           -> validate the bundle and print a file manifest
//   node main.ts --serve   -> serve game/ locally at http://127.0.0.1:8123
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const gameDir = join(root, "game");
const required = ["game/index.html", "README.md", "LICENSE"];

async function manifest(): Promise<void> {
  console.log("Lantern Bay Fishing — bundle check");
  for (const rel of required) {
    const p = join(root, rel);
    const s = await stat(p);
    console.log(`  ok  ${rel}  (${s.size} bytes)`);
  }
  const html = await readFile(join(gameDir, "index.html"), "utf8");
  const external = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
  if (external.length > 0) {
    throw new Error(`game must be offline; found external URLs: ${external.join(", ")}`);
  }
  console.log("  ok  game/index.html is self-contained (no external requests)");
  console.log("Open game/index.html in a desktop browser, or run: node main.ts --serve");
}

function serve(): void {
  const types: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".css": "text/css",
    ".png": "image/png",
  };
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      const file = normalize(join(gameDir, rel));
      if (!file.startsWith(gameDir)) throw new Error("bad path");
      const body = await readFile(file);
      res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
    }
  });
  server.listen(8123, "127.0.0.1", () =>
    console.log("Lantern Bay Fishing at http://127.0.0.1:8123"),
  );
}

if (process.argv.includes("--serve")) serve();
else await manifest();
