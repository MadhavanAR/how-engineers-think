import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'next-env.d.ts',
    'node_modules/**',
    // CommonJS build scripts — not part of the application bundle
    'scripts/**',
    // Playwright E2E tests — linted via Playwright's own runner
    'e2e/**',
  ]),
]);

export default eslintConfig;
