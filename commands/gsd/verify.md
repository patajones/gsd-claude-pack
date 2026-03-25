---
name: gsd:verify
description: User acceptance testing and verification of phase deliverables
argument-hint: "[phase-number] [--auto] [--interactive]"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, Task, WebFetch, WebSearch]
---

<objective>
Conduct user acceptance testing on phase deliverables. Walk through each deliverable with the user, identify failures, spawn debug agents for issues, create fix plans if needed, and document UAT results.
</objective>

<process>

## Step 1: Validate and Load Context
- Confirm phase number provided
- Check that `.project/` exists
- Verify execution is complete:
  - All NN-PLAN-NNN.md files have corresponding NN-SUMMARY-NNN.md
  - NN-VERIFICATION.md exists and shows all tasks passed
- Load all phase context:
  - REQUIREMENTS.md for phase requirements
  - NN-CONTEXT.md for implementation decisions
  - NN-SUMMARY-NNN.md for what was built
  - PROJECT.md for product context

If execution not complete: error and ask user to run `gsd:execute NN` first

Check flags:
- `--auto`: Run automated tests only, skip interactive testing
- `--interactive`: Focus on manual testing, skip automated

Default: Both automated and interactive

## Step 2: Extract Testable Deliverables
From phase requirements and summaries, identify what's testable:

Deliverables categories:
- **APIs/Endpoints**: Can call with test requests
- **UI Components**: Can interact and verify behavior
- **Database Changes**: Can verify schema, data, constraints
- **Integrations**: Can test with external systems
- **Business Logic**: Can exercise different code paths
- **Performance**: Can measure response times, throughput
- **Documentation**: Can verify completeness and accuracy

For each deliverable, create a test specification:
```
Deliverable: [Name]
Requirement: [REQ-XXX]
Test Type: [API/UI/Data/Integration/Logic/Performance/Docs]
Test Cases:
  1. Happy path: [what to test]
  2. Error case: [what to test]
  3. Edge case: [what to test]
Acceptance: [what needs to pass]
```

## Step 3: Automated Testing Phase

If not `--interactive` only:

For each deliverable with automated tests:
1. Run test suite: `npm test` / `pytest` / equivalent
2. Capture results:
   - Tests passed: [count]
   - Tests failed: [count]
   - Coverage: [%]
3. Verify coverage targets met (from NN-CONTEXT.md if set)

Create automated test results:
```
Automated Testing Results:

API Tests:
  ✅ POST /users - happy path: PASS
  ✅ POST /users - validation: PASS
  ✅ GET /users/:id - not found: PASS
  [Additional tests]
  Total: [X] passed, [Y] failed

UI Component Tests:
  ✅ Login component - renders: PASS
  ✅ Login component - form validation: PASS
  [Additional tests]
  Total: [X] passed, [Y] failed

Overall: [X]/[total] tests passed, [Y] failures
Coverage: [%]
Status: ✅ Pass / ⚠️ Some failures / ❌ Critical failures
```

If failures: Document and escalate to Step 6 (Debug)

## Step 4: Interactive Testing Phase

If not `--auto` only:

Walk user through each deliverable one at a time:

### Step 4A: Present Deliverable
```
Deliverable [N]/[Total]: [Name]
Requirement: [REQ-XXX]
What was built: [from NN-SUMMARY]

Implementation:
[Key implementation details from summary]

Ready to test? [y/n]
```

### Step 4B: Guide User Through Tests
For each test case in the deliverable:

```
Test: [Test Name]
Steps:
1. [First step to perform]
2. [Second step]
3. [Third step, etc]

Expected Result: [What should happen]

Did it work as expected? [y/n]
Observation: [User response]
```

### Step 4C: Capture Results
For each deliverable:
- Record all test results (pass/fail)
- Capture any observations
- Note any deviations from expected behavior
- Ask follow-up questions on failures

### Step 4D: Issue Tracking
If deliverable fails acceptance:
1. Ask user: "Is this a blocker? Or acceptable?"
2. If blocker: Create issue for fix plan
3. If acceptable: Document as known limitation
4. Get user sign-off either way

## Step 5: Create UAT Document

Generate `.project/phases/NN-slug/NN-UAT.md`:

