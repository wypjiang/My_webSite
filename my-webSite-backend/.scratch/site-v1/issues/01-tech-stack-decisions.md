Status: ready-for-agent

# 技术栈决定：MyBatis + H2(MODE=MySQL) + HttpSession 鉴权 + 刷新项占位

## 背景

第一版 HTTP 接口（site-v1）的 spec 已经 ready-for-agent，但在开工前，站长确定了几个 spec 里没有定死、且会直接影响实现的技术决定。这些决定已同步落进本目录的 ADR（ADR 0004 改写、ADR 0005 新增），本工单把它们记录成可执行的事项。

## 已确定的技术决定

1. **数据访问层用 MyBatis**（ADR 0005）：手写 SQL，按 MySQL 方言来写，迎合就业市场，同时看清 JDBC/连接池/结果映射的 Java 核心链路。
2. **数据存储分阶段**（ADR 0004 改写）：开发期用本机 H2 文件，连接串开 `MODE=MySQL`；成型后迁阿里云 RDS MySQL（2核2G/50GB，约 ¥99/年）。切库时基本只改连接串，SQL 零改动。
3. **登录鉴权用 Servlet HttpSession + 拦截器**：两个身份（管理员、招聘账号），朴素可靠，能完整看懂"登录→签发会话→鉴权拦截→注销"的每个环节。
4. **刷新项第一版用假数据/固定数据占位**：音乐/热点/文章/书籍先返回固定或假数据，把接口契约、鉴权、数据库这些核心跑通，上游抓取（网易云/知乎/掘金/微信读书）留到下一步。

## 待办（实现时拆子工单）

- [ ] 引入 MyBatis starter 与 H2 依赖，配置数据源（H2 file + `MODE=MySQL`）
- [ ] 建 Profile、链荐、Project 三张表（DDL 按 MySQL 方言写）
- [ ] 用 MyBatis 写三个实体的 Mapper（读/写）
- [ ] 用 HttpSession + 拦截器实现登录/鉴权/注销，两个账号两行数据，无注册
- [ ] 实现刷新项四类（音乐/热点/文章/书籍）的占位返回接口
- [ ] 实现 Profile、链荐、Project 的读写接口与权限控制（访客只读公开项，Project 仅招聘账号/管理员，写仅管理员）

## 术语

沿用本目录 `GLOSSARY.md`：访客、管理员、招聘账号、Profile、Project、链荐、刷新项、助手。
