# Firebase authorization and dependency remediation register

Date: 2026-12-27 Branch: `security/firebase-runtime-rules-2026-12`

## Current decision

**NOT CERTIFIED / NOT DEPLOYABLE.** The workflow previously started the
Firestore emulator and ran `node -e 'process.exit(0)'`; that was an
emulator-startup smoke test, not a rules test. The command
`npx firebase` also resolved the wrong npm package and failed with
“could not determine executable to run”. The workflow now invokes the
installed CLI directly and adds a fail-closed static boundary check. A
real emulator authorization test suite is still required.

## Firestore findings requiring product/data-owner decisions

- `/events` and `/events-users`: any authenticated account can read and
  write every document. Authentication is not resource ownership.
- `/organisations`: any authenticated account can read every
  organisation document.
- `/recipients/{recipientId}`, nested `payments` and `messages`:
  phone-claim matching permits document updates without field-level
  allowlists. This can expose protected fields or allow client-side
  modification of server-owned payment/message fields.
- `/recipients/{recipientId}/surveys`: the email-based update grant also
  lacks a field-level write allowlist.
- `/users/{userId}`: owner checks exist, but the nested wildcard needs
  tests for missing parent documents and immutable identity fields.
- `storage.rules`: user-scoped path ownership exists; test cross-user
  reads/writes and unauthenticated access in the Storage emulator.

Do not tighten these paths by guessing at the application data model.
Inspect all Firestore read/write call sites, document schemas, Cloud
Function ownership and admin workflows; then write positive and negative
emulator tests for every collection and field class. The new static gate
intentionally blocks the known broad grants until that work is complete.

## Dependency audit evidence (from workflow artifact 18017587042)

| Install scope       | Low | Moderate | High | Critical | Total |
| ------------------- | --: | -------: | ---: | -------: | ----: |
| Root monorepo       |  15 |       75 |  111 |       14 |   215 |
| Functions workspace |   2 |       16 |   66 |        7 |    91 |

Direct vulnerable dependency groups include Next.js, Firebase
CLI/SDK/Admin, FireCMS, Sentry, Storybook, Vite, React Router,
Playwright, Axios, Handlebars, lodash, xml parsing, MJML and legacy
React Scripts. Multiple fixes are major-version migrations (Next 14→16,
Firebase Admin 12→14, Firebase Tools 13→16, FireCMS 2→3, Storybook 8→9,
MJML 4→5, Sentry 8→11, among others). Do not run `npm audit fix --force`
against this monorepo: workspace coupling and breaking API changes
require staged migration and build/test evidence.

The Firebase CLI is declared as `firebase-tools@13.29.3`; the emulator
smoke command has been changed to use `./node_modules/.bin/firebase`,
but the dependency itself remains vulnerable pending the planned
upgrade.

## Required sequence

1. Inventory direct and transitive dependency paths per workspace;
   preserve a baseline SBOM and lockfile hash.
2. Upgrade compatible patch/minor dependencies and regenerate the
   lockfile with npm 10 under Node 22.
3. Migrate major frameworks independently by workspace, starting with
   the Firebase SDK/Admin/CLI and Next/Sentry/Storybook/Vite groups.
4. Build and test every workspace after each migration; run root and
   Functions audits independently.
5. Map Firestore/Storage read-write call sites to resource ownership and
   field-level policies.
6. Add emulator tests for anonymous, ordinary authenticated, owner,
   other-owner, analyst and global-admin roles, including attempted
   protected-field writes.
7. Only remove the static blocker after emulator tests pass and the
   owner signs off the access model.
8. Re-run the complete CI matrix on the exact final commit and retain
   the JSON audit artifacts.

## Sources and evidence

- GitHub Actions artifact: `firebase-security-audit` (run 52213761182,
  artifact 18017587042).
- Workflow log: emulator CLI failed because `npx firebase` did not
  resolve an executable.
- Firebase rules: `firestore.rules`, `storage.rules`.
- This register is an engineering finding log, not a claim of legal,
  privacy, or regulatory compliance.

## Critical data exposure finding — Firebase Auth export

A tracked `seed/auth_export/accounts.json` was found in the public
repository. Its structure contains 92 account records with account
identifiers, email fields, password hashes, salts, provider metadata and
account timestamps. Record values are intentionally not reproduced in
this document or in review comments.

- The account export has been deleted from this remediation branch and
  its path is now ignored.
- This deletion does not remove the blob from prior commits, forks,
  caches, clones or GitHub's public history.
- Treat the account metadata and any password-labelled material as
  exposed until the owner verifies that the export is synthetic and that
  no values were reused. The project owner must determine whether the
  export is production-derived or synthetic, notify the responsible
  Firebase account owner/security contact, and rotate/revoke affected
  credentials or sessions where applicable. Password hashes cannot be
  revoked by deleting a file.
- Review Git history, forks, CI artifacts, release archives, caches and
  external copies. If history rewriting is approved, coordinate it with
  all collaborators and understand that history rewriting does not
  retract already copied data.
- Do not recommit the export. Store any necessary backup only in an
  approved encrypted secret/data store with access logging and retention
  controls.
- The public-repository deletion and ignore rule are remediation steps,
  not proof that exposure response is complete.
