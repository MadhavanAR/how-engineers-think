# Security Policy

## Supported Versions

Security fixes are provided for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |
| < 0.1   | :x:                |

We recommend always running the latest release on production deployments.

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

If you discover a security issue, report it privately using one of these
channels:

1. **GitHub Private Vulnerability Reporting** (preferred)
   https://github.com/MadhavanAR/how-engineers-think/security/advisories/new

2. **Email** (if GitHub reporting is unavailable)
   security@how-engineers-think.dev _(placeholder — configure before launch)_

Include as much detail as possible:

- Description of the vulnerability
- Steps to reproduce
- Affected components (API routes, code execution, client-side, etc.)
- Potential impact
- Suggested fix (if you have one)

## Disclosure Policy

We follow coordinated disclosure:

1. **Acknowledgment** — We aim to acknowledge receipt within **48 hours**.
2. **Triage** — We assess severity and impact within **5 business days**.
3. **Fix development** — Critical issues are prioritized for patch release.
4. **Disclosure** — We publish a security advisory and credit the reporter
   (unless you request anonymity) after a fix is available.

## Response Timeline

| Severity | Target response   | Target fix   |
| -------- | ----------------- | ------------ |
| Critical | 48 hours          | 7 days       |
| High     | 5 business days   | 30 days      |
| Medium   | 10 business days  | Next release |
| Low      | Next triage cycle | Backlog      |

Timelines are targets, not guarantees. Complex issues may require more time.

## Scope

The following are in scope for security reports:

- Code execution sandbox bypass (`/api/execute`, client-side Pyodide)
- Injection vulnerabilities (XSS, SSRF, command injection)
- Authentication or authorization flaws (if introduced in future versions)
- Dependency vulnerabilities with demonstrable exploit paths
- Information disclosure of sensitive data
- Rate limiting bypass with significant impact

The following are generally **out of scope**:

- Denial of service via excessive legitimate API usage (rate limits exist)
- Issues in third-party services (Piston API, jsDelivr CDN, Sentry)
- Social engineering attacks
- Physical security

## Safe Harbor

We support good-faith security research. If you follow this policy and do not
violate any laws or access data beyond what is necessary to demonstrate the
issue, we will not pursue legal action against you.

## Security Best Practices for Deployments

When self-hosting:

- Keep dependencies updated (`npm audit`, Dependabot PRs)
- Set `NODE_ENV=production` in production
- Configure `PISTON_API_URL` to a trusted instance if not using the default
- Enable Sentry or equivalent error monitoring (`NEXT_PUBLIC_SENTRY_DSN`)
- Review Content Security Policy settings in `middleware.ts` before modifying

See [docs/Security.md](docs/Security.md) for the full threat model (Phase 3).
