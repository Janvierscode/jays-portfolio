import { readFile, mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import { PNG } from "pngjs";

const chromePath =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const baseUrl = process.env.SMOKE_URL || "http://localhost:3000";

async function checkViewport(browser, name, viewport) {
  const page = await browser.newPage({ viewport });
  page.setDefaultTimeout(20_000);
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("canvas", { timeout: 30_000 });
  await page.waitForTimeout(2500);

  const pageScreenshotPath = `tmp/screenshots/${name}.png`;
  const canvasScreenshotPath = `tmp/screenshots/${name}-canvas.png`;
  await page.screenshot({ path: pageScreenshotPath, fullPage: false });

  const canvas = page.locator("canvas").first();
  const canvasBox = await canvas.boundingBox();
  await canvas.screenshot({ path: canvasScreenshotPath });
  const canvasStats = await analyzePng(canvasScreenshotPath, canvasBox);

  await page.close();

  if (!canvasStats.ok) {
    throw new Error(`${name} canvas check failed: ${JSON.stringify(canvasStats)}`);
  }

  return { name, pageScreenshotPath, canvasScreenshotPath, canvasStats };
}

async function analyzePng(path, box) {
  const buffer = await readFile(path);
  const image = PNG.sync.read(buffer);
  let vividPixels = 0;
  let visiblePixels = 0;
  const totalPixels = image.width * image.height;

  for (let index = 0; index < image.data.length; index += 4) {
    const r = image.data[index];
    const g = image.data[index + 1];
    const b = image.data[index + 2];
    const a = image.data[index + 3];
    const brightness = r + g + b;

    if (a > 0 && brightness > 18) {
      visiblePixels += 1;
    }

    if (a > 0 && Math.max(r, g, b) - Math.min(r, g, b) > 18 && brightness > 45) {
      vividPixels += 1;
    }
  }

  const visibleRatio = visiblePixels / totalPixels;
  const vividRatio = vividPixels / totalPixels;
  const hasUsableSize = Boolean(box && box.width >= 280 && box.height >= 360);

  return {
    ok: hasUsableSize && visibleRatio > 0.08 && vividRatio > 0.003,
    reason: hasUsableSize ? "canvas screenshot sampled" : "canvas too small",
    width: image.width,
    height: image.height,
    cssWidth: box?.width,
    cssHeight: box?.height,
    visibleRatio,
    vividRatio
  };
}

await mkdir("tmp/screenshots", { recursive: true });

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true
});

try {
  const results = [];
  results.push(await checkViewport(browser, "desktop-home", { width: 1440, height: 1100 }));
  results.push(await checkViewport(browser, "mobile-home", { width: 390, height: 844 }));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
