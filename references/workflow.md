# WORKFLOW.md - GSD Claude Pack Workflow Reference

This document describes the complete GSD Claude Pack development workflow and when to use each step.

## The Complete Workflow Cycle

```
INIT → DISCUSS → PLAN → EXECUTE → VERIFY → SHIP
```

Each step has a specific purpose and produces specific artifacts:

### 1. INIT (Initialization)

**Purpose:** Define the project scope, vision, and constraints.

**When to use:** Starting a new project or major milestone.

**What you do:**
- Define project vision (one-line pitch)
- Identify core value
- List team members and roles
- Document tech stack and reasoning
- Define constraints (time, budget, technical, team)
- Create initial project structure

**Artifacts created:**
- `PROJECT.md` - Project definition
- `REQUIREMENTS.md` - Initial requirements
- `ROADMAP.md` - High-level roadmap
- `config.json` - Project configuration
- `STATE.md` - Initial state

**Who:** Usually project lead or team lead

**Duration:** 1-2 sessions

**Next:** Move to DISCUSS

---

### 2. DISCUSS (Discussion & Alignment)

**Purpose:** Align the team on approach, assumptions, and risks.

**When to use:** Before starting major planning or phase transitions.

**What you do:**
- Review PROJECT.md and REQUIREMENTS.md
- Discuss trade-offs and risks
- Align on tech stack rationale
- Surface blockers and dependencies
- Update STATE.md with decisions
- Get team agreement before proceeding

**Artifacts created/updated:**
- `STATE.md` - Recent Decisions section
- Notes in PROJECT.md on Key Decisions Log

**Who:** Entire team

**Duration:** 1 session (can be async via comments)

**Next:** Move to PLAN

---

### 3. PLAN (Execution Planning)

**Purpose:** Break down phase work into concrete, executable plans.

**When to use:** Before starting a phase of execution.

**What you do:**
- Review phase goals in ROADMAP.md
- Break down into individual plans (A, B, C, etc.)
- For each plan, create:
  - Phase/plan metadata (YAML frontmatter)
  - Phase goal
  - Prerequisites
  - Task list with detailed task descriptions
  - Verification checklist
- Each task uses XML format with name, files, action, verify, done
- Review plan dependencies and sequencing

**Artifacts created:**
- `PLAN.md` (Plan A) - First plan of the phase
- `PLAN.md` (Plan B) - If multiple plans in phase
- Updates to `STATE.md` - Current Position reflects plan

**Who:** Lead engineer or planner

**Duration:** 1 session per plan (usually 1-2 hours)

**Next:** Move to EXECUTE

---

### 4. EXECUTE (Implementation)

**Purpose:** Build the work according to the plan.

**When to use:** After plan is approved and understood.

**What you do:**
- Work through tasks in sequence
- Follow each task's action description
- Create/edit/delete files as specified
- Commit after each task (if git enabled)
- Update STATE.md as you progress
- If you discover issues (bugs, missing features), decide:
  - Auto-fix bugs under Rule 1
  - Add critical missing functionality under Rule 2
  - Document deviations for SUMMARY.md
- Skip ahead or pause for decisions when hitting a checkpoint:decision task
- Pause for verification at checkpoint:verification tasks

**Artifacts created/updated:**
- Source code files (what you build)
- `STATE.md` - Current Position, Last Action, Next Action
- Git commits (if enabled)

**Who:** Engineers / development team

**Duration:** Variable (hours to days per plan)

**Next:** Move to VERIFY

---

### 5. VERIFY (Testing & Validation)

**Purpose:** Ensure the work meets acceptance criteria and has no regressions.

**When to use:** After EXECUTE is complete.

**What you do:**
- Run verification checklist from PLAN.md
- Test all acceptance criteria
- Run test suite (unit, integration, e2e)
- Check for performance regressions
- Review code quality
- Verify no breaking changes
- If issues found, decide:
  - Critical issues: Fix immediately
  - Minor issues: Log for post-ship cleanup
  - Document findings

