---
name: gsd:discuss
description: Capture implementation decisions before planning a phase
argument-hint: "[phase-number] [--batch]"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, Task, WebFetch, WebSearch]
---

<objective>
Identify and document implementation decisions for a specific phase before planning work. Surface gray areas and assumptions, ask targeted questions based on what's being built, and create a shared understanding document.
</objective>

<process>

## Step 1: Validate Input
- Confirm phase number provided (e.g., 01, 02, etc)
- Check that `.project/ROADMAP.md` exists
- Load phase definition from `config.json`
- If phase doesn't exist: error with valid phase list

## Step 2: Load Phase Context
From `.project/`:
- Read ROADMAP.md to understand phase scope
- Read config.json for phase requirements and owner
- Read PROJECT.md for tech stack and constraints
- Identify what's being built in this phase (API? UI? Data layer? etc)

Categorize phase type:
- **API Phase**: Focused on backend/endpoints/integrations
- **UI Phase**: Focused on frontend/components/interactions
- **Data Phase**: Focused on database/schema/migrations
- **Infrastructure Phase**: Focused on deployment/tooling/setup
- **Mixed Phase**: Multiple areas

## Step 3: Generate Phase-Specific Questions
Based on phase type and requirements, generate targeted questions:

### For API Phases:
1. **Request/Response Format**: What data structure? JSON? Pagination? Sorting?
2. **Error Handling**: How do we communicate failures? (status codes, error objects, logging)
3. **Authentication**: Who can call this? (public, authenticated, role-based)
4. **Rate Limiting**: Do we need throttling? (per-user, per-IP, global)
5. **Caching**: Should responses be cached? (where, how long, invalidation)
6. **Versioning**: How do we handle breaking changes? (v1/v2, deprecation)
7. **Documentation**: Where does API spec live? (OpenAPI, internal wiki)
8. **Third-party Integrations**: If integrating external APIs, which ones? Rate limits?

### For UI Phases:
1. **Layout System**: Fixed, responsive, mobile-first? Breakpoints?
2. **Interactions**: Animations? Transitions? Loading states?
3. **Accessibility**: WCAG level? Keyboard nav? Screen readers?
4. **State Management**: How do we share state? (props, context, store, URL)
5. **Form Handling**: Validation? Error display? Submit feedback?
6. **Data Fetching**: Where does data come from? Async patterns?
7. **Styling Approach**: CSS modules, Tailwind, CSS-in-JS? Design tokens?
8. **Component Library**: Use existing? Build custom? From design system?

### For Data Phases:
1. **Schema Design**: Table names? Relationships? Constraints?
2. **Migrations**: How do we handle schema changes? (versioned, auto, manual)
3. **Indexing**: Performance? Query patterns? What to index?
4. **Backup/Recovery**: How often? Redundancy? Disaster recovery?
5. **Data Validation**: Where does it happen? (database, application, both)
6. **Audit Trail**: Do we track changes? Who did what when?
7. **Access Control**: Row-level security? Column masking?
8. **Testing**: Fixtures? Seed data? Test database strategy?

### For Infrastructure Phases:
1. **Environment Strategy**: Dev, staging, prod? Local development?
2. **Deployment Process**: How do we ship code? CI/CD pipeline?
3. **Monitoring & Logging**: What do we track? Where?
4. **Secrets Management**: How do we handle credentials?
5. **Database Migrations**: How do we deploy schema changes?
6. **Rollback Strategy**: How do we undo mistakes?
7. **Cost Optimization**: Resource sizing? Scaling policy?
8. **Documentation**: How do new team members get started?

### Cross-Cutting (all phases):
1. **Testing Strategy**: Unit, integration, e2e? Coverage targets?
2. **Code Review Process**: Who reviews? What's the checklist?
3. **Documentation**: Inline comments? External docs? Decision records?
4. **Performance**: Any targets? (response time, bundle size, etc)
5. **Security**: Any concerns specific to this phase?
6. **Dependencies**: New libraries/tools? Version constraints?

