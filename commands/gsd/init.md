---
name: gsd:init
description: Initialize a new GSD Claude Pack project with comprehensive discovery
argument-hint: "[--auto]"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, Task, WebFetch, WebSearch]
---

<objective>
Initialize a complete GSD Claude Pack project by conducting thorough discovery, creating foundational project documents, and establishing phased roadmap. Support both interactive and auto modes for different team preferences.
</objective>

<process>

## Step 1: Validate Environment
- Check if `.project/` directory already exists
  - If yes: ask user if they want to reinitialize (warn: will overwrite)
  - If no: proceed with initialization
- Verify current working directory is project root

## Step 2: Discovery Phase (unless --auto flag)
Conduct structured discovery through targeted questions in 5 areas:

### 2A: Vision & Goals
Ask:
1. What is the product/project name?
2. In 1-2 sentences, what does it do and for whom?
3. What are the top 3 success metrics? (user growth, revenue, engagement, etc)
4. What's the timeline? (weeks, months, hard deadline?)
5. What's the primary constraint? (timeline, budget, team size, technical debt)

### 2B: Technical Context
Ask:
1. What's the current tech stack? (frontend/backend/database/deployment)
2. Are you building from scratch or modifying existing codebase?
3. Key technical constraints or requirements?
4. Any non-negotiable tools or patterns?

### 2C: Team & Scope
Ask:
1. Team size and composition? (# developers, designers, PMs)
2. Is this feature-focused or infrastructure-focused?
3. Estimated v1 scope? (MVP, beta, full-featured)
4. Any known unknowns or high-risk areas?

### 2D: Auto Mode
If `--auto` flag provided, use sensible defaults:
- Vision: "User will provide via PROJECT.md edits"
- Success metrics: ["Shipped on time", "Team aligned", "No critical bugs"]
- Timeline: "4 weeks"
- Team size: "3"
- Tech: "To be documented"
- Constraints: "Time-based"

## Step 3: Research Phase (optional, interactive mode only)
If user confirms, offer to spawn 4 parallel research agents:
1. **Stack Research**: Current best practices, tooling, libraries
2. **Feature Research**: Similar products, feature patterns, common pitfalls
3. **Architecture Research**: Scalability patterns, modularity approaches
4. **Risk Research**: Technical risks, common failure modes

Prompt user:
"Should I spawn research agents for these 4 areas? This will take 5-10 minutes but provide deeper context."

If yes: Create task for each researcher, collect findings into `NN-CONTEXT.md`
If no: Continue to requirements extraction

## Step 4: Requirements Extraction
For each area of work identified (frontend, backend, API, database, etc):

Ask:
1. What MUST be in v1? (must-have, blocks shipping)
2. What SHOULD be in v1? (nice-to-have, improves v1)
3. What's v2? (post-launch enhancements)
4. What's out-of-scope? (acknowledged but not doing)

Record with IDs: REQ-001, REQ-002, etc.
Format:
```
## V1 (Must-Have)
- REQ-001: [description] [owner/estimate]

## V1 (Should-Have)
- REQ-002: [description]

## V2 (Future)
- REQ-003: [description]

## Out-of-Scope
- REQ-004: [description] (reason: ...)
```

## Step 5: Roadmap Creation
Based on requirements and timeline, create phased roadmap:

1. Organize requirements into 3-5 phases based on:
   - Technical dependencies (some must happen before others)
   - User value (phases ship incrementally)
   - Risk reduction (high-risk work earlier)
   - Team bandwidth

2. For each phase, create:
   - Phase name (e.g., "Core API", "Authentication", "UI Framework")
   - Mapped requirements (REQ-001, REQ-002, ...)
   - Rough duration (days or weeks)
   - Success criteria (what "done" means)
   - Risk assessment (low/medium/high)

3. Format as table in ROADMAP.md:
```
| Phase | Requirements | Duration | Status | Progress |
|-------|-------------|----------|--------|----------|
| 01-core-api | REQ-001, REQ-002 | 1 week | Not Started | ░░░░░░░░░░ 0% |
| 02-auth | REQ-003, REQ-004 | 3 days | Not Started | ░░░░░░░░░░ 0% |
```

## Step 6: User Approval
Display roadmap and ask:
"Does this roadmap match your vision? Any reordering, splitting, or combining needed?"

Wait for user confirmation before proceeding.

## Step 7: Create Project Files

Create `.project/` directory and files:

### `.project/PROJECT.md`
```markdown
# [Project Name]

## Vision
[Vision statement from discovery]

## Goals
[Top 3 success metrics]

## Constraints
- Timeline: [weeks/deadline]
- Team: [size and composition]
- Primary constraint: [constraint]

## Tech Stack
- Frontend: [tech]
- Backend: [tech]
- Database: [tech]
- Deployment: [tech]

## Known Risks
[Key risks identified]

## Team Contacts
- Lead: [name/role]
- [Other key roles]

---
Last updated: [date]
```

### `.project/REQUIREMENTS.md`
[All requirements from Step 4, organized by v1/v2/out-of-scope]

### `.project/ROADMAP.md`
[Phased roadmap table from Step 5]

### `.project/STATE.md`
```markdown
# Project State

## Current Position
- Phase: Not Started
- Last Action: Initialized
- Team Velocity: [TBD]

## Current Decisions
[To be populated as work progresses]

## Blockers
[To be populated]

## Metrics
- Phases Completed: 0
- Phases In Progress: 0
- Planned Velocity: [days per phase]

---
Last updated: [date]
Updated by: [user]
```

### `.project/config.json`
```json
{
  "projectName": "[from discovery]",
  "phases": [
    {
      "number": 1,
      "slug": "[phase slug]",
      "requirements": ["REQ-001", "REQ-002"],
      "estimatedDays": [estimate],
      "owner": "[default owner]"
    }
  ],
  "team": {
    "size": [size],
    "composition": "[discovery answer]"
  },
  "settings": {
    "gitCommitPerTask": true,
    "autoVerify": true,
    "parallelization": "auto"
  }
}
```

## Step 8: Initialize Phase Directories
Create directory structure for each phase:
```
.project/
  phases/
    01-phase-slug/
    02-phase-slug/
    ...
```

## Step 9: Success Summary
Display:
```
✅ Project initialized: [name]
✅ [X] requirements captured ([# v1], [# v2], [# out-of-scope])
✅ [X] phases defined
✅ Documents created:
  - .project/PROJECT.md
  - .project/REQUIREMENTS.md
  - .project/ROADMAP.md
  - .project/STATE.md
  - .project/config.json

Next: Run `gsd:discuss 01` to explore implementation decisions for Phase 1
```

</process>

<error-handling>
- **Missing .project directory**: Create it automatically
- **Reinitializing**: Offer backup and confirmation before overwriting
- **Incomplete discovery**: For --auto mode, use sensible defaults but note in STATE.md that values need review
- **Conflicting requirements**: Ask user to clarify dependencies
- **Impossible timeline**: Warn user about risk but don't block
</error-handling>

<edge-cases>
- User has no clear vision: Guide them through thinking about customer and value
- Very large scope: Suggest breaking into more phases or reducing v1 scope
- Team changes after init: gsd:state command can update team composition
- Requirements keep changing: Note in STATE.md that discovery is incomplete, checkpoint before proceeding
</edge-cases>
