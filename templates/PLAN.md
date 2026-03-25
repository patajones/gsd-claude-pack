# PLAN.md - Execution Plan Template

---
phase: 1
plan_number: A
wave: 1
depends_on: []
must_haves:
  - REQ-001
  - REQ-002
requirements:
  - REQ-001
  - REQ-002
  - REQ-003
---

## Phase Goal

[What this phase accomplishes. One sentence summary of the concrete outcome.]

**Related requirements:** [List of REQ-XXX IDs]

## Prerequisites

Before starting this plan, ensure:
- [ ] [Prerequisite 1 is complete]
- [ ] [Prerequisite 2 is ready]
- [ ] [Prerequisite 3 is available]
- [ ] [All blockers from previous plan are resolved]

## Context

[Why this plan matters in the broader phase. How it relates to other plans in the phase.]

**Dependencies on other plans:**
- Depends on Plan [X] for [specific output]
- Blocks Plan [Y] until [specific task] is done

## Tasks

### Task 1: [Task Name]

```xml
<task>
  <name>Create database schema for [feature]</name>
  <files>
    <create>backend/database/schema.sql</create>
  </files>
  <action>
    Design and implement the PostgreSQL schema for storing [entity] with the following fields:
    - id (UUID, primary key)
    - name (VARCHAR 255, NOT NULL)
    - created_at (TIMESTAMP, default NOW())

    Include indexes on [field] for performance.
  </action>
  <verify>
    - Schema file exists and is valid SQL
    - All required fields are present
    - Indexes are created
    - Can be imported into development database without errors
  </verify>
  <done>
    Schema can be imported and tables are queryable
  </done>
</task>
```

### Task 2: [Task Name]

```xml
<task>
  <name>Implement API endpoint for [feature]</name>
  <files>
    <edit>backend/src/routes/api.js</edit>
    <create>backend/src/handlers/[feature].js</create>
    <create>backend/tests/[feature].test.js</create>
  </files>
  <depends_on>Task 1</depends_on>
  <action>
    Create a POST /api/[entity] endpoint that:
    1. Accepts JSON payload with fields: [list]
    2. Validates input using [validation library]
    3. Saves to database using [ORM]
    4. Returns 201 with created resource

    Also handle errors:
    - 400 for invalid input
    - 500 for database errors
  </action>
  <verify>
    - Endpoint can be called with curl/Postman
    - Valid input creates database record
    - Invalid input returns 400
    - Database errors return 500
    - Response matches expected schema
  </verify>
  <done>
    Endpoint is tested and working
  </done>
</task>
```

### Task 3: [Task Name - Decision Point]

```xml
<task>
  <name>Decide: [Decision that needs to be made]</name>
  <type>checkpoint:decision</type>
  <depends_on>Task 2</depends_on>
  <action>
    Decide between two approaches:

    Option A: [Description of approach A with pros/cons]
    Option B: [Description of approach B with pros/cons]

    Consider: [relevant factors]
  </action>
  <verify>
    - Decision is documented
    - Rationale is recorded
    - Impacts on future tasks are understood
  </verify>
  <done>
    Decision is made and documented in STATE.md
  </done>
</task>
```

### Task 4: [Task Name - Verification Checkpoint]

```xml
<task>
  <name>Verification: [What to verify]</name>
  <type>checkpoint:verification</type>
  <depends_on>Task 3</depends_on>
  <action>
    Run through the following verification checklist:
    1. [Verify criterion 1]
    2. [Verify criterion 2]
    3. [Verify criterion 3]

    Document results in the test output.
  </action>
  <verify>
    - All criteria are met
    - No regressions detected
    - Performance is acceptable
  </verify>
  <done>
    Plan is verified and ready for next phase
  </done>
</task>
```

## Verification Checklist

Before this plan is considered complete:

- [ ] All tasks are implemented
- [ ] Code follows project style guide
- [ ] All new code has tests (>80% coverage)
- [ ] All tests pass locally
- [ ] Documentation is updated
- [ ] No breaking changes introduced
- [ ] Performance targets are met
- [ ] Security requirements are satisfied
- [ ] Code review is complete
- [ ] Acceptance criteria for REQ-001 are met
- [ ] Acceptance criteria for REQ-002 are met
- [ ] Acceptance criteria for REQ-003 are met

## Success Criteria

This plan is successful when:
1. [Measurable outcome 1]
2. [Measurable outcome 2]
3. [Measurable outcome 3]

## Rollback Plan

If this plan needs to be reverted:
1. [How to revert database changes]
2. [How to revert code changes]
3. [How to verify rollback was successful]

## Notes

[Any additional context, warnings, or tips for executing this plan]

---

## Quick Reference: XML Task Format

```xml
<task>
  <name>Display name for the task</name>
  <type>[auto|checkpoint:decision|checkpoint:verification]</type>
  <files>
    <create>path/to/new/file.js</create>
    <edit>path/to/existing/file.js</edit>
    <delete>path/to/file/to/remove.js</delete>
  </files>
  <depends_on>Task N</depends_on>
  <action>What to do (detailed instructions)</action>
  <verify>How to verify it's done</verify>
  <done>What "done" looks like</done>
</task>
```
