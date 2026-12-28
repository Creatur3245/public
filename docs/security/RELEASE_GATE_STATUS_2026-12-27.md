# Release gate status — 2026-12-27

Checkpoint before this document:
`4dc1b3e28926c4e85d6617bf5984c4825a087ca0`.

## Decision

NOT CERTIFIED / NOT AUTHORIZED FOR DEPLOYMENT OR MERGE.

## Evidence and blockers

- The Firebase Auth account export was removed from `main` and ignored.
  It had 92 records; 91 passwordHash fields were `fakeHash`-labelled
  with password-labelled material. Provenance/reuse is unverified; prior
  Git history and external copies may persist.
- Prior npm audit evidence: root 215 advisories (14 critical, 111 high,
  75 moderate, 15 low); Functions 91 (7 critical, 66 high, 16 moderate,
  2 low). The no-push dependency-fix preview job generates compatible
  lockfile/audit artifacts for review; major framework/runtime upgrades
  still require compatibility tests.
- Shared currency regex defect corrected. PostFinance amount
  normalization, exact minor-unit preservation, non-CHF FX guard,
  credit/debit check, duplicate protection and awaited processing are
  committed. Exact-head tests remain pending.
- Stripe webhook method/signature guards and no-implicit-newsletter
  behavior are committed. Unsettled succeeded charges remain pending
  until settlement evidence arrives. Provider event-ID idempotency is
  still outstanding.
- Firestore authorization gate has eight unresolved broad access/write
  findings: events, events-users, recipients, payments, messages,
  surveys, organisations and nested users. Do not weaken the gate.
- Firebase CLI smoke-test invocation corrected to pinned
  `firebase-tools@16.0.1`; exact-head rerun pending.
- Prettify push race corrected. The formatter committed `4dc1b3e`; a new
  exact-head CI run is required after this formatting commit.
- Reusable deployment workflow now defaults `authorized=false`; no
  deployment job should run without explicit authorization. Earlier
  Admin preview run failed before successful deployment; no successful
  staging or production deployment was observed.

## Required release evidence

1. Exact-head root and Functions npm audits with no unresolved
   critical/high vulnerabilities or a documented, owner-approved
   exception.
2. Functions, Shared, Website and Admin tests/builds on the final SHA.
3. Firestore owner/field allowlists and emulator authorization tests for
   owner, non-owner, admin, unauthenticated, immutable-field and
   cross-tenant cases.
4. PostFinance/Stripe integration and idempotency/recovery tests.
5. SBOM, license, provenance and rollback evidence.
6. Human authorization for the exact component, project and commit
   before deployment.

No PR merge, Firebase rules/functions deployment,
preview/staging/production deploy, live payment or external submission
is authorized by this document.
