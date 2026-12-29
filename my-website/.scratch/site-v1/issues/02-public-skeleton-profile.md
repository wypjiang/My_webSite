# 02: 公开骨架 + 站名 + Profile

**What to build:** 访客打开页面，看到一册暖纸单栏：大号站名在最上方，站名下方是一段 Profile。数据来自 mock，通过 `api.ts` 这个唯一 seam 读取。

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [x] 页面是暖象牙底、墨色字、单栏宽边距
- [x] 站名用中文衬线大字号显示在最上方
- [x] Profile 显示在站名下方，是一段话，不是独立路由
- [x] 数据经 `api.ts` 从 mock 读取，组件不直接取数
