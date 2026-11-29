// Render html/*.html -> out/<name>-NN.png (one per section.slide, 2x) and out/<name>.pdf when >1 slide.
// Size comes from <meta name="size" content="WxH"> written by build.py.
// Playwright: set PLAYWRIGHT_MODULE to an index.mjs of playwright or @playwright/test if it isn't resolvable here,
// e.g. PLAYWRIGHT_MODULE=/path/to/node_modules/@playwright/test/index.mjs
// Usage: [HTML_DIR=html] [OUT_DIR=out] node src/render.mjs [name-prefix]
import { readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

async function loadChromium() {
  const tries = [process.env.PLAYWRIGHT_MODULE, "playwright", "@playwright/test"].filter(Boolean);
  for (const m of tries) {
    try { return (await import(m.startsWith("/") ? pathToFileURL(m).href : m)).chromium; } catch {}
  }
  throw new Error("Playwright not found: npm i -D playwright && npx playwright install chromium, or set PLAYWRIGHT_MODULE");
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const H = join(root, process.env.HTML_DIR || "html"), O = join(root, process.env.OUT_DIR || "out");
mkdirSync(O, { recursive: true });
const only = process.argv[2];
const chromium = await loadChromium();
const browser = await chromium.launch();
for (const f of readdirSync(H).filter((f) => f.endsWith(".html")).sort()) {
  const name = f.replace(/\.html$/, "");
  if (only && !name.startsWith(only)) continue;
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(join(H, f)).href);
  const [w, h] = (await page.$eval("meta[name=size]", (m) => m.content).catch(() => "1080x1350")).split("x").map(Number);
  await page.setViewportSize({ width: w, height: h });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const slides = await page.$$("section.slide");
  for (let i = 0; i < slides.length; i++) {
    await slides[i].screenshot({ path: join(O, `${name}-${String(i + 1).padStart(2, "0")}.png`) });
  }
  if (slides.length > 1) await page.pdf({ path: join(O, `${name}.pdf`), width: `${w}px`, height: `${h}px`, printBackground: true });
  console.log(name, `${slides.length} slide(s) ${w}x${h}`);
  await page.close();
}
await browser.close();
