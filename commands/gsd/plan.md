---
name: gsd:plan
description: Research, plan, and verify execution tasks for a phase
argument-hint: "[phase-number] [--research-only] [--skip-research]"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, Task, WebFetch, WebSearch]
---

<objective>
Create comprehensive, atomic execution plans for a phase. Each plan is small enough to execute in fresh context with clear dependencies, verification steps, and success criteria. Optionally research the domain first, then verify all plans are sound before handing to executors.
</objective>

<process>

## Step 1: Validate and Load Context
- Confirm phase number provided
- Check that `.project/` exists with ROADMAP.md, config.json
- Check that `phases/NN-slug/NN-CONTEXT.md` exists (decisions must be made first)
- Load all phase context:
  - Phase requirements (from config.json)
  - Phase decisions (from NN-CONTEXT.md)
  - Tech stack (from PROJECT.md)
  - Previous phase summaries (for context)

If NN-CONTEXT.md missing: error and ask user to run `gsd:discuss NN` first

## Step 2: Determine Research Necessity
Check if research should happen:
- If `--skip-research`: proceed directly to planning
- If `--research-only`: do research, generate plans, but don't verify (user will review)
- Default: Research if needed, then plan, then verify

Determine research need:
- Are decisions in NN-CONTEXT.md complete? (no open questions)
- Does PROJECT.md have clear tech choices?
- Are there dependencies on external systems/APIs?

If research needed and no flags:
  - Ask user: "Run research phase first? (2-5 minutes, recommended)"
  - Wait for confirmation

## Step 3: Research Phase (Optional)

If research proceeding, spawn research agent task with prompt:

```
You are a research specialist for the GSD Claude Pack project.

Phase: [NN]: [Phase Name]
Requirements: [REQ list]
Tech Stack: [stack from PROJECT.md]
Decisions: [key decisions from NN-CONTEXT.md]

Your mission: Research and document findings that will inform execution planning.

Research Areas:
1. **Best Practices**: Current standard approaches for [phase type]
2. **Library/Tool Evaluation**: Recommended libraries, frameworks, tools
3. **Architecture Patterns**: Common patterns for this type of work
4. **Known Pitfalls**: Common mistakes teams make
5. **Performance Considerations**: What affects speed/scale/reliability
6. **Testing Strategies**: What approaches work best

Output a detailed research report with:
- Key findings (3-5 big takeaways)
- Recommended approaches (ranked by suitability to our decisions)
- Tools/libraries evaluation (pros/cons for each candidate)
- Risk mitigation strategies (how to avoid common pitfalls)
- Performance checkpoints (what to measure)

Be specific and actionable. The output will inform detailed execution plans.
```

Collect findings into `.project/phases/NN-slug/NN-RESEARCH.md`

Research document format:
```markdown
# Phase [NN]: Research Findings

## Overview
- Researched: [date]
- Researcher: [name/agent]
- Scope: [what was researched]

## Key Findings
1. [Finding 1]
2. [Finding 2]
3. [Finding 3]

## Recommended Approaches
### Approach A: [Name]
- Pros: [list]
- Cons: [list]
- Fits our decisions: [yes/no]
- Complexity: [low/medium/high]

### Approach B: [Name]
[Same structure]

## Tools & Libraries
- Library A: [description, version, fit]
- Library B: [description, version, fit]

## Known Pitfalls
- Pitfall 1: [description, how to avoid]
- [Others]

## Performance Checkpoints
- [What to measure and targets]

---
Recommendations: [Explicit top recommendations for planning phase]
```

## Step 4: Break Phase into Tasks
Decompose phase requirements into 2-4 atomic tasks.

Each task should be:
- **Atomic**: Completable by one person in fresh context (1-3 hours max)
- **Independent**: Minimal dependencies on other tasks (or clearly ordered)
- **Testable**: Has clear verification steps
- **Shippable**: Can be merged without breaking main branch
- **Documented**: Self-contained with all needed context

For each requirement in the phase:
1. Identify what files/components must be created/modified
2. Identify external dependencies (APIs, libraries, other phases)
3. Group logically (related files go to same task)
4. Create 2-4 task groups total

Example breakdown for "Authentication" phase with REQ-003, REQ-004:
- Task 1: Database schema + user model
- Task 2: Login endpoint + token generation
- Task 3: Auth middleware + protected routes
- Task 4: Tests + documentation

