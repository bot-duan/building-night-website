import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.BASE_URL || "http://127.0.0.1:4173/building-night-website/";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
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
await page.getByRole("heading", { name: /Building.*Night/i }).waitFor();
check(
  await page.locator("body").evaluate((e) => e.scrollWidth <= innerWidth),
  "desktop home: no horizontal overflow",
);
await page.getByRole("button", { name: "转动模型" }).waitFor();
const model = page.locator(".key-stage canvas");
const initialView = await model.screenshot();
await page.getByRole("button", { name: "转动模型" }).click();
check(!initialView.equals(await model.screenshot()), "3D keyboard rotation changes its rendered view");
await page.goto(base + "#/events");
await page.goto(base);
await page.getByRole("button", { name: "转动模型" }).waitFor();
await page.screenshot({
  path: "test-results/home-desktop.png",
  fullPage: true,
});
check(await page.locator(".demo-cat").count() === 0, "series home has no event character");
await page.getByRole("link", { name: "各期活动" }).click();
await page.getByRole("link", { name: /第 01 期/ }).click();
await page.locator(".timeline article").last().waitFor();
check(await page.locator(".timeline article").count() === 9, "all agenda entries rendered");
await page.getByRole("heading", { name: /造一个/ }).waitFor();
await page.getByRole("button", { name: "听写", exact: true }).click();
await page.getByText("今晚我们做一只小猫。", { exact: false }).waitFor();
await page.getByRole("button", { name: "取消", exact: true }).click();
check(await page.locator(".sample").count() === 0, "cancel clears sample transcript");
await page.getByRole("button", { name: "交稿", exact: true }).click();
check(await page.locator('.opening [data-current="delivery"] .sign').isVisible(), "event cat raises delivery sign");
check(await page.locator(".companion, .state-tabs").count() === 0, "event only shows the black cat");
await page.screenshot({
  path: "test-results/event-desktop.png",
  fullPage: true,
});
await page.getByRole("link", { name: "完整大纲", exact: true }).click();
await page
  .getByRole("heading", { name: "第 01 期活动大纲" })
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
    "让 AI 改一个看得见的细节",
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
    "选一处动手",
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
check((await page.locator("section.slide-content.present h1").innerText()).includes("先说一句话"), "mobile slide content matches route");
check(await page.locator("section.present .opening .cat").evaluate(el => el.getBoundingClientRect().width > 50), "mobile demo illustration is visible");
await page.screenshot({ path: "test-results/slides-mobile.png" });
await page.emulateMedia({ reducedMotion: "reduce" });
for (const [layout, viewport] of Object.entries({
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
})) {
  await page.setViewportSize(viewport);
  for (let n = 1; n <= 12; n++) {
    await page.goto(`${base}#/events/01/slides?slide=${n}`);
    const slide = page.locator(".workshop-frame").nth(n - 1);
    await slide.locator("h1").waitFor();
    if (n === 4) {
      const poses = await slide.locator(".pose-sheet .demo-cat").evaluateAll(cats => cats.map(cat => cat.dataset.current));
      check(poses.join(",") === "idle,writing,delivery", `${layout} shows all three black cat poses`);
    }
    if (n === 2) {
      const demo = slide.locator(".opening");
      const control = name => demo.getByRole("button", { name, exact: true });
      await control("听写").click();
      await demo.getByText("今晚我们做一只小猫。", { exact: false }).waitFor();
      await control("取消").click();
      check(await control("待机").getAttribute("aria-pressed") === "true" &&
        await demo.locator(".sample").count() === 0, `${layout} cancels sample dictation`);
      await control("听写").click();
      await control("交稿").click();
      await demo.locator(".sign:visible").waitFor();
      await demo.locator('[data-current="idle"]').waitFor();
      await control("听写").click();
      await page.keyboard.press("ArrowRight");
      await page.waitForURL("**/slides?slide=3");
      await page.getByRole("button", {name:"上一页"}).click();
      await demo.locator('[data-current="idle"]').waitFor();
      check(await demo.locator(".sample").count() === 0, `${layout} returns to a fresh demo after paging`);
    }
    const fits = await slide.evaluate(frame => {
      const bounds = frame.closest("section").getBoundingClientRect();
      return Array.from(frame.querySelectorAll("h1,p,li,blockquote,figure,figcaption,.workshop-time"))
        .every(el => {
          const box = el.getBoundingClientRect();
          return box.top >= bounds.top - 1 && box.bottom <= bounds.bottom + 1 &&
            box.left >= bounds.left - 1 && box.right <= bounds.right + 1;
        });
    });
    check(fits, `${layout} slide ${n} fits its canvas`);
    await page.screenshot({ path: `test-results/deck-${layout}-${n}.png` });
  }
}
await page.goto(`${base}#/missing`);
await page.getByRole("heading", { name: /找不到这个页面/ }).waitFor();
check(true, "404 page has recovery entry");
check(errors.length === 0, `no page errors: ${errors.join(";")}`);
check(failed.length === 0, `no failed HTTP resources: ${failed.join(";")}`);
await writeFile(
  "test-results/results.json",
  JSON.stringify({ base, checks, errors, failed }, null, 2),
);
console.log(JSON.stringify({ checks, errors, failed }, null, 2));
await browser.close();
