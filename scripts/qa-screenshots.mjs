import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const outDir = new URL("../.qa-screenshots/", import.meta.url).pathname.replace(/^\/([a-zA-Z]:)/, "$1");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

for (const [name, viewport] of Object.entries(viewports)) {
  const page = await browser.newPage({ viewport });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.screenshot({ path: `${outDir}/${name}-01-hero.png` });

  await page.locator("#projetos").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/${name}-02-projetos.png` });

  await page.locator("#design").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/${name}-03-design.png` });

  // open lightbox on the multi-image piece (Don't Be Dumb)
  await page.getByRole("button", { name: /don't be dumb/i }).first().click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${outDir}/${name}-04-lightbox.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  await page.locator("#contato").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/${name}-05-contato.png` });

  await page.close();
}

// project case study page (desktop)
const page2 = await browser.newPage({ viewport: viewports.desktop });
await page2.goto("http://localhost:3000/projetos/ossconnect", { waitUntil: "networkidle" });
await page2.screenshot({ path: `${outDir}/desktop-06-case-study.png`, fullPage: true });
await page2.close();

await browser.close();
console.log("Screenshots salvos em", outDir);
