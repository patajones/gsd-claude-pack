# GIT-CONVENTIONS.md - Git Workflow Conventions

This document describes how to use git with GSD Claude Pack to maintain clean, navigable code history.

## Commit Message Format

All commits follow the Conventional Commits format:

```
type(scope): description

[optional body]

[optional footer]
```

### Format Rules

- **Type:** One of: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`
- **Scope:** Phase and plan identifier (e.g., `phase-1-a`, `phase-2-b`, `auth`)
- **Description:** Lowercase, present tense, imperative mood
- **Body:** Optional; explain why, not what
- **Footer:** Optional; reference issues or breaking changes

### Type Definitions

| Type | When | Example |
|------|------|---------|
| `feat` | New feature or functionality | `feat(phase-1-a): add user registration endpoint` |
| `fix` | Bug fix | `fix(phase-1-a): validate email format before saving` |
| `docs` | Documentation only | `docs: update README with setup instructions` |
| `refactor` | Code restructuring (no behavior change) | `refactor(phase-2-b): extract validation logic to utils` |
| `test` | Test additions or fixes | `test(phase-1-a): add signup endpoint tests` |
| `chore` | Build, dependencies, etc. | `chore: update dependencies to latest versions` |

### Scope Format

Use phase and plan number:
- `phase-1-a` - Phase 1, Plan A
- `phase-2-b` - Phase 2, Plan B
- Or specific feature: `auth`, `database`, `api`, `ui`

### Examples

**Good commit messages:**

```
feat(phase-1-a): add user signup endpoint

Add POST /api/auth/signup endpoint that:
- Validates email format and password strength
- Creates user record in database
- Returns JWT token for immediate login

Implements REQ-001
```

```
fix(phase-1-a): validate email before saving to database

Email validation was happening only on client side.
Added server-side email validation to prevent invalid emails
from being saved to database.

Closes #123
```

```
test(phase-1-a): add signup endpoint integration tests

Add 5 tests covering:
- Successful signup with valid email/password
- Reject invalid email format
- Reject weak password
- Reject duplicate email
- Return JWT token on success
```

```
refactor(phase-1-b): move API validation to separate module

Extract validation logic from route handlers into
reusable validation functions in utils/validators.js
for better testability and code reuse.
```

```
docs: add authentication section to README
```

**Bad commit messages:**

```
❌ updated stuff
❌ fixes (too vague)
❌ WIP (incomplete work)
❌ Changed things (not descriptive)
❌ added code (no scope, no detail)
```

---

## Commit Frequency

**Rule:** Commit after each task completes.

**Why:**
- Clear correlation between commits and tasks
- Easy to revert individual tasks if needed
- Good code review granularity
- Clean git history

**Example:**

In PLAN.md, you have tasks:
1. Create database schema
2. Implement signup endpoint
3. Add email validation
4. Write tests

After completing each task, create a commit:

```bash
# After Task 1
git commit -m "feat(phase-1-a): create user database schema"

# After Task 2
git commit -m "feat(phase-1-a): implement POST /api/auth/signup endpoint"

# After Task 3
git commit -m "fix(phase-1-a): add email validation to signup"

# After Task 4
git commit -m "test(phase-1-a): add signup endpoint tests"
```

---

## Branch Naming

### Format

```
sf/phase-NN-slug
sf/milestone-name-slug
```

### Examples

**Phase branches:**
- `sf/phase-01-auth`
- `sf/phase-02-user-profiles`
- `sf/phase-03-api-completion`

**Feature branches (within phase):**
- `sf/phase-01-signup-endpoint`
- `sf/phase-01-email-validation`

**Bug fix branches:**
- `sf/bugfix-race-condition`
- `sf/bugfix-pagination`

### Branch Rules

- Use lowercase
- Use hyphens instead of underscores
- Include phase number for clarity
- Include descriptive slug
- Don't use spaces or special characters

### Branch Lifecycle

```
Create branch when:
- Starting a new phase of execution
- Working on a significant feature
- Fixing a critical bug

Delete branch when:
- Plan is completed and merged to main
- Bug fix is shipped
```

---

## Pull Request Workflow

### PR Body Template

```markdown
## Description

[Summary of changes in 1-2 sentences]

## Related Plan

[Link to PLAN.md or mention: Phase X, Plan Y]

## Changes

- [What changed]
- [What changed]

## Verification

- [ ] All tests pass
- [ ] No linting errors
- [ ] Code review approved
- [ ] Acceptance criteria met