```markdown
# Phase [NN]: User Acceptance Testing

## Overview
- Phase: [NN]: [Phase Name]
- UAT Date: [date]
- Tested by: [user name]
- Testing approach: [automated/interactive/both]

## Test Summary
- Deliverables tested: [count]
- Tests passed: [count]
- Tests failed: [count]
- Issues identified: [count]
- Blockers: [count]
- Acceptable limitations: [count]

## Automated Test Results
[If ran automated tests]

Total coverage: [%]
Tests passed: [count]/[total]
Failures:
- [Test name]: [failure description]
- [Additional failures]

Status: ✅ Pass / ⚠️ Some failures / ❌ Critical failures

## Interactive Test Results

### Deliverable 1: [Name] (REQ-XXX)
**Implementation**: [What was built]

**Tests Performed**:
1. [Test name]: ✅ Pass / ⚠️ Issue / ❌ Fail
   - Expected: [what should happen]
   - Observed: [what actually happened]
   - User notes: [any observations]

2. [Test name]: ✅ Pass / ⚠️ Issue / ❌ Fail
   - [Same structure]

**Status**: ✅ Accepted / ⚠️ Accepted with limitations / ❌ Rejected

**Limitations** (if any):
- [Limitation 1]: [user approved this]
- [Limitation 2]: [mitigation plan]

### Deliverable [N]: [Name] (REQ-XXX)
[Same structure for each deliverable]

## Issues Identified

### Issue 1: [Name] - Blocker
- Deliverable: [which one failed]
- Severity: Blocker
- Description: [what's wrong]
- Requirements impact: [which REQ]
- User sign-off: Needs fix before ship

**Fix Plan**: [If created, reference NN-PLAN-FIX-001.md]

### Issue [N]: [Name] - Non-Blocker
[Same structure, severity: Non-Blocker]

## Requirements Verification
For each requirement in phase:

| Requirement | Deliverable | Status | Test Results | User Sign-off |
|-------------|-------------|--------|--------------|---------------|
| REQ-001 | [Component] | ✅ Complete | All tests passed | ✅ Approved |
| REQ-002 | [Component] | ⚠️ Complete | [detail] | ✅ Approved with note |
| REQ-NNN | [Component] | ❌ Incomplete | [detail] | ❌ Needs fix |

## Performance Verification
[If performance targets set in NN-CONTEXT.md]

- Target: [target]
- Actual: [measured]
- Status: ✅ Meets target / ⚠️ Close / ❌ Misses target

[Additional performance metrics]

## User Sign-Off

### User Acceptance
- Tested by: [name]
- Date: [date]
- Approval: ✅ Approved / ⚠️ Approved with limitations / ❌ Rejected

**User Comments**:
[Any user feedback or notes]

### Issues Requiring Fixes
- Blocking issues: [count]
- Non-blocking issues: [count]
- Fix plans created: [count]

**Decisions**:
- [ ] Proceed to shipping as-is
- [ ] Fix blocking issues and retest
- [ ] Create follow-up phase for non-blocking issues
- [ ] Accept limitations and document them

### Sign-Off
- User: [name]
- Date: [date]
- Next phase: [next phase if proceeding]

---
UAT completed: [date]
```

## Step 6: Handle Failures and Issues

If test failures identified:

### 6A: Understand the Failure
Display failure details to user:
```
Test Failed: [Test Name]
Deliverable: [Name]
Expected: [what should happen]
Actual: [what happened]

Severity: ✅ Low / ⚠️ Medium / ❌ Blocker

Is this a blocker for shipping? [y/n]
```

### 6B: Root Cause Analysis
If blocker, spawn debug agent:

```
Debug Agent for [Issue Name]

Issue: [Deliverable failed test - description]
Expected behavior: [from test spec]
Actual behavior: [what user observed]
Affected requirement: [REQ-XXX]
Phase: [NN]

Your mission:
1. Analyze the failure
2. Identify likely root cause in the implementation
3. Suggest fix approach
4. Assess complexity and risk of fix

Review the phase artifacts:
- Phase summary: [NN-SUMMARY-NNN.md path]
- Implementation decisions: [NN-CONTEXT.md path]
- Original plan: [NN-PLAN-NNN.md path]
- Code/implementation: [file paths from summary]

Output:
- Root cause analysis
- Likely code location
- Suggested fix (simple description)
- Complexity: Simple / Medium / Complex
- Risk: Low / Medium / High
- Time estimate: [hours]
- Recommendation: Hotfix now vs. Create fix plan vs. Document as limitation
```