**Artifacts created/updated:**
- Test results and reports
- `SUMMARY.md` - Verification Results section
- Updated `STATE.md`

**Who:** QA, verifier, or second engineer

**Duration:** Hours to a day per plan

**Next:** Move to SHIP (if passed) or back to EXECUTE (if failed)

---

### 6. SHIP (Deployment)

**Purpose:** Deploy to production or merge to main.

**When to use:** After VERIFY passes and plan is approved.

**What you do:**
- Final sanity checks
- Merge to main / deploy to production
- Update documentation
- Notify stakeholders
- Update STATE.md:
  - Increment phase/plan counter
  - Mark phase complete (if last plan)
  - Point Next Action to next phase
- Create SUMMARY.md

**Artifacts created/updated:**
- `SUMMARY.md` - Complete execution summary
- `STATE.md` - Progress updated, velocity tracked
- Deployed code in production

**Who:** Tech lead or designated shipper

**Duration:** Hours per plan

**Next:** Back to PLAN for next plan, or DISCUSS for next phase

---

## State Flow Diagram

```
START
  ↓
[INIT] → Create PROJECT.md, REQUIREMENTS.md, ROADMAP.md
  ↓
[DISCUSS] → Team alignment, document decisions
  ↓
[PLAN] → Create detailed execution plans
  ↓
[EXECUTE] → Build according to plan
  ↓
[VERIFY] → Test and validate
  ↓
  ├─→ Tests pass? ─→ YES ─→ [SHIP]
  └─→ Tests fail? ─→ NO ──→ Back to [EXECUTE]
  ↓
[SHIP] → Deploy or merge
  ↓
  ├─→ More plans in phase? ─→ YES ─→ Back to [PLAN]
  └─→ More phases? ─→ YES ─→ Back to [DISCUSS]
  └─→ All done? ─→ YES ─→ END

Legend:
[STEP] = Workflow step
→ = Transition
YES/NO = Decision point
```

---

## Decision Tree for `/gsd:next`

When using `/gsd:next` command to auto-advance, the system follows this logic:

```
Current Status = ?

  IF initializing:
    Ask: "Ready to discuss approach?"
    → If yes: DISCUSS
    → If no: Stay in INIT, ask what's needed

  IF discussing:
    Ask: "Team aligned? Ready to plan?"
    → If yes: PLAN
    → If no: Stay in DISCUSS, surface open questions

  IF planning:
    Ask: "Plan complete? Ready to execute?"
    → If yes: EXECUTE
    → If no: Stay in PLAN, ask what's missing

  IF executing:
    Ask: "All tasks complete? Ready to verify?"
    → If yes: VERIFY
    → If no: Stay in EXECUTE, ask what's next

  IF verifying:
    IF tests pass:
      Ask: "Results good? Ready to ship?"
      → If yes: SHIP
      → If no: Stay in VERIFY, ask what to fix
    ELSE (tests failed):
      Ask: "Fix issues and re-run verification?"
      → If yes: Back to EXECUTE
      → If no: Stay in VERIFY, escalate

  IF shipping:
    Ask: "Deployment complete?"
    → If yes and more plans in phase: PLAN (next plan)
    → If yes and more phases: DISCUSS (next phase)
    → If yes and all done: Project complete!
    → If no: Stay in SHIP
```

---

## Tips for Team Workflows

### Who does what?

| Role | Main Responsibilities | Key Steps |
|------|----------------------|-----------|
| **Tech Lead** | Oversee workflow, approve plans, resolve blockers | INIT, DISCUSS, PLAN review, SHIP |
| **Engineer** | Execute plans, implement features, write code | EXECUTE, commit code |
| **QA/Verifier** | Test implementation against acceptance criteria | VERIFY, create test reports |
| **Product** | Define requirements, acceptance criteria | REQUIREMENTS.md, ROADMAP.md |
| **Full Team** | Async discussion and decisions | DISCUSS, checkpoint tasks |

### When to meet synchronously?

