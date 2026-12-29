# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

Public sandbox in the `kar-tst` organization (public and org-owned so CODEOWNERS enforcement and merge queue work without a paid plan) for testing Dependabot PRs with an auto-merge bot. The bot lives in a separate sibling repo; ignore that repo unless asked. Three independent minimal projects (`java/`, `python/`, `javascript/`) share no code or root build.

## Commands

Run from the project's directory. Setup is in `README.md`.

| Project | All tests | Single test | Run |
|---------|-----------|-------------|-----|
| `java/` | `mvn test` | `mvn test -Dtest=AppTest#greetsByName` | none |
| `python/` | `.venv/bin/python -m pytest` | `.venv/bin/python -m pytest tests/test_main.py::test_index` | `.venv/bin/flask --app app.main run` |
| `javascript/` | `npm test` | `npm test -- -t "returns a greeting"` | `npm start` |

Use `python -m pytest`, not bare `pytest`: it puts `python/` on the import path. No linters are configured.

## Decisions

- Dependencies are pinned to exact, older versions on purpose, so both minor and major bumps are available. Do not upgrade them unless asked.
- Every direct dependency is used by the code or tests, so a breaking bump can fail a test. Keep it that way.
- Dependabot is not enabled yet. Do not add `.github/dependabot.yml` until asked.
- `.github/CODEOWNERS` covers only `java/pom.xml`, `python/requirements.txt` and `javascript/package.json`. Everything else, including `package-lock.json`, is intentionally unowned; do not add a `*` rule.
- Do not add `Co-Authored-By` or other AI attribution lines to commit messages or PR descriptions.
- `main` is protected by three rulesets. Repo admins and the `kar-automerge-bot` app can bypass the first two, on PRs only; nobody can bypass the third. Work on a branch.
  - `Main - review (bypassable)` (ID 30697801): PR with code owner review.
  - `Main - checks (bypassable)` (ID 30815773): required checks, force-push and deletion blocks.
  - `Main - merge queue (no bypass)` (ID 30816359): merge queue (squash) only.
- Auto-merge is allowed in the repo settings.

## PR checks

`.github/workflows/tests.yml` (`Java tests`, `Python tests`, `JavaScript tests`) and `smoke.yml` (`Smoke test`, starts the Flask and Express apps and requests `/`) run on every PR and on pushes to `main`. `dependency-review.yml` (`Dependency review`) runs on PRs and merge queue groups only, needs the repo's dependency graph enabled, and fails when a PR introduces a dependency with a high or critical vulnerability. The job names are meant to be required checks in the `Main - checks (bypassable)` ruleset (all are except `Dependency review`), so renaming a job means updating the ruleset. Every workflow with a required check must also trigger on `merge_group`, or queued PRs wait for it until they time out. Do not add path filters: a required check that never runs blocks the PR.

## Auto-merge (prototype)

- `.github/automerge.yml` is the bot's per-repo config. Its values are dummies and nothing reads it yet, so `enabled: false` does not turn the bot off.
- `.github/workflows/automerge.yml` approves and queues a PR as `kar-automerge-bot`, using the `AUTOMERGE_APP_ID` and `AUTOMERGE_APP_PRIVATE_KEY` organization secrets. Its gate accepts only Dependabot's own signed commits, patch and minor updates of direct dependencies, and a commit whose checks all succeeded. The app can bypass review and checks, so the gate protects `main`: never loosen it casually or check out PR code in that job. The logic moves to the bot's repo once the prototype works.
- It calls `enqueuePullRequest` directly instead of enabling auto-merge, so a rejected bypass shows up as an error.
- It uses `workflow_run` because `check_run` and `check_suite` do not fire for checks created by GitHub Actions. It runs only from the copy on `main` and lists the PR workflows by `name:`, so update that list when adding or renaming one.

## Keeping this file current

After every prompt, before finishing your reply, update this file with any new decision, change or convention from that prompt. Edit or remove outdated lines rather than appending a log. If the prompt changed nothing worth recording, leave the file as is.
