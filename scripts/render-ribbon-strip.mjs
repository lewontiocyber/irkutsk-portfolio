import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outPng = path.join(root, "images", "ribbon-silk.png");
const outJpg = path.join(root, "images", "ribbon-silk.jpg");
const outWebp = path.join(root, "images", "ribbon-silk.webp");
const slices = 18;
const W = 1200;
const H = 900;

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
const indexUrl = "file://" + path.join(root, "index.html") + "?ribbonRender=1";
await page.goto(indexUrl, { waitUntil: "networkidle0", timeout: 120000 });
await page.waitForFunction(
  () => document.querySelector(".signature")?.dataset.renderer === "webgl",
  { timeout: 60000 }
);
const bufs = [];
const panStep = await page.evaluate(() => innerHeight * 0.82);
for (let i = 0; i < slices; i++) {
  const t = i * 0.72;
  const m = 0.34 + 0.18 * Math.sin(i * 0.62 + 0.2) + i * 0.012;
  const panY = i * panStep;
  await page.evaluate(
    (timeSeconds, morphValue, py) => window.__ribbonRenderFrame(timeSeconds, morphValue, py),
    t,
    m,
    panY
  );
  await new Promise((r) => setTimeout(r, 80));
  const data = await page.$eval("#figureCanvas", (c) => c.toDataURL("image/png"));
  bufs.push(Buffer.from(data.split(",")[1], "base64"));
}
await browser.close();

const metaPath = path.join(root, "scripts", ".ribbon-meta.json");
fs.writeFileSync(
  metaPath,
  JSON.stringify({
    root,
    w: W,
    sh: H,
    bufs: bufs.map((b) => b.toString("base64")),
  })
);
execSync(`python3 "${path.join(root, "scripts", "stitch-ribbon.py")}" "${metaPath}"`, {
  stdio: "inherit",
  cwd: root,
});
fs.unlinkSync(metaPath);