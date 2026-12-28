# sandbox-app-1

Sandbox monorepo with minimal Java, Python and JavaScript projects, for testing Dependabot PRs with an auto-merge bot.

| Project | Manifest | Setup and test |
|---------|----------|----------------|
| `java/` | `pom.xml` | `mvn test` (JDK 17+) |
| `python/` | `requirements.txt` | `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt && .venv/bin/python -m pytest` |
| `javascript/` | `package.json` | `npm ci && npm test` |

Run each command from its project directory. Dependencies are pinned to older versions on purpose.