## Breaking Changes

[If any: describe what breaks and migration path]

## Notes

[Any additional context for reviewers]
```

### PR Title Format

Use the same format as commit messages:

```
feat(phase-1-a): add user signup endpoint
fix(phase-1-a): email validation bug
docs: update API documentation
```

### Merging

When a plan is complete and verified:

1. **Create pull request** from `sf/phase-X-Y` to `main`
2. **Get approval** from team lead or second engineer
3. **Run final checks**:
   ```bash
   git pull origin main
   git merge origin/main  # ensure no conflicts
   npm test               # final test run
   npm run lint           # final lint run
   ```
4. **Squash and merge** to main (optional)
   - Use "Squash and merge" if plan had many commits
   - Use "Create a merge commit" if plan was significant feature
   - Avoid "Rebase and merge" to preserve merge history
5. **Delete branch** after merging

### Merge Commit Message

If using merge commits:

```
Merge pull request #123 from team/sf/phase-1-a

Add user authentication (Phase 1, Plan A)

- Signup endpoint with email validation
- Login endpoint with JWT token
- Password hashing and verification

Closes #100 #101 #102
```

---

## Git Workflow: Step by Step

### Starting a Plan

```bash
# Create branch for the phase
git checkout main
git pull origin main
git checkout -b sf/phase-01-auth

# Verify branch created
git branch
# * sf/phase-01-auth
#   main
```

### During Execution

```bash
# Make changes for Task 1
# ... edit files ...

# Stage and commit after Task 1
git add .
git commit -m "feat(phase-1-a): create user database schema"

# Make changes for Task 2
# ... edit files ...

# Stage and commit after Task 2
git add .
git commit -m "feat(phase-1-a): implement signup endpoint"

# Continue for each task...
```

### Handling Conflicts

If main has advanced while you're working:

```bash
# Fetch latest main
git fetch origin main

# Rebase your branch on latest main
git rebase origin/main

# If conflicts arise:
# 1. Fix conflicts in your editor
# 2. Stage resolved files: git add .
# 3. Continue rebase: git rebase --continue
# 4. Force push (only on your branch): git push origin -f
```

### Completing a Plan

```bash
# Ensure local branch is up to date
git pull origin main
git rebase origin/main

# Push your commits
git push origin sf/phase-01-auth

# Create pull request (via GitHub UI or CLI)
gh pr create --title "feat(phase-1-a): add authentication" \
  --body "Implements user registration and login"

# After approval and tests pass:
git checkout main
git pull origin main
git merge --no-ff sf/phase-01-auth
git push origin main

# Delete branch locally and remote
git branch -d sf/phase-01-auth
git push origin --delete sf/phase-01-auth
```

---

## Commit Best Practices

### Do

- **Commit frequently** (after each task)
- **Write clear messages** (describe what and why)
- **Keep commits focused** (one logical change per commit)
- **Reference requirements** (`Implements REQ-001`, `Closes #123`)
- **Test before committing** (verify task passes verification)
- **Include context in body** if the change is complex

### Don't

- **Commit unrelated changes together** (should be separate commits)
- **Write vague messages** (`fixed stuff`, `updates`, `changes`)
- **Commit broken code** (code should pass tests)
- **Make huge commits** (hard to review, hard to revert)
- **Commit credentials or secrets** (use .gitignore)
- **Force push to main** (only to your own branch)

### Example Good Commits

```bash
git log --oneline

83f2b1c test(phase-1-a): add password strength validation tests
b4c3a2f fix(phase-1-a): prevent weak passwords from being saved
9d8e7f6 feat(phase-1-a): add password strength validation
8c7f6e5 feat(phase-1-a): implement POST /api/auth/signup endpoint
7b6e5d4 feat(phase-1-a): create users database table
6a5f4e3 docs: add authentication section to README
```

---

## Handling Common Scenarios

### Scenario 1: Discover bug mid-execution

```bash
# You're on feature branch, discover a bug in previous commit
git log --oneline
# 8c7f6e5 feat(phase-1-a): implement POST /api/auth/signup endpoint
# 7b6e5d4 feat(phase-1-a): create users database table

# Option A: Fix in current commit (before pushing)
# Just edit the file and amend the previous commit
git add .
git commit --amend --no-edit

# Option B: Create new fix commit
# Fix the file, then create a new commit
git add .
git commit -m "fix(phase-1-a): validate email format in signup"
# Document deviation in SUMMARY.md
```

