<div align="center">

# GSD CLAUDE PACK

</div>

**English** · [Português](README.pt-BR.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja-JP.md) · [한국어](README.ko-KR.md)

<div align="center">

**A Claude Code command & agent pack for spec-driven development.**
**Inspired by Get Shit Done.**

</div>

---

> 🙏 **Based on [Get Shit Done](https://github.com/glittercowboy/get-shit-done) by TÂCHES.**
> This is an independent Claude Code adaptation of the original GSD workflow system.
> All credit for the original concept, workflow design, and context engineering patterns goes to the GSD project and its community.

---

## What is this?

GSD Claude Pack brings the proven Get Shit Done methodology to Claude Code. It's a native Claude implementation of GSD's powerful workflow system—no external dependencies, no runtime switching. Just you, Claude, and a battle-tested 6-step cycle for shipping things that actually work.

The original GSD project by TÂCHES pioneered a systematic approach to software development using Claude. This pack takes those proven patterns and adapts them specifically for Claude Code, making it easier to integrate into your daily workflow.

## Quick Start

### Installation

```bash
node bin/install.js --local
```

### First Project

```bash
/gsd:init
```

Describe your project. The planner agent will break it into actionable steps. Then:

```bash
/gsd:plan
```

Generate detailed specs. Run:

```bash
/gsd:execute
```

Build the code. Verify it works:

```bash
/gsd:verify
```

Then ship it:

```bash
/gsd:ship
```

## How It Works

GSD Claude Pack runs a proven 6-step cycle. Each step builds on the last:

| Step | Command | What Happens |
|------|---------|--------------|
| **Init** | `/gsd:init` | Describe your project. Claude understands the scope and constraints. |
| **Discuss** | `/gsd:discuss` | Explore ideas, edge cases, and approaches with the researcher agent. |
| **Plan** | `/gsd:plan` | Generate detailed specifications and break work into concrete tasks. |
| **Execute** | `/gsd:execute` | Build code. The executor agent writes, tests, and refines. |
| **Verify** | `/gsd:verify` | Test thoroughly. Catch bugs before they reach production. |
| **Ship** | `/gsd:ship` | Release. The reviewer ensures quality gates are met. |

After you ship, you can `next` to start a new task, or `resume` to continue the current one.

## Commands

GSD provides 13 commands. All use the `/gsd:` prefix.

| Command | Purpose | When to Use |
|---------|---------|------------|
| `/gsd:init` | Initialize a project | At the very start |
| `/gsd:discuss` | Research & explore | Before planning; when stuck on approach |
| `/gsd:plan` | Create detailed specs | After initial discussion; before coding |
| `/gsd:execute` | Write & iterate code | After planning; whenever building features |
| `/gsd:verify` | Test & validate | After each feature; before shipping |
| `/gsd:ship` | Release & document | When ready to finalize and deploy |
| `/gsd:next` | Start the next task | After shipping a feature or completing a task |
| `/gsd:quick` | Fast-track small tasks | For minor fixes, docs updates, quick wins |
| `/gsd:progress` | View project status | Check where you are in the cycle |
| `/gsd:resume` | Continue interrupted work | When returning to incomplete tasks |
| `/gsd:debug` | Troubleshoot issues | When something breaks or behaves unexpectedly |
| `/gsd:settings` | Configure preferences | Adjust Claude Code pack behavior |
| `/gsd:help` | Show documentation | Learn about any command in detail |

## Agents

GSD uses six specialized agents, each with deep focus. They handle different stages of the workflow:

| Agent | Focus | Role |
|-------|-------|------|
| `gsd-researcher` | Exploration & analysis | Researches approaches, uncovers edge cases, explores ideas before commitment |
| `gsd-planner` | Specification & design | Transforms requirements into detailed, actionable specs and task breakdowns |
| `gsd-executor` | Implementation & iteration | Writes code, refines logic, integrates components, runs tests |
| `gsd-verifier` | Quality & testing | Tests features comprehensively, validates behavior, catches bugs |
| `gsd-reviewer` | Release & polish | Reviews code quality, ensures best practices, prepares for ship |
| `gsd-debugger` | Problem-solving | Diagnoses failures, finds root causes, fixes complex issues |

## For Teams

GSD Claude Pack works best with teams of 2–5 people. Here's how:

- **Researcher** digs into requirements while **Planner** sketches specs
- **Executor** builds while **Verifier** tests in parallel
- **Reviewer** gates quality before ship
- **Debugger** handles escalations and blockers

Assign agents to team members based on their strengths. Each can open their own Claude Code session with the agent they're focusing on. Context flows naturally through the 6-step cycle.

## Configuration

Create a `.gsd.json` in your project root:

```json
{
  "projectName": "My Project",
  "teams": ["frontend", "backend"],
  "maxContextTokens": 100000,
  "defaultAgent": "gsd-planner",
  "autoVerify": true,
  "strictMode": false
}
```

Key settings:

- **projectName**: Used in logs and agent context
- **teams**: Team areas (helps agents scope work)
- **maxContextTokens**: Token budget per agent call
- **defaultAgent**: Which agent to start with on `/gsd:init`
- **autoVerify**: Automatically run `/gsd:verify` after `/gsd:execute`
- **strictMode**: Enforce spec compliance strictly (useful for regulated environments)

## vs Original GSD

The original Get Shit Done project by TÂCHES pioneered this workflow system and designed the patterns that power it. Here's how this Claude Code adaptation relates:

| Aspect | Original GSD | GSD Claude Pack |
|--------|--------------|-----------------|
| **Runtimes** | Custom commands for Node.js, Python, shell, etc. | Native Claude Code only |
| **Backend** | Custom gsd-tools.cjs server & context engine | Self-contained Claude Code pack |
| **Workflow** | 6-step cycle (init → discuss → plan → execute → verify → ship) | Identical 6-step cycle |
| **Agents** | Implements GSD methodology across tools | Claude-native agents (gsd-researcher, gsd-planner, etc.) |
| **Dependency** | Requires external tools & coordination | Zero external dependencies |
| **Integration** | Works across Cursor, VSCode, terminals | Integrated into Claude Code directly |
| **Use Case** | Full development workflow across languages | Claude-first development in Claude Code |

GSD Claude Pack is **not** a replacement for the original GSD. It's an independent adaptation that brings GSD's proven workflow directly into Claude Code. If you use the original GSD, you'll recognize the patterns immediately.

## License

MIT

---

<div align="center">

**With gratitude to [TÂCHES](https://github.com/glittercowboy) and the [Get Shit Done](https://github.com/glittercowboy/get-shit-done) project for pioneering this workflow system.**

</div>