Collect findings into `.project/phases/NN-slug/NN-DEBUG-[issue].md`

### 6C: Decision on Fix Approach
Display debug findings to user:
```
Issue Analysis: [Issue Name]
Root Cause: [from debug agent]
Fix Complexity: [simple/medium/complex]
Fix Time: [hours]

Options:
1. Create fix plan and execute (adds [hours] to timeline)
2. Document as known limitation (for v2)
3. Attempt hotfix (risky if complex)

Recommendation: [From debug agent]

Your decision: [1/2/3]
```

### 6D: Create Fix Plan (if option 1)
If user chooses to fix:

Create `.project/phases/NN-slug/NN-PLAN-FIX-NNN.md`:
[Same structure as regular plans, but scope is limited to fix]

Execute fix plan using `gsd:execute NN` with `--task-filter=FIX` flag

Re-run verification on affected deliverable

### 6E: Document Limitation (if option 2)
If user accepts limitation:
- Add to NN-UAT.md under "Limitations"
- Create follow-up requirement in next phase
- Get user sign-off on limitation

## Step 7: Final Verification Summary
After all deliverables tested:

Create `.project/phases/NN-slug/NN-UAT-SUMMARY.md`:

```markdown
# Phase [NN]: UAT Summary

## Results
- Deliverables: [count]
- Pass: [count]
- Issues: [count] blockers, [count] non-blockers
- User approval: ✅ Approved / ⚠️ Conditional / ❌ Rejected

## Decision
- [ ] Ready to ship
- [ ] Fix blockers and retest
- [ ] Accept limitations
- [ ] Defer to next phase

## Action Items
[If any fixes needed, list them]

## User Sign-Off
- Approved by: [name]
- Date: [date]
- Conditions: [if conditional]

---
Summary date: [date]
```

## Step 8: Update ROADMAP and STATE
Update `.project/ROADMAP.md`:
- Mark phase as "UAT Complete" or "UAT In Progress"
- Update status notes with issue count and resolution

Update `.project/STATE.md`:
```
## Current Phase
- Phase [NN] UAT: Complete/In Progress
- Issues found: [count]
- User approval: [status]
- Next action: [next step]

## Phase [NN] Results
- Deliverables: [count]
- Quality: [summary]
- User satisfaction: [summary]
```

## Step 9: Display Summary
```
✅ UAT Complete: Phase [NN]

Test Summary:
- Deliverables tested: [count]
- Tests passed: [count]
- Issues found: [count]
  - Blockers: [count]
  - Non-blockers: [count]

User Approval: [Approved/Conditional/Needs fixes]

Results:
- [Deliverable 1]: ✅ Pass
- [Deliverable 2]: ⚠️ Pass with limitation
- [Deliverable 3]: ❌ Needs fix

Artifacts:
- UAT Results: .project/phases/[NN-slug]/NN-UAT.md
- Debug reports: .project/phases/[NN-slug]/NN-DEBUG-*.md
- Fix plans: [if created]

Next: Run `gsd:ship [NN]` to create PR [if approved]
       or `gsd:execute [NN]` with fix plans [if blockers]
```

</process>

<error-handling>
- **User unsure about test result**: Rerun test or provide more context until clear
- **Deliverable doesn't match requirement**: Flag as spec mismatch, ask if it's acceptable
- **Unexpected behavior found**: Spawn debug agent, user decides on fix
- **User wants to defer issue**: Document as limitation and follow-up requirement
- **Performance doesn't meet targets**: Ask if targets were realistic or if issue needs fixing
</error-handling>

<edge-cases>
- **No automated tests exist**: Skip automated phase, focus on interactive
- **User unavailable for interactive testing**: Can defer and run `gsd:verify NN` again later
- **Issue found in early phase blocks later phases**: Note dependency, may need to adjust roadmap
- **User accepts limitation now but might want it later**: Create v2 requirement automatically
- **Test infrastructure broken**: Use manual testing for now, fix infrastructure as separate task
</edge-cases>

<tips>
- UAT is about user satisfaction, not just technical correctness
- Walk user through one deliverable at a time for clarity
- Document limitations clearly - they become requirements for next phase
- If blocker found, don't delay - fix immediately to keep momentum
- Use debug agents to reduce decision time on complex issues
</tips>
