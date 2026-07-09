# GitHub Labels

This document describes the issue and pull request labels used in this
repository. Labels help triage, prioritize, and automate release notes.

## Issue type

| Label           | Color  | Purpose                                                      |
| --------------- | ------ | ------------------------------------------------------------ |
| `bug`           | Red    | Something is broken                                          |
| `enhancement`   | Blue   | New feature or improvement                                   |
| `documentation` | Blue   | Documentation improvements                                   |
| `question`      | Purple | Questions and support                                        |
| `security`      | Red    | Security-related (use private reporting for vulnerabilities) |

## Priority

| Label                | Purpose                             |
| -------------------- | ----------------------------------- |
| `priority: critical` | Blocks users or production          |
| `priority: high`     | Important, should be addressed soon |
| `priority: low`      | Nice to have                        |

## Area

| Label             | Purpose                           |
| ----------------- | --------------------------------- |
| `area: lessons`   | Lesson content in `sources/`      |
| `area: execution` | Code execution (Python, C++, API) |
| `area: ui`        | User interface and UX             |
| `area: api`       | API routes                        |
| `area: docs`      | Documentation                     |
| `area: ci`        | CI/CD and automation              |

## Pull request

| Label              | Purpose                           |
| ------------------ | --------------------------------- |
| `dependencies`     | Dependabot or dependency updates  |
| `automated`        | Bot-generated changes             |
| `good first issue` | Suitable for new contributors     |
| `help wanted`      | Maintainers welcome external help |

## Release (used by Release Drafter)

| Label                               | Semver bump |
| ----------------------------------- | ----------- |
| `breaking-change` / `major`         | Major       |
| `feature` / `enhancement` / `minor` | Minor       |
| `bug` / `fix` / `patch`             | Patch       |

## Creating labels

Maintainers can create these labels in
**Settings → Issues → Labels** or via the GitHub CLI:

```bash
gh label create "bug" --color "d73a4a" --description "Something isn't working"
```
