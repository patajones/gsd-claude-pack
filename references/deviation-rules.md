# DEVIATION-RULES.md - How to Handle Deviations from Plan

During execution, you will inevitably discover things the plan didn't account for: bugs, missing features, better approaches, architectural issues. This guide explains when to fix them immediately vs. when to ask the team.

## The Four Rules

### Rule 1: Auto-fix bugs discovered during execution

**When:** You find a bug while executing the plan.

**What to do:** Fix it immediately. Don't wait for approval.

**Document:** In SUMMARY.md under "Deviations from Plan" → "Auto-fix: [Bug name]"

**Examples:**

**Example 1: Off-by-one error in pagination**
- **What you found:** Pagination returning wrong number of items (limit=10 returns 11)
- **Why it happened:** Query used < instead of <=
- **What you did:** Fixed the query
- **Impact:** Pagination now works correctly; timeline unchanged
- **Decision:** Auto-fix approved under Rule 1 (bug)

**Example 2: Missing error handling**
- **What you found:** API endpoint doesn't validate email format before saving
- **Why it happened:** Plan missed the validation requirement
- **What you did:** Added email validation using email-validator library
- **Impact:** None; was supposed to be there anyway
- **Decision:** Auto-fix approved under Rule 1 (bug)

**Example 3: Race condition in async code**
- **What you found:** Two concurrent requests can create duplicate records
- **Why it happened:** Missing database uniqueness constraint
- **What you did:** Added UNIQUE constraint to email column
- **Impact:** None; improves data integrity
- **Decision:** Auto-fix approved under Rule 1 (bug)

**How to log it:**
```markdown
### Auto-fix: Email validation was missing from signup endpoint
- **Why:** Plan didn't specify email format validation, but acceptance criteria requires valid email
- **What we did:** Added email-validator library to validate format before saving
- **Impact:** Signup endpoint now properly validates email format; timeline unchanged
- **Decision:** Auto-fix approved under Rule 1 (fix bugs discovered during execution)
```

---

### Rule 2: Auto-add missing critical functionality

**When:** You discover the plan is missing a feature that blocks core functionality.

**What to do:** Add it immediately. Don't wait for approval.

**Document:** In SUMMARY.md under "Deviations from Plan" → "Addition: [Feature name]"

**Criteria for "critical":**
- Feature blocks other work from being usable
- Feature is explicitly required by acceptance criteria
- Feature is a security/safety issue
- Feature enables testing of other components

**Examples:**

**Example 1: Missing error response format**
- **What you found:** API endpoint returns raw error strings; client can't parse errors
- **Why it happened:** Plan only specified success response format
- **What you did:** Added consistent error response format (JSON with status, message, code)
- **Impact:** Client can now handle errors properly; +30 min of work
- **Decision:** Auto-add approved (blocks client development)

**Example 2: Missing database cleanup**
- **What you found:** Old test records accumulate in database during testing
- **Why it happened:** Plan didn't specify cleanup strategy
- **What you did:** Added database truncation in test teardown
- **Impact:** Tests are now clean and repeatable; no timeline impact
- **Decision:** Auto-add approved (critical for test reliability)

**Example 3: Missing rate limiting**
- **What you found:** API endpoint has no protection against brute force attacks
- **Why it happened:** Plan didn't mention rate limiting (non-functional requirement)
- **What you did:** Added rate limiting middleware (100 req/min per IP)
- **Impact:** API is now protected; +1 hour of work
- **Decision:** Auto-add approved (security critical)

**Example 4: Missing input validation**
- **What you found:** Accepting user input without type checking crashes the server
- **Why it happened:** Plan assumed input validation but didn't specify how
- **What you did:** Added input validation for all API endpoints
- **Impact:** API is now robust; +2 hours of work
- **Decision:** Auto-add approved (blocks acceptance criteria)

**How to log it:**
```markdown
### Addition: API error response format was missing
- **Why:** Plan specified success response but not error responses; client needs standard format
- **What we added:** Consistent error response format for all endpoints
  ```json
  {
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Invalid email format",
      "details": [...]
    }
  }
  ```
- **Impact:** Client can now properly handle API errors; +45 min of work
- **Decision:** Auto-add approved under Rule 2 (critical for client integration)
```

---

### Rule 3: Auto-fix blocking issues

**When:** You discover an issue that prevents the plan from completing.

**What to do:** Fix it immediately. Don't let the plan get stuck.

**Document:** In SUMMARY.md under "Deviations from Plan" → "Auto-fix: [Blocker name]"

**Examples of blockers:**

**Example 1: Environment setup issue**
- **What you found:** Can't run the tests because required package isn't installed
- **Why:** Missing dependency in package.json
- **What you did:** Added dependency and ran npm install
- **Impact:** Tests now run; timeline unchanged
- **Decision:** Auto-fix approved (unblocks execution)

