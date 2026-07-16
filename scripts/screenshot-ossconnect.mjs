import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const outDir = "public/projects";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto("https://ossconnect.com.br/", { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(1000);
await page.screenshot({ path: `${outDir}/ossconnect-cover.png` });

await browser.close();
console.log("Screenshot salvo em public/projects/ossconnect-cover.png");
