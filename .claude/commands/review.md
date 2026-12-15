---
description: Review all changes on the current branch since it diverged from develop
allowed-tools: Bash(git rev-parse:*), Bash(git merge-base:*), Bash(git rev-list:*), Bash(git log:*), Bash(git diff:*), Bash(git status:*), Bash(npm run lint), Bash(npm test)
---

Review the current branch. This command may run the read-only git commands
listed above. Never run any other git command, and never edit files, commit, or change the working tree.

1. Run `git rev-parse --abbrev-ref HEAD`. If the branch is `develop`, stop and
   say there is nothing to review.
2. Run `git merge-base develop HEAD` to find the base commit. The base branch is
   always `develop`. If it does not exist, stop and say so. Do not fall back to
   `main`.
3. Run `git rev-list --count <base>..HEAD`. If it is 0, stop and say there are
   no commits to review.
4. Read the commit messages: `git log --reverse --format='%h %an %s%n%b' <base>..HEAD`.
   Summarize what the branch is trying to do. Note any message that does not
   match its diff.
5. Read every change: `git diff --stat <base>..HEAD`, then
   `git log -p --reverse <base>..HEAD` so each patch is seen with its commit.
6. Run `npm run lint`, then `npm test`. Report the results exactly as they
   come out. If either fails, report but do not try to fix it.
7. Review the changes against the rules in `CLAUDE.md` and `CONTRIBUTING.md`
   (read them first; do not rely on memory of them). Look for:
   - bugs and incorrect logic
   - anything that stores or logs secrets
   - weakening of the sandbox (`contextIsolation`, `nodeIntegration`)
   - new logic without a test
   - unclear or uncommented Electron concepts
   - docs that are now out of date

Report, in this order:

- A short plain-language summary of the branch (a few sentences).
- Lint and test results (pass or fail, with the failure text).
- Findings, most serious first, each with the file and line and why it matters.
- Any questions, as short closed-ended choices.

Keep the report concise. Do not recite whole diffs; point to files and lines.