## Step 5: Create Detailed Task Plans
For each task, create `NN-PLAN-NNN.md` file (NNN = 001, 002, 003, etc):

```markdown
# Phase [NN]: Plan [NNN] - [Task Name]

## Overview
- Task: [What are we building?]
- Requirements: [REQ-XXX, REQ-YYY]
- Dependencies:
  - Other tasks: [list]
  - External: [APIs, libraries, data]
- Estimated effort: [hours]
- Owner: [assigned developer]

## Context
[Summarize NN-CONTEXT.md decisions relevant to this task]

## Detailed Steps

### Step 1: [Step Name]
- Action: [What to do]
- Files involved: [list with brief role]
- Dependencies: [Step X depends on Step Y]

### Step 2: [Step Name]
[Same structure]

### Step N: [Step Name]
[Same structure]

## Task Structure

Below is the atomic task definition that will be executed:

\`\`\`xml
<task type="auto">
  <name>[Task Name]</name>
  <description>[Brief description of what gets built]</description>
  <files>
    <file role="new">src/path/to/new_file.ts</file>
    <file role="modify">src/path/to/existing_file.ts</file>
    <file role="test">tests/path/to/test_file.test.ts</file>
  </files>
  <dependencies>
    <task>Phase [NN] Plan [NNN-1] [depends on this task]</task>
    <external>Library X version Y</external>
  </dependencies>
  <action>
    Precise, implementation-ready instructions:

    1. [Step 1 with code context]
    2. [Step 2 with expected outputs]
    3. [Step 3]
    ...

    Key implementation details:
    - [Detail 1]
    - [Detail 2]

    Use the decisions from phase context:
    - [Reference NN-CONTEXT.md decision]
    - [Reference research finding]
  </action>
  <verify>
    How to verify this task is complete:
    - [ ] Files created/modified: [list paths]
    - [ ] Code compiles/syntax check: [command]
    - [ ] Tests pass: [command]
    - [ ] Functionality test: [manual steps or test script]
    - [ ] No regressions: [test suite or manual]
  </verify>
  <done>
    Definition of done for this task:
    - Code written and reviewed by team standards
    - Tests passing (unit + integration if applicable)
    - Documentation updated (comments, READMEs, etc)
    - Changes committed with message: "[NN-NNN] [Task Name]"
    - No build warnings or linting errors
  </done>
</task>
\`\`\`

## Acceptance Criteria
- [ ] Code follows team standards (linting, formatting)
- [ ] Tests pass (unit, integration, e2e if applicable)
- [ ] Documentation complete (code comments, external docs)
- [ ] Verification steps pass
- [ ] Ready to merge to main without coordination

## Rollback Plan
If this task fails mid-execution:
1. [Describe how to undo changes]
2. [What dependencies break]
3. [How to notify team]

## Notes
- [Any additional context]
- [Gotchas to watch for]
- [Reference to research findings if applicable]

---
Created: [date]
Created by: [user]
Reviewed by: [TBD]
```

## Step 6: Determine Task Order
Analyze dependencies:
- List all tasks
- Identify which tasks are prerequisites for others
- Group independent tasks (can run in parallel)
- Order dependent tasks sequentially

Create dependency graph:
```
Task 1 (independent)
Task 2 (independent)
  ↓
Task 3 (depends on 1, 2)
  ↓
Task 4 (depends on 3)
```

Execution waves:
- Wave 1: Tasks 1, 2 (parallel)
- Wave 2: Task 3 (after wave 1)
- Wave 3: Task 4 (after wave 2)

## Step 7: Verify Plans with Plan-Checker Agent
Spawn verification agent with all plans:

```
You are a plan verification specialist. Your job is to validate execution plans.

Phase: [NN]: [Phase Name]
Plans to verify: [list all NN-PLAN-NNN.md files]
Tech Stack: [from PROJECT.md]
Decisions: [from NN-CONTEXT.md]

For each plan, verify:
1. **Completeness**: All steps needed to complete the task? Any missing steps?
2. **Atomicity**: Can this be done in fresh context? Or is it too large?
3. **Dependencies**: Are dependencies correctly listed? Are there hidden dependencies?
4. **Verification**: Are verification steps sufficient to confirm quality?
5. **Real-world**: Would this actually work in the tech stack? Any obvious gaps?
6. **Context**: Does the task have all info needed from NN-CONTEXT.md and research?
7. **Ordering**: Are dependent tasks ordered correctly?
8. **Effort**: Are time estimates realistic?

Output a verification report with:
- Summary: Plans ready / needs revision
- Per-plan feedback: Issues found (if any)
- Suggestions: How to improve unclear plans
- Risk warnings: Any high-risk tasks or dependencies

Be constructive. The goal is catching issues before execution.
```

