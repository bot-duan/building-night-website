# Building Night 内容维护

1. docs/ 是整个 Building Night 活动计划的唯一事实来源。策划、讨论方案落地和编码前先读 docs/README.md。涉及某期时再读 docs/events/README.md、该期 README.md、大纲及相关专项文档。网站通用要求见 docs/site/PRD.md。
2. 活动设计直接在 docs/ 中进行。系列决定写入系列文档，单期决定写入对应期目录。仅做策划时以文档为交付物。涉及网站实现时，先更新策划，再按阅读和投屏场景更新 src/events/<期号>/ 下的实现。冲突以策划文档为准，保留未确认事项的状态。
3. Markdown 由人和 AI 阅读。前端和构建脚本不得解析文档或据此生成页面。可提供原文件下载。
4. 修改网站后，对照文档检查目录摘要、活动详情、完整大纲和演示，核对各期互不串用内容。运行 npm run build 和浏览器回归。

## 界面设计

> Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

设计或修改页面、组件及现场演示时，用布局和标题层级表达内容关系。保留帮助用户理解、操作或判断状态的文字。详见[全站设计原则](docs/site/PRD.md#全站设计原则)。
