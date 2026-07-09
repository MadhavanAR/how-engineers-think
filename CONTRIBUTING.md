# Contributing to How Engineers Think

Thank you for your interest in contributing. This guide covers everything you
need to get started — whether you are adding a lesson, fixing a bug, or
improving the platform.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Ways to Contribute](#ways-to-contribute)
- [Development Setup](#development-setup)
- [Project Scripts](#project-scripts)
- [Coding Standards](#coding-standards)
- [Commit Message Format](#commit-message-format)
- [Branching Strategy](#branching-strategy)
- [Pull Request Workflow](#pull-request-workflow)
- [Adding Lessons](#adding-lessons)
- [Testing Expectations](#testing-expectations)
- [Documentation Expectations](#documentation-expectations)
- [Reporting Issues](#reporting-issues)
- [License](#license)

## Code of Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md). By
participating, you agree to uphold this code. Report unacceptable behavior to
the contacts listed in that document.

## Ways to Contribute

| Contribution           | Where to start                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Add or improve lessons | [Adding Lessons](#adding-lessons)                                                   |
| Fix bugs               | [Bug report template](.github/ISSUE_TEMPLATE/bug_report.yml)                        |
| Propose features       | [Feature request template](.github/ISSUE_TEMPLATE/feature_request.yml)              |
| Improve documentation  | [Documentation template](.github/ISSUE_TEMPLATE/documentation.yml)                  |
| Ask questions          | [GitHub Discussions](https://github.com/MadhavanAR/how-engineers-think/discussions) |

## Development Setup

### Prerequisites

- **Node.js** 20 or later ([engines](package.json))
- **npm** 10 or later (comes with Node.js)
- **Git**

### Install and run

```bash
git clone https://github.com/MadhavanAR/how-engineers-think.git
cd how-engineers-think
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verify your environment

Before submitting a pull request, run the full validation suite:

```bash
npm run validate
```

This runs type-checking, linting, formatting, unit tests, and data validation.

## Project Scripts

| Command              | Description                                     |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Start development server                        |
| `npm run build`      | Production build (generates lessons JSON first) |
| `npm run start`      | Start production server                         |
| `npm test`           | Run unit tests                                  |
| `npm run test:e2e`   | Run Playwright E2E tests                        |
| `npm run lint`       | Run ESLint                                      |
| `npm run lint:fix`   | Auto-fix lint issues                            |
| `npm run format`     | Format code with Prettier                       |
| `npm run type-check` | TypeScript type checking                        |
| `npm run validate`   | Full CI-equivalent check                        |
| `npm run generate`   | Regenerate `public/data/lessons.json`           |

## Coding Standards

- **TypeScript** — strict mode is enabled; avoid `any` unless justified
- **ESLint** — `eslint-config-next` with core-web-vitals and TypeScript rules
- **Prettier** — formatting is enforced via pre-commit hooks
- **Naming** — `kebab-case` for files/folders, `PascalCase` for components,
  `camelCase` for functions and variables
- **Imports** — use `@/` path alias for project imports
- **Error handling** — use typed errors from `lib/utils/errors.ts`
- **Logging** — prefer `lib/logger.ts` over raw `console.*` in server code

## Commit Message Format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]

[optional footer]
```

### Types

| Type       | When to use                                             |
| ---------- | ------------------------------------------------------- |
| `feat`     | New feature                                             |
| `fix`      | Bug fix                                                 |
| `docs`     | Documentation only                                      |
| `test`     | Adding or updating tests                                |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `chore`    | Maintenance, dependencies, tooling                      |
| `ci`       | CI/CD changes                                           |
| `build`    | Build system changes                                    |

### Examples

```
feat(lessons): add software entropy lesson
fix(execute): handle Piston API timeout gracefully
docs(readme): update architecture section
test(security): add sanitization edge cases
```

## Branching Strategy

| Branch         | Purpose                       |
| -------------- | ----------------------------- |
| `main`         | Stable, production-ready code |
| `feat/<name>`  | New features                  |
| `fix/<name>`   | Bug fixes                     |
| `docs/<name>`  | Documentation updates         |
| `chore/<name>` | Tooling and maintenance       |

1. Branch from `main`
2. Keep branches focused and short-lived
3. Rebase or merge `main` before opening a PR if your branch is stale
4. Delete the branch after merge

## Pull Request Workflow

1. **Fork** the repository (external contributors) or **branch** (maintainers)
2. Make your changes with focused commits
3. Run `npm run validate`
4. Open a PR using the [pull request template](.github/PULL_REQUEST_TEMPLATE.md)
5. Link related issues (`Closes #123`)
6. Request review and address feedback
7. Maintainers squash-merge or merge based on commit history

### PR expectations

- One logical change per PR when possible
- Include tests for code changes
- Update documentation when behavior changes
- Add a CHANGELOG entry under `[Unreleased]` for user-visible changes

## Adding Lessons

Lessons live in `sources/`. No application code changes are required for new
lessons — the build pipeline picks them up automatically.

### Directory structure

```
sources/
└── your-source-name/
    ├── SOURCE.md              # Optional attribution metadata
    └── 01-lesson-name/
        ├── README.md          # Required — lesson content
        ├── python/
        │   └── example.py     # Optional Python example
        └── cpp/
            └── example.cpp    # Optional C++ example
```

### Lesson README format

```markdown
# Lesson Title

## Subtitle

One-line description.

## The idea

Explain the concept simply.

## Real-world scenario

Give a concrete example.

## Where you'll see this in real projects

- Example 1
- Example 2
- Example 3
- Example 4
```

### Naming conventions

- Source folders: `kebab-case` (e.g., `pragmatic-programmer`)
- Lesson folders: numbered prefix + `kebab-case` (e.g., `01-taking-responsibility`)

### Verify your lesson

```bash
npm run generate
npm run validate:data
npm run dev
```

Your lesson appears at `http://localhost:3000` after the dev server starts.

## Testing Expectations

| Change type         | Required tests                       |
| ------------------- | ------------------------------------ |
| Bug fix             | Unit test reproducing the bug        |
| New API behavior    | Unit + integration tests             |
| UI change           | E2E test if user-facing flow changes |
| Lesson content only | `npm run validate:data`              |
| Refactor            | Existing tests must still pass       |

```bash
npm test                  # Unit tests
npm run test:coverage     # With coverage report
npm run test:e2e          # End-to-end tests (requires dev server)
```

## Documentation Expectations

- Update `README.md` for user-facing changes
- Update `docs/` for architecture or deployment changes
- Update `.env.example` for new environment variables
- Update `CHANGELOG.md` under `[Unreleased]` for releases
- Lesson-only changes need no doc updates beyond the lesson itself

## Reporting Issues

| Issue type    | Template                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Bug           | [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml)                                                                             |
| Feature       | [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml)                                                                   |
| Documentation | [Documentation](.github/ISSUE_TEMPLATE/documentation.yml)                                                                       |
| Question      | [Question](.github/ISSUE_TEMPLATE/question.yml) or [Discussions](https://github.com/MadhavanAR/how-engineers-think/discussions) |
| Security      | [SECURITY.md](SECURITY.md) — **never file publicly**                                                                            |

## License

By contributing, you agree that:

- **Application code** contributions are licensed under [MIT](LICENSE)
- **Lesson content** contributions in `sources/` are licensed under
  [CC BY-SA 4.0](LICENSE-CONTENT)

You must have the right to license any material you submit. Do not contribute
copyrighted content you do not own or have permission to share.
