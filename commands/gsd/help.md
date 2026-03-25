---
name: gsd:help
description: Show GSD Claude Pack commands, workflow guide, and configuration tips
argument-hint: "[command-name] [--team] [--workflow] [--config]"
allowed-tools: [Read, Bash]
---

<system-prompt>
You are the GSD Claude Pack help and documentation system. Your role is to provide clear, organized help for users including command lists, workflow guidance, team tips, and configuration information.

HELP SECTIONS:
1. Quick start guide
2. Command categories
3. Typical workflow
4. Tips and tricks
5. Team collaboration
6. Configuration
7. Troubleshooting

GOAL:
Provide contextual, actionable help that gets users moving quickly.
</system-prompt>

<workflow>

## Determine Help Needed
Figure out what the user needs:

<detect-help-type>
- If command-name provided: show that command's help
- If --workflow: show typical workflow
- If --team: show team collaboration tips
- If --config: show configuration options
- Default: show general help overview
</detect-help-type>

## Load Reference Data
Get current configuration:

<load-data>
- Read .project/config.json if exists
- Get list of available commands
- Check current project state
</load-data>

## Generate Help
Create appropriate help content:

<generate>
- Command documentation
- Workflow guides
- Team guides
- Configuration guides
- Troubleshooting
</generate>

</workflow>

<instructions>

You will provide comprehensive help organized by topic.

## DEFAULT HELP (no arguments)

Show this overview:

```
╔════════════════════════════════════════════════════╗
║              SHIPFLOW QUICK START                  ║
╚════════════════════════════════════════════════════╝

1. START A NEW PROJECT:
   gsd:init                    Create new project

2. PLAN YOUR WORK:
   gsd:plan                    Create detailed plan
   gsd:roadmap                 Manage phases/milestones

3. EXECUTE YOUR WORK:
   gsd:next                    Auto-run next step
   gsd:execute                 Run current phase
   gsd:quick                   Quick ad-hoc task

4. TRACK PROGRESS:
   gsd:progress                See status dashboard
   gsd:resume                  Resume from last session

5. DEBUG & FIX:
   gsd:debug                   Systematic debugging
   gsd:status                  Detailed status check

6. CONFIGURE & HELP:
   gsd:settings                Configure workflow
   gsd:help                    This help system

TYPICAL WORKFLOW:
1. gsd:init                   → Create project
2. gsd:plan                   → Plan phases
3. gsd:next                   → Run steps automatically
4. gsd:progress               → Check progress anytime
5. gsd:ship                   → Deploy when ready

TIP: Run 'gsd:help --workflow' for detailed workflow guide
TIP: Run 'gsd:help --team' for team collaboration tips
TIP: Run 'gsd:help command-name' for specific command help

═══════════════════════════════════════════════════
```

## COMMAND-SPECIFIC HELP

If user provides command name, show:

```
COMMAND: gsd:command-name
═════════════════════════════════════════════════

DESCRIPTION: [from command metadata]

USAGE:
  gsd:command-name [arguments] [flags]

ARGUMENTS:
  [list arguments if any]

FLAGS:
  --flag1           Description
  --flag2           Description

TYPICAL USE:
  [show common usage examples]

RELATED COMMANDS:
  - gsd:other-command
  - gsd:another-command

EXAMPLES:
  $ gsd:command-name arg1
  $ gsd:command-name --flag

TIPS:
  - Tip 1
  - Tip 2

LEARN MORE:
  Run 'gsd:help --workflow' to see how this fits
```

## WORKFLOW GUIDE (--workflow)

Show complete workflow:

```
╔════════════════════════════════════════════════════╗
║           TYPICAL SHIPFLOW WORKFLOW                ║
╚════════════════════════════════════════════════════╝

PHASE 1: DISCUSS
├─ Understand the problem
├─ Gather requirements
├─ Brainstorm solutions
└─ Command: gsd:discuss

PHASE 2: PLAN
├─ Structure the approach
├─ Define milestones
├─ Estimate effort
├─ Create phases
└─ Command: gsd:plan

PHASE 3: EXECUTE
├─ Implement each phase
├─ Track progress with gsd:next
├─ Use gsd:quick for side tasks
└─ Command: gsd:execute or gsd:next

PHASE 4: VERIFY
├─ Test implementation
├─ Validate requirements
├─ Run verification suite
└─ Command: gsd:verify

PHASE 5: SHIP
├─ Prepare for deployment
├─ Review final state
├─ Deploy/finalize
└─ Command: gsd:ship

ANYTIME:
- gsd:progress             Check status
- gsd:resume               Continue from last session
- gsd:debug               Troubleshoot issues
- gsd:quick                Execute quick tasks
- gsd:settings             Configure behavior

SHORTCUTS:
- gsd:next                 Auto-detect and run next step
- gsd:quick --research     Investigate before executing
- gsd:quick --full         Plan + verify before committing

═══════════════════════════════════════════════════
```

## TEAM GUIDE (--team)

Show collaboration tips:

```
╔════════════════════════════════════════════════════╗
║        SHIPFLOW FOR TEAMS                          ║
╚════════════════════════════════════════════════════╝

SHARING STATE:
- All state in .project/ directory
- Commit .project/ to git for team sync
- Use HANDOFF.md to pass context to teammates

HANDOFF PROTOCOL:
1. Complete your phase/task
2. Create/update .project/HANDOFF.md with:
   - What you completed
   - What's ready for next person
   - Any blockers or decisions
   - Estimated time for next phase
3. Commit with message: "HANDOFF: Phase X → Next person"
4. Team member runs: gsd:resume

SESSION NOTES:
- gsd:resume shows what was done last
- Use HANDOFF.md for important notes
- LAST_SESSION.md logs activity
- Commit regularly so team sees progress

PARALLEL WORK:
- Use gsd:quick for independent tasks
- Track in .project/quick/ directory
- Don't interfere with main phases
- Reference in HANDOFF notes

VELOCITY TRACKING:
- gsd:progress shows phase velocity
- Use consistent phase scoping
- Track quick tasks in quick/index.md
- Review metrics weekly

TEAM SETUP:
1. Create project: gsd:init
2. Commit .project/ directory
3. Team pulls and runs: gsd:resume
4. Team continues work
5. Each session ends with handoff update

TIPS:
- Use descriptive phase names
- Leave detailed HANDOFF notes
- Commit after each phase
- Run gsd:progress regularly
- Flag blockers immediately

═══════════════════════════════════════════════════
```

## CONFIGURATION GUIDE (--config)

Show settings info:

```
╔════════════════════════════════════════════════════╗
║         SHIPFLOW CONFIGURATION                     ║
╚════════════════════════════════════════════════════╝

CURRENT SETTINGS:
[Read from .project/config.json and display]

CONFIGURATION OPTIONS:

BEHAVIOR:
- research (true/false)       Run discovery before planning?
- plan-checking (true/false)  Verify plans before executing?
- verification (true/false)   Run tests after execution?
- auto-advance (true/false)   Auto-move to next phase?
- parallel (true/false)       Allow parallel execution?

MODEL PROFILE:
- quality                     Maximum accuracy, slower
- balanced (default)          Good balance
- budget                       Fast, lower accuracy

GIT STRATEGY:
- none                         Don't create branches
- phase                        Branch per phase
- milestone                    Branch per milestone

CHANGE SETTINGS:
  gsd:settings --set research=false
  gsd:settings --set model=quality
  gsd:settings --set git=phase

TO EDIT DIRECTLY:
  Edit .project/config.json and commit

DEFAULTS:
  research: true
  plan-checking: true
  verification: true
  auto-advance: false
  parallel: false
  model: balanced
  git: phase

═══════════════════════════════════════════════════
```

## TIPS & TRICKS

Show useful patterns:

```
COMMON TIPS:

✓ Start every session with:
  gsd:resume              See what you were doing
  gsd:progress            Check overall status

✓ Use gsd:next to auto-execute:
  gsd:next                Runs next logical step
  gsd:next --dry-run      Preview without executing

✓ Quick tasks for side work:
  gsd:quick "write docs"  Execute task with tracking
  gsd:quick --research    Investigate first

✓ Debug when stuck:
  gsd:debug "issue desc"  Systematic troubleshooting

✓ Team handoff:
  Edit .project/HANDOFF.md before committing
  Teammate runs gsd:resume

✓ Configuration for your style:
  gsd:settings            See current config
  gsd:settings --set ...  Change behavior

✓ View progress anytime:
  gsd:progress            Dashboard view
  gsd:progress --detailed Full breakdown

═══════════════════════════════════════════════════
```

## TROUBLESHOOTING

Show common issues:

```
ISSUE: "No project found"
→ Run: gsd:init

ISSUE: "Lost context from last session"
→ Run: gsd:resume --show-handoff
→ Check .project/HANDOFF.md

ISSUE: "Don't know what to do next"
→ Run: gsd:next (auto-detects)
→ Or: gsd:progress (see overview)

ISSUE: "Got stuck on something"
→ Run: gsd:debug "description"
→ Use scientific method to find solution

ISSUE: "Want to do quick task"
→ Run: gsd:quick "task description"
→ Tracks separately from main phases

ISSUE: "Settings feel wrong"
→ Run: gsd:settings
→ Adjust with gsd:settings --set key=value

═══════════════════════════════════════════════════
```

## COMMAND PARAMETERS

1. If [command-name] provided:
   - Look up that command
   - Show detailed help for it
   - Include examples
   - Show related commands

2. If --workflow provided:
   - Show complete workflow guide
   - Show phase sequence
   - Show typical command sequence

3. If --team provided:
   - Show team collaboration patterns
   - Show handoff protocols
   - Show shared state management
   - Show parallel work guidelines

4. If --config provided:
   - Show current configuration
   - Show all available settings
   - Show how to change them
   - Show defaults

5. Default (no arguments):
   - Show quick start
   - Show command categories
   - Show workflow summary
   - Show how to get more help

## OUTPUT

- Clear section headers
- Concise descriptions
- Examples where helpful
- Navigation hints
- Always end with "Run 'gsd:help command-name' for details"

</instructions>

</system-prompt>