- **INIT:** Yes - kickoff meeting (1-2 hours)
- **DISCUSS:** Maybe - if complex, sync discussion; otherwise async comments
- **PLAN:** No - planner creates, team reviews asynchronously
- **EXECUTE:** No - async progress; daily check-in on blockers
- **VERIFY:** No - async; verifier reports findings
- **SHIP:** Maybe - brief handoff meeting; otherwise async

### Async workflow (distributed teams)

1. Tech lead posts PLAN.md in shared channel
2. Team reviews and comments (24 hours)
3. Engineer starts EXECUTE, posts progress in #shipflow-progress
4. Daily: "Yesterday I did X, today I'm doing Y, blocker: Z" message
5. When done: Post "Ready for VERIFY"
6. QA verifies (24 hours)
7. If pass: Ship and update STATE.md
8. If fail: QA posts issues; engineer fixes and re-runs VERIFY

### Handling time zones

- Async first: Use comments and written communication
- Decisions: Post decision point, wait 24 hours for team feedback, log decision in STATE.md
- Blockers: Escalate immediately in Slack, don't wait for sync meeting
- Daily syncs: Optional; focus on unblocking issues

---

## Common Workflows

### Quick feature (1 day)

```
INIT (skip) → DISCUSS (quick) → PLAN → EXECUTE → VERIFY → SHIP
```

If it's really simple: Skip DISCUSS, go straight from PLAN to EXECUTE.

### Complex feature (1-2 weeks)

```
INIT (full) → DISCUSS (full) → PLAN → EXECUTE (multiple days)
→ VERIFY → Might need to go back to EXECUTE
→ SHIP → Repeat for next plan
```

### Bug fix

```
PLAN (separate plan) → EXECUTE → VERIFY → SHIP
```

(Skip INIT and DISCUSS; use existing project context)

### Refactoring

```
PLAN (technical plan) → EXECUTE → VERIFY (includes regression testing)
→ SHIP
```

---

## Anti-patterns to Avoid

| Anti-pattern | Problem | What to do instead |
|--------------|---------|-------------------|
| Skip PLAN → jump to EXECUTE | Team doesn't know what to build | Always create PLAN.md first, even for simple work |
| EXECUTE for days without updating STATE.md | Team loses track of progress | Update STATE.md at least daily |
| Skip VERIFY | Bugs reach production | Always run verification checklist |
| VERIFY finds major issues, no SUMMARY | Learnings are lost | Always create SUMMARY.md with deviations |
| Plan too big → takes weeks to EXECUTE | Burnout and slow feedback | Break plans into 1-3 day chunks |
| No decision checkpoints | Scope creeps silently | Use checkpoint:decision tasks for ambiguous work |
| Forget to commit after tasks | Code history is messy | Commit after each task if git enabled |

---

## Troubleshooting

### "I don't know what to do next"
1. Check STATE.md - Next Action field
2. If that's unclear, check PLAN.md - next task
3. If plan is done, check SUMMARY.md to understand what was delivered
4. Update STATE.md with next action

### "We're blocked"
1. Document blocker in STATE.md - Active Blockers section
2. Tag the owner responsible
3. Create a checkpoint:decision task in PLAN to unblock
4. Don't wait - escalate in chat immediately

### "Work is taking longer than planned"
1. Check if you're hitting Rule 1/2 deviations (bugs, missing critical features)
2. If yes, log in SUMMARY.md and update timeline
3. If no, re-estimate and communicate delay to stakeholders
4. Break remaining work into smaller tasks

### "We discovered a better approach mid-execution"
1. Document in SUMMARY.md - Deviations section
2. Decide: Is this a Rule 4 (architectural change) requiring discussion?
3. If yes, pause execution and bring to team in DISCUSS
4. If no, proceed with auto-fix and document decision

---

## Quick Reference

- **INIT:** Define what we're building
- **DISCUSS:** Align on how we're building it
- **PLAN:** Break down how into specific tasks
- **EXECUTE:** Do the tasks
- **VERIFY:** Make sure it works
- **SHIP:** Deploy it
- **Repeat:** For next plan or phase