### Scenario 2: Need to revert a task

```bash
# You committed Task 2 but it was wrong
git log --oneline
# b4c3a2f fix(phase-1-a): wrong approach
# 83f2b1c test(phase-1-a): tests for wrong approach
# 9d8e7f6 feat(phase-1-a): the problematic feature

# Option A: Revert specific commits (cleaner history)
git revert 9d8e7f6
git revert 83f2b1c
git revert b4c3a2f
# Creates new commits that undo changes

# Option B: Reset to previous state (if not pushed yet)
git reset --hard 9d8e7f6^
# Go back before the problematic commit
```

### Scenario 3: Need to split a commit

```bash
# You committed too much in one commit
# Use interactive rebase to break it up
git rebase -i HEAD~1  # Rebase last commit
# Change 'pick' to 'edit' for the commit to split
# When it stops, reset to split:
git reset HEAD~1      # Unstage everything
git add file1.js      # Stage first part
git commit -m "feat(phase-1-a): part 1"
git add file2.js      # Stage second part
git commit -m "feat(phase-1-a): part 2"
git rebase --continue # Finish rebase
```

### Scenario 4: Working on multiple branches

```bash
# You're on phase 1, but need to fix critical bug from phase 0
git stash                          # Temporarily save work
git checkout -b sf/bugfix-critical # New branch from main
# ... fix bug ...
git commit -m "fix(phase-0): critical bug"
git push origin sf/bugfix-critical # Create PR, get merged

git checkout sf/phase-01-auth      # Back to your work
git stash pop                      # Restore your work
git rebase origin/main             # Update with bug fix
```

---

## Integration with GSD Claude Pack

### Before EXECUTE

1. Create branch: `git checkout -b sf/phase-X-Y`
2. Push branch: `git push origin sf/phase-X-Y`

### During EXECUTE

1. Follow plan tasks
2. After each task: `git commit -m "type(scope): message"`
3. Track progress in STATE.md

### After EXECUTE (Ready for VERIFY)

1. Push final commits: `git push origin sf/phase-X-Y`
2. Create pull request with summary

### After VERIFY (Ready for SHIP)

1. Get approval on PR
2. Merge to main: `git merge origin/main`
3. Push merged code: `git push origin main`
4. Delete branch: `git push origin --delete sf/phase-X-Y`

### After SHIP

1. Update SUMMARY.md with commit hashes
2. Update STATE.md with shipped code reference
3. Ready for next plan

---

## Reference Commands

### Common Git Commands for GSD Claude Pack

```bash
# Create and start work on a phase
git checkout main
git pull origin main
git checkout -b sf/phase-01-auth

# Commit after each task
git add .
git commit -m "feat(phase-1-a): what you did"

# Push to remote
git push origin sf/phase-01-auth

# Update with latest main (if it advanced)
git fetch origin main
git rebase origin/main
git push origin -f

# View your commits on this branch
git log main..HEAD --oneline

# Create pull request (GitHub CLI)
gh pr create --title "feat(phase-1-a): auth" --body "[description]"

# Merge and deploy
git checkout main
git pull origin main
git merge --no-ff sf/phase-01-auth
git push origin main

# Clean up
git branch -d sf/phase-01-auth
git push origin --delete sf/phase-01-auth
```

---

## GitHub Actions / CI Integration (Optional)

If using GitHub Actions, consider these checks:

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm install
      - run: npm test
      - run: npm run lint
      - run: npm run build
```

This ensures:
- All tests pass before merging
- Code meets linting standards
- Build succeeds
- No broken commits to main

---

## Quick Summary

| Action | Command |
|--------|---------|
| Start phase | `git checkout -b sf/phase-NN-slug` |
| Commit task | `git commit -m "type(phase-N-X): description"` |
| Push progress | `git push origin sf/phase-NN-slug` |
| Update from main | `git rebase origin/main` |
| Create PR | `gh pr create --title "..." --body "..."` |
| Merge to main | `git merge sf/phase-NN-slug && git push` |
| Clean up | `git branch -d sf/phase-NN-slug` |

## See Also

- [WORKFLOW.md](workflow.md) - GSD Claude Pack workflow steps
- [TASK-FORMAT.md](task-format.md) - How to write tasks
- [PLAN.md](../templates/PLAN.md) - Plan template
- [SUMMARY.md](../templates/SUMMARY.md) - Summary template
