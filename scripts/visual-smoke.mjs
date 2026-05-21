import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";

const chromePath =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const baseUrl = process.env.SMOKE_URL || "http://localhost:3000";

async function checkViewport(browser, name, viewport) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForSelector("canvas", { timeout: 30_000 });
  await page.waitForTimeout(1500);

  const screenshotPath = `tmp/screenshots/${name}.png`;
  await page.screenshot({ path: screenshotPath, fullPage: false });

  const canvasStats = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    if (!(canvas instanceof HTMLCanvasElement)) {
      return { ok: false, reason: "missing canvas", samples: [] };
    }

    const gl =
      canvas.getContext("webgl2", { preserveDrawingBuffer: true }) ||
      canvas.getContext("webgl", { preserveDrawingBuffer: true });

    if (!gl) {
      return { ok: false, reason: "missing webgl context", samples: [] };
    }

    const points = [
      [0.5, 0.5],
      [0.35, 0.35],
      [0.65, 0.45],
      [0.5, 0.7],
      [0.25, 0.55],
      [0.75, 0.55]
    ];

    const samples = points.map(([xRatio, yRatio]) => {
      const x = Math.max(0, Math.floor(canvas.width * xRatio));
      const y = Math.max(0, Math.floor(canvas.height * yRatio));
      const pixel = new Uint8Array(4);
      gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return Array.from(pixel);
    });

    const visibleSamples = samples.filter(
      ([r, g, b, a]) => a > 0 && r + g + b > 12
    ).length;

    return {
      ok: visibleSamples >= 2,
      reason: visibleSamples >= 2 ? "visible canvas pixels" : "mostly blank samples",
      width: canvas.width,
      height: canvas.height,
      visibleSamples,
      samples
    };
  });

  await page.close();

  if (!canvasStats.ok) {
    throw new Error(`${name} canvas check failed: ${JSON.stringify(canvasStats)}`);
  }

  return { name, screenshotPath, canvasStats };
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
