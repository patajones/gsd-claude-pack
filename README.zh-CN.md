<div align="center">

# GSD CLAUDE PACK

</div>

[English](README.md) · [Português](README.pt-BR.md) · **简体中文** · [日本語](README.ja-JP.md) · [한국어](README.ko-KR.md)

<div align="center">

**一个用于规范驱动开发的 Claude Code 命令和代理包。**
**受 Get Shit Done 启发。**

</div>

---

> 🙏 **基于 TÂCHES 的 [Get Shit Done](https://github.com/glittercowboy/get-shit-done)。**
> 这是原始 GSD 工作流系统的独立 Claude Code 改编版本。
> 所有关于原始概念、工作流设计和上下文工程模式的功劳都属于 GSD 项目及其社区。

---

## 这是什么？

GSD Claude Pack 将经过验证的 Get Shit Done 方法论引入 Claude Code。这是 GSD 强大的工作流系统的原生 Claude 实现——没有外部依赖，没有运行时切换。只需要你、Claude 和一个经过战场考验的 6 步循环来交付真正有效的东西。

TÂCHES 的原始 GSD 项目开创了使用 Claude 进行软件开发的系统方法。这个包取用了这些经过验证的模式，并特别为 Claude Code 进行了改编，使其更容易集成到你的日常工作流中。

## 快速开始

### 安装

```bash
node bin/install.js --local
```

### 第一个项目

```bash
/gsd:init
```

描述你的项目。规划器代理会把它分解成可操作的步骤。然后：

```bash
/gsd:plan
```

生成详细的规范。运行：

```bash
/gsd:execute
```

构建代码。验证它是否有效：

```bash
/gsd:verify
```

然后交付它：

```bash
/gsd:ship
```

## 工作原理

GSD Claude Pack 运行经过验证的 6 步循环。每个步骤都建立在前一个步骤之上：

| 步骤 | 命令 | 发生的事情 |
|------|------|----------|
| **Init** | `/gsd:init` | 描述你的项目。Claude 理解范围和约束。 |
| **Discuss** | `/gsd:discuss` | 与研究器代理一起探索想法、边界情况和方法。 |
| **Plan** | `/gsd:plan` | 生成详细的规范并将工作分解为具体任务。 |
| **Execute** | `/gsd:execute` | 构建代码。执行器代理编写、测试和完善。 |
| **Verify** | `/gsd:verify` | 彻底测试。在错误到达生产之前捕获它们。 |
| **Ship** | `/gsd:ship` | 交付。审查器确保质量门槛得到满足。 |

交付后，你可以使用 `next` 开始新任务，或 `resume` 继续当前任务。

## 命令

GSD 提供 13 个命令。所有命令都使用 `/gsd:` 前缀。

| 命令 | 目的 | 何时使用 |
|------|------|---------|
| `/gsd:init` | 初始化项目 | 一开始 |
| `/gsd:discuss` | 研究 & 探索 | 规划之前；当陷入困境时 |
| `/gsd:plan` | 创建详细规范 | 初始讨论后；编码前 |
| `/gsd:execute` | 编写 & 迭代代码 | 规划后；任何时候构建功能 |
| `/gsd:verify` | 测试 & 验证 | 每个功能后；交付前 |
| `/gsd:ship` | 交付 & 文档化 | 准备好完成和部署时 |
| `/gsd:next` | 开始下一个任务 | 交付一个功能或完成任务后 |
| `/gsd:quick` | 快速追踪小任务 | 用于小的修复、文档更新、快速赢利 |
| `/gsd:progress` | 查看项目状态 | 检查你在循环中的位置 |
| `/gsd:resume` | 继续中断的工作 | 返回不完整的任务时 |
| `/gsd:debug` | 故障排查问题 | 当某些东西破裂或表现意外时 |
| `/gsd:settings` | 配置偏好 | 调整 Claude Code 包行为 |
| `/gsd:help` | 显示文档 | 了解任何命令的详情 |

## 代理

GSD 使用六个专门化代理，每个都有深度关注。他们处理工作流的不同阶段：

| 代理 | 焦点 | 角色 |
|------|------|------|
| `gsd-researcher` | 探索 & 分析 | 研究方法、发现边界情况、在承诺前探索想法 |
| `gsd-planner` | 规范 & 设计 | 将需求转化为详细、可操作的规范和任务分解 |
| `gsd-executor` | 实现 & 迭代 | 编写代码、完善逻辑、集成组件、运行测试 |
| `gsd-verifier` | 质量 & 测试 | 全面测试功能、验证行为、捕获错误 |
| `gsd-reviewer` | 交付 & 抛光 | 审查代码质量、确保最佳实践、准备交付 |
| `gsd-debugger` | 问题解决 | 诊断故障、找到根本原因、修复复杂问题 |

## 用于团队

GSD Claude Pack 最适合 2–5 人的团队。方法如下：

- **研究器**深入需求，**规划器**草拟规范
- **执行器**构建，**验证器**并行测试
- **审查器**把控质量门，交付前确认
- **调试器**处理升级和阻塞者

根据团队成员的优势为他们分配代理。每个人都可以打开自己的 Claude Code 会话，专注于他们正在处理的代理。上下文通过 6 步循环自然流动。

## 配置

在项目根目录创建一个 `.gsd.json`：

```json
{
  "projectName": "我的项目",
  "teams": ["frontend", "backend"],
  "maxContextTokens": 100000,
  "defaultAgent": "gsd-planner",
  "autoVerify": true,
  "strictMode": false
}
```

关键设置：

- **projectName**: 用在日志和代理上下文中
- **teams**: 团队区域（帮助代理确定工作范围）
- **maxContextTokens**: 每个代理调用的令牌预算
- **defaultAgent**: `/gsd:init` 时要开始的代理
- **autoVerify**: 在 `/gsd:execute` 之后自动运行 `/gsd:verify`
- **strictMode**: 严格强制规范合规（对于受管制的环境很有用）

## vs 原始 GSD

TÂCHES 的原始 Get Shit Done 项目开创了这个工作流系统，设计了支撑它的模式。以下是这个 Claude Code 改编版本的相关情况：

| 方面 | 原始 GSD | GSD Claude Pack |
|------|----------|-----------------|
| **运行时** | Node.js、Python、shell 等的自定义命令 | 仅原生 Claude Code |
| **后端** | 自定义 gsd-tools.cjs 服务器和上下文引擎 | 自包含的 Claude Code 包 |
| **工作流** | 6 步循环（init → discuss → plan → execute → verify → ship） | 相同的 6 步循环 |
| **代理** | 跨工具实现 GSD 方法论 | Claude 原生代理（gsd-researcher、gsd-planner 等） |
| **依赖** | 需要外部工具和协调 | 零外部依赖 |
| **集成** | 在 Cursor、VSCode、终端中工作 | 直接集成到 Claude Code 中 |
| **用例** | 跨语言的完整开发工作流 | Claude Code 中的 Claude 优先开发 |

GSD Claude Pack **不是**原始 GSD 的替代品。这是一个独立的改编，将 GSD 经过验证的工作流直接引入 Claude Code。如果你使用原始 GSD，你会立即认出这些模式。

## 许可证

MIT

---

<div align="center">

**感谢 [TÂCHES](https://github.com/glittercowboy) 和 [Get Shit Done](https://github.com/glittercowboy/get-shit-done) 项目开创了这个工作流系统。**

</div>
