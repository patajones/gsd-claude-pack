# GSD Claude Pack Index - File Navigation Guide

## Start Here

Read in this order:
1. **README.md** (overview and quick start)
2. **references/workflow.md** (understand the complete cycle)
3. Copy **templates/** to your project
4. Start filling templates with your project info

## All Files

### TEMPLATES (Copy these to your project)

| File | Size | Purpose | When to Use |
|------|------|---------|------------|
| **PROJECT.md** | 2.2K | Project vision, team, tech stack, constraints | Once at project start |
| **REQUIREMENTS.md** | 2.0K | Features, priorities, acceptance criteria | Once at project start |
| **ROADMAP.md** | 1.8K | Phases, milestones, dependencies | Once per milestone |
| **STATE.md** | 3.0K | Current position, progress, blockers | Daily or per milestone |
| **PLAN.md** | 4.9K | Detailed execution plan with XML tasks | Once per phase |
| **SUMMARY.md** | 3.5K | What was built, deviations, lessons | After each phase |
| **config.json** | 907B | Team settings, workflow preferences | Once at project start |

### REFERENCES (Read-only guides)

| File | Size | Purpose | Read When... |
|------|------|---------|--------------|
| **workflow.md** | 12K | Complete workflow cycle, state flow, team roles | Learning the system |
| **task-format.md** | 18K | XML task specification, examples, best practices | Writing PLAN.md tasks |
| **deviation-rules.md** | 15K | Rules for handling bugs, missing features | During execution |
| **git-conventions.md** | 14K | Git commits, branches, PRs, integration | Committing code |

### DOCUMENTATION

| File | Size | Purpose |
|------|------|---------|
| **README.md** | 5.5K | GSD Claude Pack overview and quick start |
| **INDEX.md** | This file | Navigation guide |

---

## Quick Navigation by Task

### "I'm starting a new project"
1. Read: **README.md** (overview)
2. Read: **references/workflow.md** (understand INIT step)
3. Copy: **PROJECT.md, REQUIREMENTS.md, ROADMAP.md, config.json** to your project
4. Fill in PROJECT.md with your vision

### "I need to define requirements"
1. Open: **templates/REQUIREMENTS.md**
2. List v1 features and acceptance criteria
3. Reference: **references/workflow.md** (DISCUSS section)

### "I'm starting a phase"
1. Read: **references/workflow.md** (PLAN step)
2. Copy: **templates/PLAN.md** to **PLAN_A.md** (or B, C, etc.)
3. Fill in phase goal and tasks
4. Read: **references/task-format.md** (writing good tasks)

### "I'm executing a plan"
1. Read: **references/task-format.md** (understand XML format)
2. Work through each task in PLAN.md
3. Update: **STATE.md** with progress
4. Read: **references/deviation-rules.md** (if you find bugs/issues)
5. Read: **references/git-conventions.md** (committing code)

### "I found a bug while executing"
1. Read: **references/deviation-rules.md** (Rules 1-3)
2. Decide: Auto-fix (Rule 1) or ask team (Rule 4)
3. Document: In SUMMARY.md deviations section

### "I'm about to ship"
1. Read: **references/workflow.md** (SHIP step)
2. Create: **SUMMARY.md** with what was built
3. Document: Deviations and lessons learned
4. Reference: **references/git-conventions.md** (git merge and deploy)

### "I need to understand the workflow"
1. Read: **references/workflow.md** (complete reference)
2. Study: State flow diagram and decision tree
3. Reference: Team roles section

### "I need to write good tasks"
1. Read: **references/task-format.md** (specification)
2. Study: Examples section (copy-paste templates)
3. Reference: Best practices section (dos and don'ts)

### "I need to commit code"
1. Read: **references/git-conventions.md** (conventions)
2. Follow: Commit message format and branch naming
3. Reference: Common commands section

### "My team is distributed/async"
1. Read: **references/workflow.md** (Async workflow section)
2. Reference: Team tips section
3. Update: **STATE.md** daily with progress

---

## File Relationships

```
PROJECT.md
  ↓ defines
REQUIREMENTS.md (what to build)
  ↓ broken down into
ROADMAP.md (phases and milestones)
  ↓ planned with
PLAN.md (tasks: "do this specific work")
  ↓ executed with progress tracked in
STATE.md (where are we, what's next)
  ↓ verified and summarized in
SUMMARY.md (what we built, what we learned)

All work follows:
  references/workflow.md (how to run the cycle)
  references/task-format.md (how to write tasks)
  references/deviation-rules.md (what to do when things don't go as planned)
  references/git-conventions.md (how to commit and branch)

Configured in:
  config.json (project settings)
```

---

## Common Workflows

### MVP/V1 Development (2-4 weeks)

1. **INIT:** PROJECT.md, REQUIREMENTS.md, ROADMAP.md (2-3 days)
2. **DISCUSS:** Team alignment (1 day)
3. For each phase:
   - **PLAN:** Create PLAN.md (2-3 hours)
   - **EXECUTE:** Build (3-5 days)
   - **VERIFY:** Test (1 day)
   - **SHIP:** Deploy and SUMMARY.md (few hours)

### Continuous Feature Development

1. **PLAN:** Create PLAN.md for each feature (1-2 hours)
2. **EXECUTE:** Build feature (1-3 days)
3. **VERIFY:** Test (few hours)
4. **SHIP:** Merge and deploy (few hours)
5. Repeat for next feature

### Bug Fixes

1. **PLAN:** Quick plan (30 minutes)
2. **EXECUTE:** Fix (30 min to a few hours)
3. **VERIFY:** Verify fix + no regressions (30 minutes)
4. **SHIP:** Deploy (few minutes)

---

## File Sizes Summary

| Category | Size | # Files |
|----------|------|---------|
| Templates | 32K | 7 |
| References | 64K | 4 |
| Documentation | 6K | 2 |
| **Total** | **~100K** | **13** |

All files are lightweight, self-contained, and require no dependencies.

---

## Tips for Best Results

1. **Copy templates to your project** - Don't edit the originals
2. **Read reference docs in order** - workflow.md → task-format.md → deviations → git
3. **Update STATE.md daily** - Keep team in sync
4. **Document deviations** - Every bug fix, every feature addition goes in SUMMARY.md
5. **Commit after each task** - Small commits are better
6. **Use decision checkpoints** - When something is unclear, use checkpoint:decision tasks
7. **Don't skip verification** - Always verify before shipping

---

## Getting Help

**Question: How do I...?**

| Question | Read |
|----------|------|
| ...run the complete workflow? | workflow.md |
| ...write good tasks? | task-format.md |
| ...handle bugs I find? | deviation-rules.md |
| ...commit code properly? | git-conventions.md |
| ...set up my project? | README.md + templates/ |
| ...decide what to do next? | workflow.md (Decision Tree section) |
| ...understand my team's roles? | workflow.md (Team Workflows section) |

---

## Version & Updates

**GSD Claude Pack v1.0.0** (March 2024)

All files are production-ready and comprehensive. They provide a complete development workflow system from project inception through deployment.

No external tools or dependencies required.

---

## Next Steps

1. **Start here:** README.md
2. **Learn the cycle:** references/workflow.md
3. **Copy templates:** templates/ → your project
4. **Begin:** INIT step in your project
5. **Refer back:** to reference docs as needed

Happy shipping!
