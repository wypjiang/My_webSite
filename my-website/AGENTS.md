## Agent skills

### Issue tracker

Local markdown files under `.scratch/<feature-slug>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Canonical role strings: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at this package root. See `docs/agents/domain.md`.

## Clarification boundary

This package keeps its own skills, glossary, ADRs, and `.scratch` tickets. A requirement is clarified once at the monorepo root. Do not run `/grill-with-docs` or `/grill-me` here to open a separate clarification. After that single clarification, record only the terms, ADRs, and tickets that belong to this package.

## Frontend conventions

本段是本包的代码规范来源。`/code-review` 的 Standards 轴按它检查；改规范改这里，不改 skill 原文。第一版以 mock 数据跑通页面为准，不为将来预留抽象。

### 目录与文件

```
src/
├── App.vue            组合页面，只做布局编排
├── main.ts            挂载入口，不写业务逻辑
├── style.css          全局视觉 token 与基础排版（唯一 token 来源）
├── types.ts           领域类型（唯一类型来源）
├── api.ts             HTTP 接口唯一出口（唯一 seam）
├── mock/              第一版假数据
├── assets/            本地配图，站主可整体替换
├── components/        内容块组件，一个组件一个 .vue 文件
└── **/*.test.ts       测试与被测文件同目录
```

### 路由

- 第一版**不引入 vue-router**，不做多页面、多路由。Profile 没有自己的路由；Project 登录后在同一栏出现。
- 不出现指向 Project 的链接、按钮或引导（未登录时 Project 不在 markup 里）。

### 组件

- 按内容块拆组件，随实现逐步引入，不预先建空组件。文件名 PascalCase，固定用这些名字，不另造同义词：`SiteHeader`、`ProfileBlock`、`MusicBlock`、`RefreshIndex`、`ChainLinkList`、`ProjectIndex`、`SiteFooter`、`LoginSwitch`、`AssistantNotice`、`ContentEditors`。全宽页眉层由 `SiteHeader` 承载，登录下拉复用 `LoginSwitch`，不为它们新增组件名。
- 组件**不直接取数**：数据经 props 传入，或由调用方从 `api.ts` 注入。这样 fake 接口是唯一 seam。
- props 用 TS 定义（`defineProps<...>()`），不用运行时数组形式、不用 `any`。
- 不建"卡片容器"、不建插画横幅；编辑器也用同一套纸面版式，不是独立的 admin 主题。

### 类型

- 领域类型集中在 `src/types.ts`，名字与 `GLOSSARY.md` 术语一一对应，映射固定为：`Profile`、`Project`、`ChainLink`（链荐）、`RefreshItem`（刷新项）、`Role`。
- `Role = '管理员' | '招聘账号'`；未登录即**访客**，不设第三个登录身份。
- `Project.status` 只能是 `'在做' | '已完成'`，表单不提供第三种状态。
- `RefreshItem.kind` 只能是 `'音乐' | '热点' | '文章' | '书籍'`；刷新按 kind 单独进行，其他 kind 不受影响。
- 禁止 `any` 和 `as` 断言；`tsconfig` 已开启的 `noUnusedLocals`、`noUnusedParameters`、`erasableSyntaxOnly` 等严格项不得关闭。
- 标识符里不出现 `GLOSSARY.md` 各术语 `_Avoid_` 列的词（用户、账号、推荐、收藏、待办、博客等）。

### 数据（唯一 seam）

- 浏览器只通过 `src/api.ts` 读写，**不直连**网易云、知乎、掘金、微信读书或任何模型。
- 第一版 `api.ts` 返回 `src/mock/` 的假数据；将来换真接口只改 `api.ts`，组件与类型不动。
- 刷新失败保留上一批并显示一句中文提示；某个 kind 为空时显示安静的空行，不留坏链接。
- 接口自身写出的文案用中文；上游返回的标题按原样显示。

### 样式

- 只用 `src/style.css` 已定义的 token：`--ground`（中性微冷纸白 `#f0f1ee`）、`--ink`（墨）、`--accent`（石板蓝 `#3a5a7a`）、`--serif`、`--sans`。
- 站名与标题用中文衬线，正文与目录行用 sans 且行距宽松；`--accent` **只**用于细线和链接下划线。
- 配图放 `src/assets/`，只做点缀（音乐块一张主图、链荐与项目条目、编号目录条目小缩略图），由 `mock/` 假数据经 `api.ts` 注入，组件按 props 渲染；不热链外部图片，浏览器不直连第三方，站主可整体替换。
- 内容栏 `min(54rem, 100%)` 居中；全宽页眉层承载站名与右上角身份圆标下拉，内边距对齐栏边；仍单栏、手机同一单栏；不做深色主题、圆角卡片、插画横幅或第二套手机版式。
- 页脚底部中央预留备案号位（ICP 编号 + 工信部链接 + 公安备案本地图标位），字段为空时整行不渲染；法定外链只是 `<a>` 导航，不发起 fetch/XHR。

### 测试

- 被测模块是"运行中的页面 + `api.ts` 的 fake"，fake 是唯一 seam；不启动 Java 进程、不调上游、不渲染后端。
- 断言"访客、招聘账号、管理员**能看到什么、能做什么**"，不断言组件内部、class 名或私有状态形状。
- 覆盖：单栏顺序、更大的音乐块、按 kind 刷新、失败刷新保留旧标题、未登录无 Project、招聘账号只读项目目录、管理员编辑器、无链接的链荐被拒、助手提示无输入框、页眉登录下拉、目录配图、备案位空值不渲染。
- 测试框架 vitest + happy-dom，文件名 `*.test.ts`，放在被测文件同目录。
