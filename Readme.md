<!-- Banner placeholder — replace with assets/banner.png when available -->
<!-- ![How Engineers Think](assets/banner.png) -->

# How Engineers Think

<!-- Badges placeholder — enable after CI is configured in Phase 9 -->
<!--
[![CI](https://github.com/MadhavanAR/how-engineers-think/actions/workflows/ci.yml/badge.svg)](https://github.com/MadhavanAR/how-engineers-think/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-green.svg)](LICENSE-CONTENT)
-->

**Learn engineering principles through interactive code examples.**

Each lesson pairs clear explanations with runnable Python and C++ code. Python
runs in your browser via Pyodide; C++ compiles and executes through a secured
API fallback.

[Quick Start](#quick-start) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

---

## Table of Contents

- [Why This Project Exists](#why-this-project-exists)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture Overview](#architecture-overview)
- [Folder Structure](#folder-structure)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Development Workflow](#development-workflow)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
- [FAQ](#faq)
- [Security](#security)
- [License](#license)
- [Acknowledgements](#acknowledgements)

---

## Why This Project Exists

Engineering is as much about **how you think** as what you know. Textbooks
explain theory; this project shows principles through code you can run, break,
and fix — the way engineers actually learn on the job.

**How Engineers Think** bridges the gap between abstract concepts and practical
software engineering. Each lesson is self-contained, beginner-friendly, and
grounded in real-world scenarios.

---

## Features

- **Interactive lessons** — Markdown-based content with structured sections
  (concept, scenario, applications)
- **In-browser Python** — Execute Python via Pyodide without leaving the page
- **C++ support** — Compile and run C++ through a secured Piston API proxy
- **File-based content** — Add lessons by creating folders; no database required
- **Build-time generation** — Lessons compiled to static JSON at build time
- **Bookmarks and preferences** — Client-side storage via IndexedDB
- **RSS feed** — Subscribe to new lessons at `/feed.xml`
- **Accessible UI** — Skip links, ARIA labels, responsive layout
- **Security-first execution** — Input sanitization, rate limiting, CSP headers

---

## Tech Stack

| Layer          | Technology                                                           |
| -------------- | -------------------------------------------------------------------- |
| Framework      | [Next.js 16](https://nextjs.org/) (App Router)                       |
| Language       | [TypeScript](https://www.typescriptlang.org/)                        |
| UI             | [React 19](https://react.dev/)                                       |
| Validation     | [Zod](https://zod.dev/)                                              |
| Python runtime | [Pyodide](https://pyodide.org/) (browser)                            |
| C++ execution  | [Piston API](https://github.com/engineer-man/piston) (server proxy)  |
| Testing        | [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/) |
| Monitoring     | [Sentry](https://sentry.io/) (optional)                              |
| Deployment     | [Vercel](https://vercel.com/)                                        |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser (Client)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │
│  │ Lesson UI    │  │ Pyodide      │  │ IndexedDB (bookmarks) │  │
│  │ (React)      │──│ Python exec  │  │ + preferences         │  │
│  └──────┬───────┘  └──────┬───────┘  └───────────────────────┘  │
│         │                 │ fallback                            │
│         │ load JSON       ▼                                     │
│         ▼          ┌──────────────┐                             │
│  ┌──────────────┐  │ /api/execute │                             │
│  │ lessons.json │  │ (Next.js)    │                             │
│  └──────────────┘  └──────┬───────┘                             │
└────────────────────────────┼────────────────────────────────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────────┐
        │ Piston   │  │ sources/ │  │ Sentry       │
        │ API      │  │ (build)  │  │ (optional)   │
        └──────────┘  └──────────┘  └──────────────┘
```

### Data flow

1. **Authoring** — Lessons written as markdown + code in `sources/`
2. **Build** — `scripts/generate-lessons-json.js` produces `public/data/lessons.json`
3. **Runtime** — Frontend loads JSON; API routes serve code execution and RSS
4. **Execution** — Python runs client-side; C++ routes through `/api/execute`

Detailed architecture documentation: [docs/Architecture.md](docs/Architecture.md) _(Phase 3)_.

---

## Folder Structure

```
how-engineers-think/
├── app/                  # Next.js App Router (pages, layouts, API routes)
├── components/           # React UI components
├── hooks/                # Custom React hooks
├── lib/                  # Core logic (services, validation, security)
├── sources/              # Lesson content (markdown + code examples)
├── scripts/              # Build and validation scripts
├── public/               # Static assets and generated lessons.json
├── __tests__/            # Unit tests (Vitest)
├── e2e/                  # End-to-end tests (Playwright)
├── docs/                 # Extended documentation
├── examples/             # Usage examples
├── assets/               # Branding and screenshot assets
└── .github/              # GitHub templates, CODEOWNERS, Dependabot
```

---

## Installation

### Prerequisites

- Node.js 20+
- npm 10+
- Git

### Clone and install

```bash
git clone https://github.com/MadhavanAR/how-engineers-think.git
cd how-engineers-think
npm install
cp .env.example .env
```

---

## Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To add a lesson, create a folder under `sources/` and restart the dev server.
See [CONTRIBUTING.md](CONTRIBUTING.md#adding-lessons) for the full format.

---

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed.

| Variable                 | Required | Default                                  | Description                                    |
| ------------------------ | -------- | ---------------------------------------- | ---------------------------------------------- |
| `PISTON_API_URL`         | No       | `https://emkc.org/api/v2/piston/execute` | Code execution API for C++ and Python fallback |
| `NODE_ENV`               | No       | `development`                            | Runtime environment                            |
| `NEXT_PUBLIC_SENTRY_DSN` | No       | —                                        | Sentry error tracking DSN                      |
| `SENTRY_ENABLED`         | No       | `false`                                  | Enable Sentry in development                   |

Full reference: [.env.example](.env.example)

---

## Scripts

| Command            | Description                                            |
| ------------------ | ------------------------------------------------------ |
| `npm run dev`      | Development server with hot reload                     |
| `npm run build`    | Production build                                       |
| `npm run start`    | Start production server                                |
| `npm test`         | Unit tests                                             |
| `npm run test:e2e` | End-to-end tests                                       |
| `npm run lint`     | ESLint                                                 |
| `npm run format`   | Prettier formatting                                    |
| `npm run validate` | Full validation (type-check, lint, format, test, data) |
| `npm run generate` | Regenerate lessons JSON from `sources/`                |

---

## Development Workflow

1. Create a branch from `main` (`feat/`, `fix/`, `docs/`)
2. Make changes and run `npm run validate`
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/)
4. Open a pull request using the [PR template](.github/PULL_REQUEST_TEMPLATE.md)
5. Address review feedback; maintainers merge when approved

Full guide: [CONTRIBUTING.md](CONTRIBUTING.md)

---

## Screenshots

<!-- Screenshot placeholder — add images to assets/screenshots/ -->

| Home          | Lesson        |
| ------------- | ------------- |
| _Coming soon_ | _Coming soon_ |

---

## Contributing

We welcome contributions of all kinds:

- **Lessons** — Add engineering topics under `sources/`
- **Bug fixes** — See [issue templates](.github/ISSUE_TEMPLATE/)
- **Documentation** — Improve guides in `docs/` and README
- **Features** — Discuss in issues before large changes

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
before getting started.

---

## Roadmap

| Milestone                                    | Status  |
| -------------------------------------------- | ------- |
| Repository stabilization (build, lint, test) | Done    |
| Open source foundation (this release)        | Done    |
| Documentation (`docs/`)                      | Planned |
| CI/CD pipelines                              | Planned |
| 80%+ test coverage                           | Planned |
| Additional lesson sources                    | Ongoing |

Detailed roadmap: [docs/Roadmap.md](docs/Roadmap.md) _(Phase 3)_.

---

## FAQ

**Do I need a database?**
No. Lessons are file-based and compiled to static JSON at build time.

**Can I run this without internet?**
Python requires Pyodide CDN access on first load. C++ requires the Piston API.
Offline support is a future goal.

**How do I add a lesson?**
Create a folder in `sources/` following the format in
[CONTRIBUTING.md](CONTRIBUTING.md#adding-lessons). No code changes needed.

**Is user-submitted code safe?**
Code passes sanitization checks and runs in isolated environments (Pyodide /
Piston). See [SECURITY.md](SECURITY.md) for the threat model.

More answers: [docs/FAQ.md](docs/FAQ.md) _(Phase 3)_.

---

## Security

Report vulnerabilities privately via
[GitHub Security Advisories](https://github.com/MadhavanAR/how-engineers-think/security/advisories/new).
Do not open public issues for security problems.

See [SECURITY.md](SECURITY.md) for supported versions, disclosure policy, and
response timelines.

---

## License

This repository uses **dual licensing**:

| Material                         | License                         | File              |
| -------------------------------- | ------------------------------- | ----------------- |
| Application source code          | [MIT](LICENSE)                  | `LICENSE`         |
| Educational content (`sources/`) | [CC BY-SA 4.0](LICENSE-CONTENT) | `LICENSE-CONTENT` |

### Why dual licensing?

- **MIT** for code maximizes adoption, commercial use, and enterprise
  compatibility — standard for open source applications.
- **CC BY-SA 4.0** for lesson content ensures educational material stays open
  and attributable while allowing remixing under the same terms.

---

## Acknowledgements

- [The Pragmatic Programmer](https://pragprog.com/) — inspiration for early
  lesson content
- [Pyodide](https://pyodide.org/) — Python in the browser
- [Piston](https://github.com/engineer-man/piston) — multi-language code execution
- [Next.js](https://nextjs.org/) — React framework
- All [contributors](https://github.com/MadhavanAR/how-engineers-think/graphs/contributors)

---

<p align="center">
  Built with care for engineers who think before they ship.
</p>
