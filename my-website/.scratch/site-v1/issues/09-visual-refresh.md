# 09: 视觉演进（中性纸感 + 本地配图）

**What to build:** 把第一版暖纸读物调整为中性微冷纸感，并引入几张本地静态配图作点缀，让 PC 上的页面不那么单调：音乐块一张主图作视觉焦点，链荐与项目条目各配小缩略图（后续工单 10 把配图范围扩展到编号目录条目）。保留单栏、中文衬线标题、宽边距；不做插画横幅、圆角卡片、深色主题或第二套手机版式。站主之后可整体替换配图。

**Blocked by:** 02: 公开骨架 + 站名 + Profile

**Status:** ready-for-agent

- [x] `style.css` token 改为 `--ground: #f0f1ee`，`--pine` 改名为 `--accent: #3a5a7a`
- [x] 图片放 `src/assets/`，由 `mock/` 假数据经 `api.ts` 注入，组件按 props 渲染
- [x] 音乐块主图 + 链荐/项目条目缩略图
- [x] 不热链外部图片、不留坏图片；站主可整体替换
- [x] 同步 AGENTS.md 样式规范、spec 受影响条目，新增 ADR 0004

## 配图来源与许可

| 文件 | 来源 | 内容 |
| --- | --- | --- |
| `src/assets/music.jpg` | Pexels #374870 | 城市天际线，冷调，作音乐块主图 |
| `src/assets/links-1.jpg` | Pexels #261763 | 手写稿纸面 |
| `src/assets/links-2.jpg` | Pexels #8533740（Hanna Pad） | 明亮桌面 |
| `src/assets/projects-1.jpg` | Pexels #159711 | 彩色书架 |
| `src/assets/projects-2.jpg` | Pexels #7818102（Leeloo The First） | 桌面与咖啡 |

Pexels 许可：免费商用、不强制署名；禁售未改动的原图、禁汇编竞品图库，不含肖像权与商标权。图片已下载到 `src/assets/`，不热链 `images.pexels.com`——境外站在大陆有国际出口限速与偶发 DNS 污染，且 Unsplash 明确禁止把 `images.unsplash.com` 当 CDN 热链。Vite 会把 `src/assets/` 的图片打包成带哈希的同源静态资源，不产生第三方请求。
