# Building Night ✳

和朋友一起，把想法造出来。活动网站与现场演示，不是桌面 App 本体。

## 本地开发

Node.js 22.12+（或支持当前 Vite 的新版 Node）与 npm。

```sh
npm ci
npm run dev
# 打开 http://localhost:5173/building-night-website/
npm run typecheck
npm run build
npm run preview
```

## 页面

- `/#/` 首页
- `/#/events/01` 本期活动与交互概念
- `/#/events/01/outline` 完整大纲，可打印／下载 Markdown
- `/#/events/01/slides?slide=1` Reveal.js 演示

上面路径均位于 `/building-night-website/` 部署前缀下。演示使用方向键、触控或屏幕按钮；Esc 总览，工具栏进入全屏。手机横屏更适合观看演示。

## 内容维护

- `src/content/event.ts`：活动信息、建议时间线、角色状态、12 页演示。
- `src/content/outline.md`：完整大纲正文。
- `src/styles.css`：网站／演示／打印主题。
- `docs/PRD.md`：产品需求。
- `docs/verification.md`：实际验证记录与限制。

大纲内完整策划文本独立维护；若修改时间、人数等事实，需同步核对正文。日期尚待确定，4 小时与 4–6 人为策划建议。概念动画不录音、不调用 Hex。没有私人演讲者备注、用户数据或密钥。

## GitHub Pages

仓库建议名 `building-night-website`。在仓库 Settings → Pages → Build and deployment 中选择 **GitHub Actions**。推送 `main` 或手动运行 Deploy GitHub Pages。工作流构建 `dist`，上传 Pages artifact 并部署。

Vite `base` 为 `/building-night-website/`。改仓库名或使用自定义域名时，应调整 `vite.config.ts` 中的 base。HashRouter 支持刷新深链接，无服务器重写要求。Reveal 自身 hash/history 禁用，页码以路由 query 同步。

## 浏览器回归

```sh
npx playwright install chromium
# 先启动 npm run preview -- --host 127.0.0.1
npm run test:e2e
```

测试默认访问 `http://127.0.0.1:4173/building-night-website/`，可用 `BASE_URL` 覆盖（如线上 Pages URL）。证据输出在被 Git 忽略的 `test-results/`。

## 素材与来源

角色为本站原创 CSS 抽象占位，不代表活动最终角色。无第三方图片或在线字体。Hex 与 KuroCat 仅作为参考链接；未打包其代码或素材。使用 React、Vite、React Router、Reveal.js、react-markdown、remark-gfm、Lucide 等开源依赖；相应许可见各依赖。