**Example 2: Database migration syntax error**
- **What you found:** Migration file has SQL syntax error; can't deploy
- **Why:** Typo in CREATE TABLE statement
- **What you did:** Fixed the syntax error
- **Impact:** Migration now works; no timeline impact
- **Decision:** Auto-fix approved (unblocks database setup)

**Example 3: API response format changed mid-execution**
- **What you found:** Third-party API changed response format; tests are failing
- **Why:** External service updated without warning
- **What you did:** Updated parser to handle new format
- **Impact:** Tests pass again; +30 min of work
- **Decision:** Auto-fix approved (unblocks verification)

**How to log it:**
```markdown
### Auto-fix: Migration file had SQL syntax error
- **Why:** Typo in CREATE TABLE statement (BIGINT vs BIG INT)
- **What we did:** Fixed syntax: `BIGINT NOT NULL` in user_id column
- **Impact:** Migration now runs successfully; timeline unchanged
- **Decision:** Auto-fix approved under Rule 3 (blocking issue unblocked execution)
```

---

### Rule 4: Ask about architectural changes

**When:** You discover the plan's architecture needs significant changes.

**What to do:** Pause execution and bring to team for discussion.

**Document:** In STATE.md and bring to team in Slack/meeting.

**Criteria for "architectural":**
- Changes how components interact fundamentally
- Affects multiple future plans
- Requires different tech stack than planned
- Changes security/scalability model
- Would be expensive to undo later

**Examples where you should ask:**

**Example 1: Need to add caching layer**
- **What you found:** Database queries are too slow; need Redis cache
- **Why it matters:** This is a major architectural decision affecting all future queries
- **What you do:** Pause execution, create checkpoint:decision task, discuss with team
- **Options:**
  - Add Redis caching (fast but adds infrastructure)
  - Optimize database queries (slower to implement but simpler)
  - Both (best but most work)
- **Who decides:** Tech lead or whole team

**Example 2: Need to change authentication approach**
- **What you found:** Using custom JWT isn't secure enough; need OAuth2
- **Why it matters:** This affects how users log in and how other services integrate
- **What you do:** Pause, discuss with team
- **Options:**
  - Add OAuth2 provider
  - Use third-party OAuth provider (Auth0, Google, etc.)
  - Stick with JWT but improve security
- **Who decides:** Tech lead + security person

**Example 3: Need database migration strategy**
- **What you found:** Plan assumes we can change schema; need zero-downtime migrations
- **Why it matters:** This affects deployment strategy and rollback capability
- **What you do:** Pause, discuss with team
- **Options:**
  - Shadow reads (write to new schema in parallel)
  - Feature flags (switch between schemas safely)
  - Accept downtime (simpler but risky)
- **Who decides:** Tech lead + devops

**Example 4: Need to change API design**
- **What you found:** Planned API design doesn't support required use cases
- **Why it matters:** This affects all client code using the API
- **What you do:** Pause, discuss with team
- **How to proceed:** Use a checkpoint:decision task to present options

**How to handle it:**

1. **Stop executing** - Don't proceed with current plan
2. **Document** - Write down what you found and why it matters
3. **Post in Slack** - Alert team in #shipflow channel
4. **Create decision task** - Add checkpoint:decision task with options
5. **Discuss** - Get team feedback in comments or sync call
6. **Document decision** - Update STATE.md with decision and rationale
7. **Resume** - Proceed with execution once decision is made

**How to log it:**
```markdown
### Architectural Decision: Redis caching layer needed
- **Why:** Database queries exceeded 500ms; unacceptable for user-facing endpoints
- **What we discovered:** Current query optimization hits limits; need caching
- **Options considered:**
  1. Add Redis caching (100ms improvement, +infrastructure)
  2. Optimize queries further (might reach 200ms, no new infrastructure)
  3. Both (best performance, most work)
- **Decision:** Add Redis + optimize queries (decision in STATE.md dated 2024-01-20)
- **Impact:** Adds Redis setup to early phases; affects scalability plan
- **Owner:** Tech lead approved
```

---

## Deviation Log Template

When you complete a plan, document all deviations in SUMMARY.md like this:

```markdown
## Deviations from Plan

### Auto-fix: [Brief title]
- **Why:** [What problem or bug we discovered]
- **What we did:** [How we fixed it, without going into all the code]
- **Impact:** [Did this change timeline? Scope? Architecture?]
- **Decision:** Auto-fix approved under Rule [1|2|3]

### Addition: [Brief title]
- **Why:** [What was missing from the plan]
- **What we added:** [What we added, briefly]
- **Impact:** [Time cost, benefit, scope]
- **Decision:** Auto-add approved under Rule 2 (critical functionality)

### Architectural Decision: [Brief title]
- **Why:** [What forced this decision]
- **What changed:** [The decision that was made]
- **Impact:** [Does this affect other plans? Timeline?]
- **Owner Decision:** [Who decided this; link to decision in STATE.md]
```

