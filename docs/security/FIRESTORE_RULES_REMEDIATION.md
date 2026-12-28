# Firebase and payment security remediation register

## Implemented in this draft

- Firebase Functions runtime in `firebase.json` is aligned to Node.js
  22, matching the Functions package engine. Node.js 18 is past
  Firebase's decommission date.
- Firestore rules were repaired for syntax and unauthenticated-request
  handling. The global admin and analyst checks now require a signed-in
  user with an email claim and an existing role document.
- The recipient phone claim is checked before recipient-scoped reads and
  writes.
- The user's top-level `auth_user_id` is immutable under client updates.
- A rules-emulator syntax check and dependency-audit workflow is added.
  It must pass on the exact PR head before merge.

## Still a security blocker — do not deploy as certified

### Firestore authorization

The following existing permissions remain broad pending a complete
field-level authorization design and emulator tests:

- Any authenticated user can read and write `events` and `events-users`.
- A recipient whose phone claim matches can update the entire recipient
  document and nested payment/message documents. The rule does not yet
  restrict changed fields or enforce allowed state transitions.
- Email-matched clients can update entire survey documents.
- Recipient-owned user subcollections allow broad writes based on the
  parent auth identity.
- Any authenticated user can read all organisation documents.
- Storage rules do not yet enforce upload size, content type, or
  immutable object metadata.

The recipient app currently serializes whole Recipient and Payment
objects for updates. Before tightening the rules, change those clients
to send explicit partial updates, then add emulator tests for own-record
access, cross-recipient denial, immutable payment fields, and allowed
state transitions. Do not merge a restrictive rule patch without proving
the app's intended write paths.

### Payment and banking integrity

- Stripe now uses the pinned 178-entry ISO 4217 exponent snapshot,
  stores exact provider minor units and settlement minor units, and
  rejects non-CHF settlement until explicit FX reconciliation exists.
  Numeric `amount_chf` and `fees_chf` remain display-compatible
  projections; downstream reconciliation should use the exact settlement
  fields.
- A succeeded Stripe charge without an expanded BalanceTransaction is
  retained as `PENDING` with zero/unset settlement fields until a later
  `charge.updated` event supplies settlement data. Failed charges
  without settlement are stored without fabricated CHF values.
- PostFinance validates currency precision with the same exponent
  policy, preserves exact minor units, and rejects non-CHF entries
  rather than labelling them CHF without FX evidence. It ignores debit
  entries, validates transaction/reference identifiers, uses create-only
  writes, and skips only exact duplicate payloads.
- PostFinance processing now awaits the download and transaction writes
  so the Cloud Storage trigger does not finish before processing. SFTP
  sessions close in `finally`, and unsafe/non-regular filenames are
  skipped.
- PostFinance SFTP now sets `hostHash: 'sha256'` and uses a
  constant-time, fail-closed host verifier backed by
  `POSTFINANCE_FTP_HOST_KEY_SHA256`. The configured 64-hex digest must
  be obtained from PostFinance through a trusted out-of-band channel; no
  fingerprint is guessed or committed. The actual production fingerprint
  is not yet configured and no live handshake has been demonstrated.
  Source-level pin enforcement and helper unit tests are present;
  exact-head CI execution remains required. File hash/integrity
  verification, file-level reconciliation and recovery remain
  outstanding.
- The CAMT XML parser now rejects empty files, inputs above 10 MiB,
  DTD/entity declarations, parser diagnostics, and unexpected root
  namespaces. The storage handler checks the declared object size before
  downloading and verifies downloaded byte length against that metadata
  before decoding. The Functions manifest and lockfile now require and
  resolve `@xmldom/xmldom` 0.8.15, with the published tarball integrity
  recorded. This is the patched 0.8.x release for the 2026
  namespace-memory, attribute-deduplication, and malformed-input
  recovery denial-of-service advisories. Unit tests cover valid,
  malformed, oversized, DTD/entity, wrong-namespace, nested namespace
  declarations, and high-attribute-count documents. They passed 8/8
  suites and 24/24 tests on source snapshot
  `df41a40444a01fc3466ca01dc55a4bf6180e33fb`; the later commits on this
  branch have been documentation-only, so a fresh exact-head run remains
  required. The corrected Firebase audit workflow uses the single root
  npm workspace lockfile, verifies Functions workspace resolution, runs
  workspace-scoped audits, builds Functions, and runs the full unit-test
  suite. Build and tests passed on that snapshot, but the audits failed
  with 214 root vulnerabilities (14 critical, 110 high, 75 moderate, 15
  low) and 90 Functions workspace vulnerabilities (7 critical, 65 high,
  16 moderate, 2 low). A non-mutating dependency-fix preview reduced
  these to 156 root (3 critical, 79 high) and 61 Functions (1 critical,
  45 high), but did not produce clean audits and was not applied.
  Dependency security remains release-blocking. The structured creditor
  reference is length-checked, but its check-digit algorithm is not
  independently verified.
- Raw bank transaction XML is stored in Firestore. Restrict access and
  define retention/redaction; document-level idempotency still needs
  file/provider reconciliation and recovery testing.
- The implicit newsletter subscription side effect was removed from the
  Stripe payment webhook. Newsletter enrollment remains on the separate
  user-initiated subscription endpoints. Add auditable consent
  timestamp, source and policy-version records before treating
  newsletter consent as fully certified.
- Stripe webhook now rejects non-POST requests with 405, missing
  signatures with 400, and invalid signatures/payloads with 400;
  processing failures remain 500. Provider event-ID idempotency and
  crash/replay reconciliation are still outstanding.

