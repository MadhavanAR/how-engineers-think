# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Open source foundation: LICENSE, community files, GitHub templates, and documentation structure.

## [0.1.0] - 2026-07-09

### Added

- Interactive engineering lessons with Python and C++ code examples.
- Build-time lesson generation from `sources/` markdown and code files.
- In-browser Python execution via Pyodide with server-side fallback.
- C++ compilation and execution via Piston API.
- Bookmarking, preferences, RSS feed, and lesson sharing.
- Security sanitization, rate limiting, and input validation on API routes.
- Unit tests (Vitest) and E2E tests (Playwright).
- ESLint, Prettier, Husky, and Dependabot configuration.

### Changed

- Migrated ESLint to flat config for Next.js 16 compatibility.
- Repository stabilization: build, lint, and test pipelines pass cleanly.

[Unreleased]: https://github.com/MadhavanAR/how-engineers-think/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/MadhavanAR/how-engineers-think/releases/tag/v0.1.0
