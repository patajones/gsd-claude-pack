---
name: gsd:ship
description: Create and push PR for verified phase work
argument-hint: "[phase-number] [--draft] [--no-push]"
allowed-tools: [Read, Write, Edit, Bash, Grep, Glob, Task, WebFetch, WebSearch]
---

<objective>
Create a pull request from completed and verified phase work. Gather all phase artifacts (summaries, verification, UAT), generate comprehensive PR title and body, create/push branch, and submit PR via GitHub CLI.
</objective>

<process>

## Step 1: Validate Phase Completion
- Confirm phase number provided
- Verify phase is fully executed and UAT approved:
  - Check that NN-VERIFICATION.md exists (from execute)
  - Check that NN-UAT.md or NN-UAT-SUMMARY.md exists (from verify)
  - Verify user approval in UAT document
- Load all phase artifacts:
  - ROADMAP.md (for phase context)
  - NN-CONTEXT.md (decisions)
  - NN-SUMMARY-NNN.md files (what was built)
  - NN-VERIFICATION.md (execution results)
  - NN-UAT.md (user acceptance)
  - PROJECT.md (project context)

If any artifact missing or phase not approved: error and ask user to complete prerequisites

Check flags:
- `--draft`: Create draft PR (not ready for merge)
- `--no-push`: Create PR locally without pushing (for review before push)

## Step 2: Verify Git State
Check current git state:
- Current branch: should be a feature branch for the phase
- Uncommitted changes: should be none (all committed during execute)
- Remote tracking: check if branch exists on remote

If issues:
- Uncommitted changes: ask user to commit or stash
- Wrong branch: ask user to switch to feature branch
- No remote: ask user to set up remote tracking

## Step 3: Determine Branch Name
If not on feature branch, create one:

Generate branch name from phase:
- Format: `phase/NN-slug` (e.g., `phase/01-core-api`)
- Or if user has a different naming scheme: use their convention from config.json

Check if branch exists:
- If yes: use existing branch
- If no: create new branch from main/master with: `git checkout -b phase/NN-slug`

Display:
```
Branch: [branch name]
Commits: [count] new commits in this branch
Status: Ready to push ✅
```

## Step 4: Gather PR Content
Collect all information needed for PR:

### From Phase Artifacts:
- **Phase name**: [from ROADMAP]
- **Requirements**: [REQ list from config]
- **Summary of work**: [from all NN-SUMMARY-NNN.md files]
- **Key decisions**: [from NN-CONTEXT.md]
- **Test results**: [from NN-VERIFICATION.md]
- **User approval**: [from NN-UAT.md]
- **Metrics**: [effort, timeline, velocity]

### From Git:
- **Commits**: Count and list commit messages
- **Files changed**: Paths and line counts
- **Diff summary**: Additions/deletions

## Step 5: Generate PR Title
Create concise, descriptive PR title (under 70 chars):

Format: `[Phase NN]: Phase name and key outcome`

Examples:
- `[Phase 01]: Core API - Authentication & User Model`
- `[Phase 02]: UI Framework - Login Flow & Component Library`
- `[Phase 03]: Database - User Data Schema & Migrations`

Ensure title:
- References phase number
- Names phase clearly
- Conveys main accomplishment

## Step 6: Generate PR Body
Create comprehensive PR description:

```markdown
## Overview
[1-2 sentences describing what this phase accomplishes and why it matters]

## Phase Details
- **Phase**: [NN]: [Phase Name]
- **Duration**: [start date] to [end date] ([X days])
- **Team**: [contributors]
- **Effort**: [X hours total, Y hours per person if multi-person]

## Requirements
This PR implements the following requirements:
- REQ-001: [Requirement description]
- REQ-002: [Requirement description]
- [All requirements from the phase]

All requirements for v1 are addressed. [Any v2 deferred items noted].

## Key Implementation Decisions
[From NN-CONTEXT.md, bulleted list of major decisions made]

Example:
- Use PostgreSQL for data storage with row-level security
- Implement authentication via JWT tokens with 24-hour expiry
- Frontend state management via React Context (not Redux)

## Changes Summary
This PR includes [X] commits across [Y] files:

### Files Changed
- `src/api/auth.ts`: Added login/signup endpoints
- `src/models/user.ts`: User schema and validation
- `tests/auth.test.ts`: Full test coverage for auth flows
- [Additional files with brief descriptions]

**Stats**: [+XXX lines, -YYY lines, ZZ files changed]

## Testing & Verification

### Execution Results
- Tasks executed: [count]
- Tasks passed: [count]
- Test coverage: [%]
- All verification steps: ✅ Passed

[Reference to NN-VERIFICATION.md for detailed results]

### User Acceptance Testing
- UAT Status: ✅ Approved
- User: [tested by]
- Deliverables tested: [count]
- Issues found: [count] (all resolved)

[Reference to NN-UAT.md for detailed results]

## Performance Impact
[If applicable from NN-CONTEXT.md targets]
- API response time: [X ms] (target: [Y ms]) ✅
- Database query time: [X ms] (target: [Y ms]) ✅
- [Additional metrics]

## Deployment Considerations

### Database Changes
[If applicable]
- New tables: [list]
- Schema migrations: [count]
- Rollback plan: [brief description]

### Configuration Changes
[If applicable]
- New environment variables: [list]
- Default values: [describe]
- Required for deployment: [yes/no]

### Breaking Changes
[If any]
- [Breaking change 1]: [mitigation]
- [Breaking change 2]: [mitigation]

[If no breaking changes: "No breaking changes."]

### Deployment Steps
[If applicable]
1. Merge this PR
2. [Any additional deployment steps]
3. [Rollback steps if needed]

## Risk Assessment
[From NN-VERIFICATION.md]

**Known Issues**: [None / list any known limitations]

**Dependencies**: [Any dependencies on other PRs or phases]

## Follow-Up Work
- **Next Phase**: Phase [NN+1]: [Phase name]
- **Deferred Items**: [Any v2 items from requirements]
- **Technical Debt**: [Any identified debt to address]

## Checklist
- [x] Code follows team standards (linting, formatting)
- [x] All tests passing
- [x] Test coverage maintained/improved
- [x] Documentation updated
- [x] No regressions identified
- [x] User acceptance testing passed
- [x] Ready to merge ✅

## Related
- Project: [Project name from PROJECT.md]
- Roadmap: [Link to roadmap document]
- Closes: [Any related issues if tracking system used]

---

*Generated from GSD Claude Pack phase completion for Phase [NN]*
```

## Step 7: Push Branch (unless --no-push)
If not `--no-push`:

Push the branch to remote:
```bash
git push -u origin phase/NN-slug
```

Display:
```
✅ Branch pushed: phase/NN-slug
Remote URL: [github repo URL]/tree/phase/NN-slug
```

If push fails (network, permissions, etc):
- Ask user to verify git credentials
- Offer `--no-push` mode to create PR manually
- Or ask user to push manually and provide PR link

## Step 8: Create Pull Request

Use `gh` CLI to create PR:

```bash
gh pr create \
  --title "[Phase NN]: [Phase name]" \
  --body "[PR body from Step 6]" \
  --draft \
  --head phase/NN-slug \
  --base main
```

Adjust flags:
- If `--draft` flag: add `--draft` to gh command
- If not draft: omit `--draft`
- Adjust base branch if using different main branch (main vs master vs develop)

Display:
```
✅ Pull Request Created

PR: #[number] - [Phase NN]: [Phase name]
URL: [PR URL]
Status: Draft / Ready for Review

Next:
- Share PR with team
- Address review comments
- Merge when approved
```

## Step 9: Handle Creation Issues

If `gh` command fails:

### Scenario: Not authenticated
```
Error: gh command not authenticated

Solution:
1. Run: gh auth login
2. Follow authentication steps
3. Retry: gsd:ship [NN]
```

### Scenario: Base branch doesn't exist or wrong name
```
Error: Base branch [main] not found

Solution:
1. Check actual main branch name: git branch -a
2. Update config.json with correct branch name
3. Retry: gsd:ship [NN]
```

### Scenario: Merge conflicts expected
```
Warning: Phase branch has conflicts with base branch

Solution:
1. Resolve conflicts locally: git merge main
2. Fix conflicts in affected files
3. Commit merge: git commit -m "Merge main into phase/NN-slug"
4. Retry: gsd:ship [NN]
```

### Scenario: Remote doesn't exist
```
Error: Remote 'origin' not found

Solution:
1. Add remote: git remote add origin [repo URL]
2. Verify: git remote -v
3. Retry: gsd:ship [NN]
```

## Step 10: Document PR Submission
Create `.project/phases/NN-slug/NN-SHIP.md`:

