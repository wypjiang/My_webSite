# 数据访问层用 MyBatis

## 决定

后端的数据访问层用 **MyBatis**（手写 SQL），不用 Spring Data JPA。SQL 按 MySQL 方言来写，配合 ADR 0004 里 H2 的 `MODE=MySQL` 兼容模式。

## 背景

这次后端是站主的一次学习过程，同时也要迎合就业市场。MyBatis 是国内后端招聘里最主流的数据访问框架，手写 SQL 能看清"连接 → 执行 SQL → 映射结果"的完整链路，比 JPA 的声明式封装更贴近 Java 数据库访问的核心。

## 为什么选 MyBatis

- **迎合市场**：国内后端岗位对 MyBatis 的要求最普遍，学会它是硬通货。
- **手写 SQL**：能看到并掌控每一条 SQL，理解 JDBC、连接池、结果映射这些 Java 核心。
- **和分阶段存储配合**：MyBatis 的 SQL 手写在 XML 或注解里，开 H2 `MODE=MySQL` 后按 MySQL 方言写，将来切 RDS MySQL 几乎不用改。

## 代价

- 相比 JPA，MyBatis 代码更多（每条 SQL 要自己写），但换来的是透明和可控。
- 需要额外学一套 MyBatis 的配置和映射语法，但这是站主明确想学的方向。