### Dependencies and secrets

- Run root and Functions workspace `npm audit` against the single root
  npm workspace lockfile. Latest recorded audit findings are 214 root
  and 90 Functions vulnerabilities; both scopes remain FAILED / RELEASE
  BLOCKING. The generated remediation preview was non-mutating and did
  not pass audit.
- Review `@xmldom/xmldom`, `ssh2-sftp-client`, Stripe, Firebase
  Admin/Functions and all transitive dependencies before release.
- The checked-in development environment files inspected in this review
  contained placeholders/public configuration, not live credential
  values. Keep real `.env` files ignored and rotate any credential found
  in Git history.

## Required certification sequence

1. Pass Firebase rules emulator parsing on this exact commit.
2. Add and pass Firestore authorization tests for every client path.
3. Replace broad recipient/payment/survey writes with field allowlists
   and state-transition checks.
4. Correct currency exponent conversion and settlement-currency handling
   in Stripe and PostFinance.
5. Harden SFTP host verification, XML parsing, file integrity and
   idempotency.
6. Fix newsletter consent handling and webhook error semantics.
7. Pass root/Functions dependency audit, TypeScript build, unit tests,
   emulator tests and deployment dry-run.
8. Obtain owner approval; do not deploy from this draft.

This document records findings and release gates. It is not a compliance
certification or authorization to deploy.

## Exact authorization-gate findings (2026-12-27)

The static boundary check reports eight blockers. These are not waived
by the emulator startup smoke test.

| Rule path                         | Current problem                                        | Required decision before rule change                                                                                                                             |
| --------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/events/{eventId}`               | Authenticated-only read/write                          | Decide whether events are globally readable to signed-in users; restrict writes to event owner/admin and immutable fields.                                       |
| `/events-users/{document=**}`     | Authenticated-only read/write                          | Bind every record to `request.auth.uid` or an explicit event-membership relation; deny cross-user writes.                                                        |
| `/recipients/{recipientId}`       | Recipient can update whole document                    | Define client-editable profile/contact fields; protect owner, verification, payment and status fields.                                                           |
| `/payments/{paymentId}`           | Recipient can update whole payment document            | Make amount, currency, provider reference, settlement and status server-owned; client writes should be denied except explicitly approved non-financial metadata. |
| `/messages/{messageId}`           | Recipient can update whole message document            | Define sender/recipient membership and field allowlist; prevent changing sender, recipient, delivery and audit fields.                                           |
| `/surveys/{surveyId}`             | Email-only authenticated update                        | Require a verified identity bound to the survey invitation and allow only response fields; preserve immutable survey identity and submission state.              |
| `/organisations/{organisationId}` | Every authenticated user can read every organisation   | Decide which fields are public; require membership/role for private records and sensitive fields.                                                                |
| `/users/{userId}/{document=**}`   | User-path ownership exists but nested writes are broad | Keep `request.auth.uid == userId`; add per-collection schemas, allowed field diffs, immutable IDs and server-only protected fields.                              |

These are proposed boundaries, not silently assumed business rules.
Product/data owners must confirm which event and organisation fields are
public and which recipient/message/survey fields users may edit. Then
add emulator rule tests for owner, non-owner, unauthenticated, admin,
immutable-field mutation, malformed payload and cross-tenant access.
Keep the current gate failing until those tests pass.

- **CI execution finding (2026-12-28):** On the first run with real
  runners, root install, Functions workspace resolution, Functions
  TypeScript build, and Firestore emulator startup smoke test passed.
  The root and Functions dependency audit commands executed but returned
  vulnerability findings: 214 root vulnerabilities (14 critical, 110
  high, 75 moderate, 15 low) and 90 Functions workspace vulnerabilities
  (7 critical, 65 high, 16 moderate, 2 low). The Functions test step
  initially failed 5 of 8 suites (11 of 24 tests) because the audit
  workflow invoked Jest directly without starting the
  Firestore/Storage/Functions emulators; the logs showed Google
  default-credential lookup failures. The workflow was corrected to
  execute the test command inside
  `firebase emulators:exec --only firestore,storage,functions` using the
  repository's configured Firebase project/config. The corrected rerun
  passed 8/8 suites and 24/24 tests on source snapshot
  `df41a40444a01fc3466ca01dc55a4bf6180e33fb`. Dependency audits remain
  failed/release-blocking. A separate non-mutating dependency-fix
  preview reduced the counts to 156 root (3 critical, 79 high) and 61
  Functions (1 critical, 45 high), but both fix and audit exit codes
  remained 1; no preview lockfile was applied.
- The same run's authorization boundary gate correctly failed on eight
  broad rule patterns: authenticated-only event/event-user access;
  recipient, payment, and message updates without field-level
  allowlists; survey updates without owner/field restrictions;
  organization-wide authenticated reads; and authenticated-only user
  access. This is an intentional security blocker, not a false positive
  to suppress. Resource ownership and field mutability must be reviewed
  against the actual application data model before changing the rules.

- The static rule scanner was refined after review to parse complete
  nested match paths and avoid mistaking a multiline signed-in-plus-UID
  ownership predicate for an authenticated-only grant. It now reports
  the nested /users wildcard as an owner-scoped collection that still
  lacks per-subcollection field allowlists, and reports survey
  email-based updates as lacking field-level constraints. The broad
  events/events-users and organisation grants remain separately blocked.
  This improves finding accuracy; it does not remove the authorization
  blocker.