```markdown
# Phase [NN]: PR Submission

## Pull Request Details
- **PR Number**: #[number]
- **PR Title**: [Phase NN]: [Phase name]
- **URL**: [PR GitHub URL]
- **Branch**: phase/NN-slug
- **Base**: main
- **Status**: Draft / Open / Ready for Review
- **Created**: [date/time]
- **Created by**: [user]

## PR Content Summary
- **Commits**: [count]
- **Files changed**: [count]
- **Lines added**: [+X]
- **Lines removed**: [-Y]

## Artifacts Included
- Phase summary: [NN-SUMMARY-NNN.md files]
- Verification: [NN-VERIFICATION.md]
- UAT results: [NN-UAT.md]
- Test results: [logs or references]

## Review Checklist
- [ ] Code review assigned
- [ ] Automated checks passing
- [ ] All comments addressed
- [ ] Approved by code reviewers
- [ ] UAT approved by product
- [ ] Ready to merge

## Merge Plan
- [ ] Merge when approved
- [ ] Deployment plan ready
- [ ] Rollback plan documented

## Post-Merge
- [ ] Deploy to staging
- [ ] Verify in staging
- [ ] Deploy to production
- [ ] Monitor for issues

---
Submitted: [date]
Submitted by: [user]
Expected merge: [date estimate]
```

## Step 11: Update ROADMAP and STATE
Update `.project/ROADMAP.md`:
- Mark phase as "In Review" or "PR Submitted"
- Add PR link and number
- Update phase status

Update `.project/STATE.md`:
```
## Current Position
- Phase [NN]: PR Submitted
- PR: #[number] - [title]
- Status: Awaiting review
- Next action: Code review

## Recent Activity
- Phase [NN] execution: Complete
- Phase [NN] UAT: Approved
- Phase [NN] PR: Submitted ([date])

## PR Details
- PR URL: [link]
- Commits: [count]
- Changes: [summary]
```

## Step 12: Success Summary
Display final summary:

```
✅ Phase [NN] Shipped

PR Details:
- Number: #[PR number]
- Title: [Phase NN]: [Phase name]
- URL: [PR URL]
- Status: [Draft/Open/Ready]

Branch: phase/NN-slug
Commits: [count] new commits
Changes: [X files, +YYY/-ZZZ lines]

Artifacts:
- PR body: [contains full summary]
- Phase summary: .project/phases/[NN-slug]/NN-SUMMARY-*.md
- Verification: .project/phases/[NN-slug]/NN-VERIFICATION.md
- UAT: .project/phases/[NN-slug]/NN-UAT.md
- Ship log: .project/phases/[NN-slug]/NN-SHIP.md

Next Steps:
1. Share PR with team: [PR URL]
2. Address code review comments
3. Monitor automated checks
4. Merge when approved
5. Deploy to production
6. Start Phase [NN+1]

Team Access:
- Reviewers: [suggest team members]
- QA: [if needed]
- Product: [if needed]
```

## Step 13: Offer Cleanup
Ask user:
```
Would you like to:
1. Start next phase: gsd:discuss [NN+1]
2. Review PR: [open PR URL in browser]
3. View phase summary: Display artifacts
4. Clean up (delete feature branch after merge): [remind later]
```

</process>

<error-handling>
- **Phase not approved for UAT**: Stop and ask user to complete verify first
- **Git authentication fails**: Prompt for `gh auth login`
- **Branch conflicts with main**: Guide user through merge conflict resolution
- **PR creation API fails**: Offer manual PR creation via web UI with pre-filled content
- **Invalid base branch**: Check available branches and correct in config
</error-handling>

<edge-cases>
- **Multiple phases being shipped together**: Handle one at a time, or create meta-PR combining all
- **PR should go to different base branch**: Allow override in flags
- **Need to make post-UAT changes**: Create hotfix plan and re-execute before shipping
- **User wants to draft PR for early review**: Use `--draft` flag
- **User pushes own commits after execute**: Ensure they're on the correct branch before shipping
</edge-cases>

<tips>
- PR body is comprehensive - it tells the full story of the phase for reviewers and future developers
- Ship early and often - don't wait for perfection, iterate based on feedback
- Test merge locally before pushing if concerned about conflicts
- Use draft PRs for early team feedback before final review
- After merge, remember to celebrate team accomplishment!
</tips>