Collect verification into `.project/phases/NN-slug/NN-VERIFICATION-PLANS.md`

Verification report format:
```markdown
# Phase [NN]: Plan Verification

## Summary
- Plans reviewed: [count]
- Status: ✅ Ready / ⚠️ Needs revision
- Issues found: [count]

## Per-Plan Review

### Plan [NNN]: [Task Name]
- Status: ✅ Ready / ⚠️ Needs revision
- Issues: [list]
- Suggestions: [list]

### Plan [NNN+1]: [Task Name]
[Same structure]

## Risk Assessment
- High-risk tasks: [list]
- Dependency risks: [description]
- Unknown unknowns: [things we might have missed]

## Recommendations
[Top recommendations for execution]

---
Verification date: [date]
Verified by: [agent]
```

## Step 8: Iterate if Needed
If verification found issues:
1. Display issues to user
2. Ask: "Update plans based on feedback?"
3. If yes: Update affected NN-PLAN-NNN.md files
4. Re-run verification (or user confirms they'll fix during execution)
5. If no: Continue with known issues noted

## Step 9: Create Execution Summary
Generate `.project/phases/NN-slug/NN-EXECUTION-PLAN.md`:

```markdown
# Phase [NN]: Execution Plan

## Overview
- Phase: [NN]: [Phase Name]
- Requirements: [REQ list]
- Total Effort: [estimated person-days]
- Planned Timeline: [weeks]
- Verification Status: [Ready/Needs review]

## Execution Waves
### Wave 1: [date estimate]
- Plan [NNN]: [Task Name] (assigned to: [owner])
- Plan [NNN+1]: [Task Name] (assigned to: [owner])

### Wave 2: [date estimate]
- Plan [NNN+2]: [Task Name] (depends on Wave 1)

[Additional waves]

## Critical Path
[Tasks that determine overall timeline]

## Parallel Opportunities
[Tasks that can run simultaneously]

## Communication Plan
- Daily standup: [time]
- Check-in on blockers: [frequency]
- Integration testing: [when]

## Success Criteria
- All verification steps pass
- All acceptance criteria met
- No blocking issues at code review
- Quality gates passed

## Contingency
- If a task blocks: [escalation path]
- If blocker unblocks: [restart procedure]
- If timeline slips: [contingency plans]

---
Plan created: [date]
Reviewed by: [TBD]
```

## Step 10: Display Summary
```
✅ Planning complete: Phase [NN]

Planning Artifacts:
- Research: .project/phases/[NN-slug]/NN-RESEARCH.md
- [X] plans: .project/phases/[NN-slug]/NN-PLAN-001.md, etc.
- Verification: .project/phases/[NN-slug]/NN-VERIFICATION-PLANS.md
- Execution: .project/phases/[NN-slug]/NN-EXECUTION-PLAN.md

Execution Summary:
- Total tasks: [count]
- Execution waves: [count]
- Estimated effort: [hours/days]
- Parallel tasks available: [count]

Ready for execution: Yes ✅

Next: Run `gsd:execute [NN]` to execute all plans
```

</process>

<error-handling>
- **Missing NN-CONTEXT.md**: Stop and require user to run `gsd:discuss NN` first
- **Research takes too long**: Cap at 10 minutes, continue with incomplete research
- **Plans too complex**: Break down further or split across phases
- **Circular dependencies**: Catch and ask user to reorder requirements
- **Verification finds critical issues**: Ask user to fix before execution
</error-handling>

<edge-cases>
- **Very simple phase**: Might only need 1-2 tasks, that's okay
- **Research contradicts decisions**: Document conflict in research, ask user to review
- **Task spans multiple languages/frameworks**: That's okay if atomic, document well
- **External API integration**: Document API contract in task, include error cases
- **Parallel execution not possible**: Sequential is fine, just note timeline impact
</edge-cases>

<tips>
- Task naming should be specific: "Build user authentication" → "Implement login endpoint with JWT token generation"
- XML task structure is what executors will follow - be precise in the `<action>` section
- Verification steps should be copy-paste-able commands when possible
- Research phase saves execution time - encourage it unless timeline is critical
- Each plan should include all context it needs - executors work in fresh context
</tips>
