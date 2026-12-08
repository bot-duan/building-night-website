# Building Night 网站 PRD

版本 v1 · 2026-12-04 · 状态：开发基线

## 目标

让朋友在活动前了解 Building Night，让主理人在现场使用网页演示引导共同创作。第一期围绕 Hex 的 macOS 桌面语音小伙伴；本仓库只承载活动，不开发桌面 App 本体。

## 用户与体验

参与者：无需技术背景，手机可阅读主题、流程与准备事项。主理人：投屏演示，使用成熟 Reveal.js 翻页／总览／全屏。后续维护者：通过本地内容文件扩展活动。

## 范围

- React + Vite + TypeScript，HashRouter，纯静态 GitHub Pages。
- 首页 /：品牌宣言、本期卡片、创作理念。
- 活动 /events/01：目标、角色四状态交互预览、建议时间线、准备事项和参考链接。预览明确标为概念，不假装连接真实麦克风或 Hex。
- 大纲 /events/01/outline：完整 Markdown，桌面目录／移动端折叠目录，支持打印。
- 演示 /events/01/slides?slide=1：12 页中文活动引导，Reveal.js hash/history 禁用；页码通过 query 同步；键盘、触控、全屏、总览，退出销毁实例。
- 未知路由提供返回入口。

## 内容与设计

深墨色、暖白、酸橙点缀与橙色细节，编辑式大标题与轻手作感。原创 CSS/SVG 抽象角色，不预定现场最终角色。数据集中在 src/content；原始大纲随站保存。约4小时、4–6人均属建议，日期待定；不发布私人备注、凭证和个人资料。

## 非目标

账户、后台、多人在线编辑、真实语音识别、桌面 App 下载、虚构活动照片、付费服务。

## 技术与发布

Vite base=/building-night-website/；依赖锁文件；Actions npm ci → typecheck → build → upload/deploy Pages。无外部字体依赖，资源随包部署。React StrictMode 下正确销毁 Reveal，避免重复监听。大纲内目录用程序滚动避免与 HashRouter 冲突。

## 验收

1. npm run typecheck 与 npm run build 成功。
2. 浏览器验证桌面与手机页面、无横向溢出、四状态预览。
3. 大纲全文可读、目录可定位、打印样式。
4. Reveal 前后翻页、总览、深链接刷新、路由退出后键盘不受影响。
5. 检查全部静态资源，保留测试证据与未覆盖项。
6. 父任务负责创建 GitHub 仓库、推送和上线验证；本地实现不声称完成线上部署。
