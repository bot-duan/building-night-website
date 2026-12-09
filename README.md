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
- `/#/events` 各期活动目录
- `/#/events/01` 本期活动与交互概念
- `/#/events/01/outline` 完整大纲，可打印／下载 Markdown
- `/#/events/01/slides?slide=1` Reveal.js 演示

上面路径均位于 `/building-night-website/` 部署前缀下。演示使用方向键、触控或屏幕按钮；Esc 总览，工具栏进入全屏。手机横屏更适合观看演示。

## 内容维护

[活动计划](docs/README.md)是整个系列及各期策划的唯一事实来源。按[维护规则](AGENTS.md)在 docs/ 中完成活动设计。需要更新网站时，开发者或 AI 阅读后实现页面，文档改动需要同步到代码。

- [网站需求](docs/site/PRD.md)与[历史验证记录](docs/site/verification.md)归入 docs/site。
- src/series 负责系列首页和各期目录，src/App.tsx 提供导航和路由。
- src/events/index.ts 注册各期，src/events/01 负责第一期的页面、内容、样式和演示。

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

首页的机械字键台使用 Three.js 本地渲染。开场样机展示使用来自 KuroCat 的黑猫图像，许可随站保存在 [KuroCat-LICENSE.txt](public/KuroCat-LICENSE.txt)。活动页与演示共用黑猫的待机、听写和交稿动作。
