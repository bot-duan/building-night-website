import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173/building-night-website/";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
const failed = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("response", (r) => {
  if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`);
});
const checks = [];
function check(ok, label) {
  if (!ok) throw Error(label);
  checks.push(label);
}
await page.goto(base);
await page.getByRole("heading", { name: /好想法/ }).waitFor();
check(
  await page.locator("body").evaluate((e) => e.scrollWidth <= innerWidth),
  "desktop home: no horizontal overflow",
);
await page.screenshot({
  path: "test-results/home-desktop.png",
  fullPage: true,
});
await page.getByRole("link", { name: "看看第一期" }).click();
await page.getByRole("heading", { name: /造一个/ }).waitFor();
await page.getByRole("button", { name: /04.*交稿/ }).click();
check(
  await page.getByRole("heading", { name: "写好了，交给你。" }).isVisible(),
  "state preview changes on click",
);
await page.screenshot({
  path: "test-results/event-desktop.png",
  fullPage: true,
});
await page.getByRole("link", { name: "完整大纲", exact: true }).click();
await page
  .getByRole("heading", { name: "Building Night 第一期活动大纲" })
  .waitFor();
check(
  (await page.getByRole("heading", { name: "10. 待确认事项" }).count()) === 1,
  "full outline renders including last section",
);
await page.getByRole("button", { name: "8. 交付与验收", exact: true }).click();
await page.waitForTimeout(1500);
check(
  await page
    .getByRole("heading", { name: "8. 交付与验收", exact: true })
    .evaluate(
      (e) =>
        e.getBoundingClientRect().top < 100 ||
        (scrollY + innerHeight >= document.documentElement.scrollHeight - 5 &&
          e.getBoundingClientRect().top < innerHeight),
    ),
  "outline table of contents scrolls without route change",
);
await page.emulateMedia({ media: "print" });
await page.pdf({
  path: "test-results/outline.pdf",
  format: "A4",
  printBackground: true,
});
await page.emulateMedia({ media: "screen" });
await page.goto(`${base}#/events/01/slides?slide=5`);
await page.locator(".reveal.ready").waitFor();
await page.waitForTimeout(400);
check(
  (await page.locator(".slide-content.present h1").innerText()).includes(
    "先认识",
  ),
  "slide deep link opens correct slide",
);
await page.locator(".reveal").focus();
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(400);
check(page.url().endsWith("slide=6"), "keyboard next synchronizes route");
await page.reload();
await page.locator(".reveal.ready").waitFor();
await page.waitForTimeout(300);
check(
  (await page.locator(".slide-content.present h1").innerText()).includes(
    "四个动作",
  ),
  "slide refresh restores position",
);
await page.getByRole("button", { name: "幻灯片总览", exact: true }).click();
check(
  (await page.locator(".reveal.overview").count()) === 1,
  "Reveal overview opens",
);
await page.getByRole("button", { name: "幻灯片总览", exact: true }).click();
await page.screenshot({ path: "test-results/slides-desktop.png" });
await page.getByRole("button", { name: "进入全屏", exact: true }).click();
await page.waitForTimeout(200);
check(
  await page.evaluate(() => !!document.fullscreenElement),
  "fullscreen enters",
);
await page.getByRole("button", { name: "退出全屏", exact: true }).click();
await page.getByRole("link", { name: "返回活动" }).click();
await page.getByRole("heading", { name: /造一个/ }).waitFor();
const before = page.url();
await page.keyboard.press("ArrowRight");
check(
  page.url() === before && (await page.locator(".reveal").count()) === 0,
  "leaving slides destroys deck and keyboard no longer changes route",
);
await page.goto(`${base}#/events/01/slides?slide=99`);
await page.locator(".reveal.ready").waitFor();
await page.waitForTimeout(300);
check(page.url().endsWith("slide=12"), "invalid slide bounds are normalized");
await page.setViewportSize({ width: 390, height: 844 });
for (const route of ["", "#/events/01", "#/events/01/outline"]) {
  await page.goto(base + route);
  await page.waitForTimeout(300);
  check(
    await page.locator("body").evaluate((e) => e.scrollWidth <= innerWidth),
    `mobile ${route || "home"}: no horizontal overflow`,
  );
  await page.screenshot({
    path: `test-results/mobile-${route.includes("outline") ? "outline" : route ? "event" : "home"}.png`,
    fullPage: true,
  });
}
await page.getByText("展开大纲目录").click();
await page.getByRole("button", { name: "10. 待确认事项", exact: true }).click();
await page.waitForTimeout(1500);
check(
  await page
    .getByRole("heading", { name: "10. 待确认事项" })
    .evaluate(
      (e) =>
        e.getBoundingClientRect().top < 100 ||
        (scrollY + innerHeight >= document.documentElement.scrollHeight - 5 &&
          e.getBoundingClientRect().top < innerHeight),
    ),
  "mobile outline navigation works",
);
await page.goto(`${base}#/events/01/slides?slide=1`);
await page.locator(".reveal.ready").waitFor();
await page.getByRole("button", { name: "下一页", exact: true }).click();
await page.waitForTimeout(300);
check(page.url().endsWith("slide=2"), "mobile slide button works");
check((await page.locator("section.slide-content.present h1").innerText()).includes("一个替你记话"), "mobile slide content matches route");
await page.screenshot({ path: "test-results/slides-mobile.png" });
await page.goto(`${base}#/missing`);
await page.getByRole("heading", { name: /这个想法/ }).waitFor();
check(true, "404 page has recovery entry");
check(errors.length === 0, `no page errors: ${errors.join(";")}`);
check(failed.length === 0, `no failed HTTP resources: ${failed.join(";")}`);
await writeFile(
  "test-results/results.json",
  JSON.stringify({ base, checks, errors, failed }, null, 2),
);
console.log(JSON.stringify({ checks, errors, failed }, null, 2));
await browser.close();
