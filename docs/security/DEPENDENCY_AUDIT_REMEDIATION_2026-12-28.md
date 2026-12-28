# Dependency audit evidence and remediation register — 2026-12-28

**Repository:** `Creatur3245/public`  
**Branch:** `security/firebase-runtime-rules-2026-12`  
**Executed source snapshot:**
`df41a40444a01fc3466ca01dc55a4bf6180e33fb`  
**Disposition:** FAILED / RELEASE BLOCKING — no dependency upgrade
preview was applied.

## Evidence

- Firebase Rules and Dependency Audit:
  [run 52354285914](https://github.com/Creatur3245/public/actions/runs/52354285914)
- Audit artifact:
  [firebase-security-audit, artifact 18075591154](https://github.com/Creatur3245/public/actions/runs/52354285914/artifacts/18075591154)
- Non-mutating remediation preview:
  [artifact 18073443807](https://github.com/Creatur3245/public/actions/runs/52354285914/artifacts/18073443807)
- Artifact ZIP SHA-256 for the audit evidence:
  `bca2e6d46d0a76d4d5b8594e4d2822d90837df549aa56399f82d08960ef98627`
- Preview artifact ZIP SHA-256:
  `7e25c756b41ea4d61018f6b76c649ac13c7c96d706a20bc2fed67bba3412535e`

The audit commands are wrapped to retain evidence even when npm exits
nonzero. Therefore, a completed GitHub step is not proof of a clean
audit. The JSON artifacts, not the wrapper step conclusion, are the
authority for vulnerability counts.

## Observed vulnerability counts

| Dependency graph    | Critical | High | Moderate | Low | Total |
| ------------------- | -------: | ---: | -------: | --: | ----: |
| Root monorepo       |       14 |  110 |       75 |  15 |   214 |
| Functions workspace |        7 |   65 |       16 |   2 |    90 |

These graphs overlap because Functions is a workspace in the monorepo.
Do not add the totals as if they were independent packages.

## Direct critical and high dependencies

### Root monorepo

- Critical: `handlebars`, `next`, `storybook`, `vite`.
- High: `@playwright/test`, `@sentry/nextjs`, `axios`,
  `eslint-config-next`, `firebase-tools`, `imap-simple`, `js-cookie`,
  `lodash`, `mjml`, `postcss`, `react-router`, `react-router-dom`,
  `react-scripts`, `sharp`, `zod`.

### Functions workspace

- Critical: `handlebars`.
- High: `@playwright/test`, `axios`, `imap-simple`, `js-cookie`,
  `lodash`, `mjml`.

Transitive high/critical findings include vulnerable versions of
`@grpc/grpc-js`, `fast-xml-parser`, `form-data`, `protobufjs`,
`proxy-addr`, `websocket-driver`, `cross-spawn`, `tar`, and HTML/MJML
parser dependencies. Review the complete uploaded JSON for all advisory
records, paths, and fix availability.

## Remediation preview result

The no-push preview attempted a compatible npm remediation and generated
candidate package manifests/lockfiles. It did not mutate the repository.

| Scope     | Before |                                 Preview after | Remaining critical/high |
| --------- | -----: | --------------------------------------------: | ----------------------: |
| Root      |    214 | 156 (3 critical, 79 high, 65 moderate, 9 low) |                      82 |
| Functions |     90 |  61 (1 critical, 45 high, 15 moderate, 0 low) |                      46 |

Both preview fix exit codes and both preview audit exit codes were 1.
The preview is therefore not a successful remediation and must not be
copied into the repository as a certified lockfile. No
`npm audit fix --force` was run.

## Safe remediation order

1. Separate direct dependency upgrades from transitive lockfile-only
   updates. Preserve the exact current manifests and lockfile as the
   comparison baseline.
2. Upgrade direct critical roots in isolated groups: Next.js, Storybook,
   Vite, and Handlebars. Treat major-version suggestions as migrations,
   not automatic patches.
3. Upgrade direct high roots in tested groups: Axios/Playwright;
   Sentry/Next ESLint configuration; Firebase CLI; MJML/HTML parser
   chain; mail/IMAP dependency; router, cookie, Lodash, Sharp and Zod
   packages.
4. Re-resolve the single root workspace lockfile with the selected
   manifest changes. Do not invent or add a separate Functions lockfile.
5. Run `npm ci`, root audit, Functions workspace audit, Functions build,
   Functions unit tests, Admin/Website/Shared builds and tests, CodeQL,
   SBOM generation, and lockfile consistency checks on the exact
   candidate SHA.
6. Re-run the audit and compare the complete advisory set. Confirm no
   high/critical findings remain; document any accepted lower-severity
   residual risk with owner and expiry. Do not suppress or waive
   critical/high findings to make CI green.

## Certification decision

Dependency remediation is **not complete**. The root and Functions audit
findings remain release blockers. The successful Functions build and
24/24 test result do not override the vulnerable dependency inventory.
The preview artifact is evidence for triage only, not an approved or
applied dependency update.