## Step 4: Prioritize Questions
Filter questions:
- Keep only relevant to phase type and requirements
- Remove duplicates from previous phases (check NN-CONTEXT.md files)
- Highlight high-impact decisions (affect multiple components/timeline)
- Group related questions

Limit to 8-12 high-impact questions for focused discussion.

## Step 5: Question Delivery

### Standard Mode (no --batch):
Present questions one at a time:
```
Phase [NN]: [Phase Name]
Question [X]/[Y]

[Question]

Your answer: _
```

For each answer:
- Capture verbatim
- If answer seems incomplete, ask follow-up
- If answer conflicts with PROJECT.md or previous decisions, note conflict
- Move to next question

### Batch Mode (--batch flag):
Present all questions together:
```
Phase [NN]: [Phase Name]
Decision Capture - Answer all questions:

1. [Q1]
   Answer: _

2. [Q2]
   Answer: _

...
```

User provides all answers, then proceed to documentation.

## Step 6: Conflict Resolution
If answers conflict with existing decisions:
1. Show the conflict
2. Ask: "Update previous decision or override?"
3. Document rationale if overriding
4. Update STATE.md with decision change

## Step 7: Create NN-CONTEXT.md
Generate document in `.project/phases/NN-slug/`:

```markdown
# Phase [NN]: [Phase Name] - Implementation Decisions

## Overview
- Phase Duration: [from ROADMAP]
- Requirements: [REQ list from ROADMAP]
- Phase Type: [API/UI/Data/Infrastructure/Mixed]
- Owner: [from config]

## Key Decisions

### [Decision Category 1]
**Decision**: [The decision made]
**Rationale**: [Why we decided this]
**Implications**: [What this affects]
**Questions Resolved**: Q1, Q3

### [Decision Category 2]
[Same structure]

...

## Open Questions
[Any decisions deferred until planning phase]

## Dependencies on Previous Phases
- Phase XX: [dependency description]
- [Others]

## Assumptions
- Assumption 1: [What we're assuming to be true]
- Assumption 2: [Others]

## Risk Notes
- Risk 1: [Potential issue and mitigation]
- [Others]

---
Created: [date]
Updated by: [user]
Reviewed by: [TBD]
```

## Step 8: Summary & Next Steps
Display:
```
✅ Decisions captured: Phase [NN]
📄 Document created: .project/phases/[NN-slug]/NN-CONTEXT.md

Key Decisions Made:
- [Decision 1]
- [Decision 2]
- [Decision 3]

Open Questions: [count]
[List if any]

Next: Run `gsd:plan [NN]` to create execution plans based on these decisions
```

## Step 9: Update STATE.md
Add to current decisions section:
```
- Phase [NN] decisions captured: [date]
- Open decision count: [count]
- Reviewer assigned: [TBD]
```

</process>

<error-handling>
- **Invalid phase number**: List valid phases and ask to retry
- **Missing CONTEXT from previous phase**: Suggest reviewing that phase's decisions
- **Conflicting decisions**: Don't force resolution, note conflict and escalate
- **User unclear on decision**: Ask clarifying questions until confident
- **New risk discovered**: Capture in Risk Notes section, suggest adding to backlog
</error-handling>

<edge-cases>
- **Decisions are opinion-based**: Document competing viewpoints and the chosen approach
- **Unknown unknowns**: Capture as "Open Questions" for research phase
- **Team disagreement**: Document majority decision but note dissent in comments
- **Dependency on external decision**: Mark as blocked, note blocker in STATE.md
- **Reusing patterns from previous phase**: Reference the previous NN-CONTEXT.md document
</edge-cases>

<tips>
- Questions should be specific, not vague ("Which database?" → "Should we use PostgreSQL, MongoDB, or DynamoDB for user data?")
- Group related questions but present separately
- Decisions made here drive the questions in `gsd:plan`
- Use `--batch` mode for remote teams or async decision-making
- If team is uncertain, note it and resolve during planning phase
</tips>