---

## When NOT to Deviate

Don't auto-fix or auto-add if:

| Scenario | Why not | What to do instead |
|----------|---------|-------------------|
| Nice-to-have improvement (not critical) | Scope creep | Document as idea for future plan |
| Different approach to same outcome | Would delay completion | Stick with plan; do it better next iteration |
| Refactoring or cleanup | Not critical to function | Document as technical debt for next phase |
| Edge case that's unlikely | Not critical to MVP | Log as known limitation; fix in v2 |
| "While we're here" additions | Scope creep risk | Resist the urge; stay focused on plan |

---

## Decision Matrix

Use this to decide whether to auto-fix, auto-add, or ask:

```
Is it a bug?
├─ Yes, blocks functionality → Rule 1: Auto-fix
├─ Yes, but doesn't block → Document; decide with team
└─ No, go to next question

Is it missing critical functionality?
├─ Yes, acceptance criteria requires it → Rule 2: Auto-add
├─ Yes, blocks other work → Rule 2: Auto-add
├─ Yes, but nice-to-have → Document; defer to next plan
└─ No, go to next question

Is it a blocker?
├─ Yes, prevents plan completion → Rule 3: Auto-fix
├─ No, go to next question
└─ (If yes, fix immediately)

Is it an architectural change?
├─ Yes, affects multiple plans → Rule 4: Ask team
├─ No, proceed normally
└─ (If architectural, pause and discuss)

Fallback: If unsure, ask the team
```

---

## Examples of Good Deviation Handling

### Good: Auto-fix bug (Rule 1)

**Plan:** Implement user signup endpoint
**Execution:** Build endpoint, tests pass... but notice email validation is missing
**Decision:** Auto-fix: Add email validation (Rule 1: bug)
**Document:** In SUMMARY.md
**Result:** Plan completes with higher quality; no approval needed

### Good: Auto-add critical feature (Rule 2)

**Plan:** Implement authentication
**Execution:** Build login, but realize CSRF protection is missing
**Decision:** Auto-add CSRF tokens (Rule 2: security critical)
**Document:** In SUMMARY.md
**Result:** Secure by default; no delays

### Good: Ask about architecture (Rule 4)

**Plan:** Implement search feature
**Execution:** Build search endpoint, but database queries are too slow (>1s)
**Decision:** Pause; need to decide: add Elasticsearch or optimize database?
**Action:** Create decision checkpoint, discuss with team
**Document:** Decision in STATE.md, impact in SUMMARY.md
**Result:** Team makes informed decision; architectural consistency maintained

### Good: Defer nice-to-have (Not a rule)

**Plan:** Implement comments feature
**Execution:** Build comment creation, notice we could add rich text editing
**Decision:** Skip rich text; defer to v2
**Document:** In notes or future ideas
**Result:** Stay focused on MVP; build v2 with more features later

---

## Template for Deviation Task

When you need to create a task to handle a deviation:

```xml
<task>
  <name>[Auto-fix|Addition|Architectural decision]: [Title]</name>
  <type>checkpoint:decision</type>
  <depends_on>[Previous task that surfaced the issue]</depends_on>
  <action>
    During execution of [task name], we discovered: [What's wrong]

    This requires a [fix|addition|decision] because: [Why it matters]

    [If a fix]
    Current behavior: [What's broken]
    Desired behavior: [What it should be]
    Recommended fix: [How to fix it]

    [If an addition]
    Current plan covers: [What we have]
    Missing: [What's not there]
    Why critical: [Why we need it]
    Suggested implementation: [How to add it]

    [If architectural]
    Problem: [What doesn't work with current approach]
    Options:
    - Option A: [description, pros, cons]
    - Option B: [description, pros, cons]
    - Option C: [description, pros, cons]
  </action>
  <verify>
    - Decision is documented
    - Impact is understood
    - Next steps are clear
  </verify>
  <done>
    Deviation is logged and decided.
    Execution can resume with updated understanding.
  </done>
</task>
```

---

## Quick Reference

| Rule | When | What | Document As |
|------|------|------|-------------|
| 1 | Find bug | Fix immediately | Auto-fix in SUMMARY.md |
| 2 | Missing critical feature | Add immediately | Addition in SUMMARY.md |
| 3 | Blocker found | Fix immediately | Auto-fix in SUMMARY.md |
| 4 | Architecture change needed | Ask team first | Architectural Decision in SUMMARY.md + STATE.md |
| N/A | Nice-to-have | Skip it | Idea for future |
