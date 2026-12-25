// Renders tools/og.html into the WhatsApp/Facebook link-preview images:
//   assets/images/og-friends.jpg (main link) and assets/images/og-family.jpg (/family/)
// Needs Google Chrome and a local server on the project folder:
//   python3 -m http.server 8765        (run in the project folder)
//   node tools/og-image.mjs [http://127.0.0.1:8765]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = process.argv[2] || "http://127.0.0.1:8765";
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

for (const v of ["friends", "family"]) {
  const png = path.join(root, `assets/images/og-${v}.png`);
  const jpg = path.join(root, `assets/images/og-${v}.jpg`);
  execFileSync(chrome, [
    "--headless=new",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=8000",
    `--screenshot=${png}`,
    `${base}/tools/og.html?v=${v}`,
  ], { stdio: "ignore" });

  // macOS `sips` converts to a compact JPEG, which WhatsApp previews most reliably.
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "86", png, "--out", jpg], { stdio: "ignore" });
  fs.rmSync(png);
  console.log(`  wrote assets/images/og-${v}.jpg`);
}
