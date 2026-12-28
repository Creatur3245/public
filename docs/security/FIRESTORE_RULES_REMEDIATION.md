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

- Stripe charge amounts are currently divided by 100 regardless of the
  charge currency. Zero-decimal and three-decimal currencies are
  therefore misrepresented.
- Stripe settlement amount/fee fields are divided by 100 and labelled
  CHF without verifying the BalanceTransaction currency or applying a
  currency conversion.
- PostFinance import uses `parseFloat`, assigns the original amount
  directly to `amount_chf`, and does not apply an exchange rate. This is
  not a valid CHF reconciliation for non-CHF transfers.
- PostFinance SFTP connection does not pin/verify the server host key.
  Add a trusted host-key fingerprint and fail closed on mismatch.
- SFTP import needs filename/type/size checks, guaranteed connection
  close, file hashes, transaction-level idempotency, and atomic
  persistence.
- The CAMT XML parser needs a file-size limit and parser-error checks;
  validate the structured creditor reference before slicing or parsing.
- Raw bank transaction XML is stored in Firestore. Restrict access and
  define retention/redaction.
- Stripe webhook currently invokes newsletter handling for
  `charge.succeeded`, `charge.updated`, and `charge.failed`. Newsletter
  subscription must be gated by explicit consent and a verified
  successful contribution; failed or merely updated charges must not
  silently subscribe a donor.
- Stripe webhook should reject non-POST requests and missing/invalid
  signatures with 400, while preserving 500 for transient processing
  failures. Add idempotent event handling.

### Dependencies and secrets

- Run root and Functions `npm audit` against both lockfiles. The
  dependency audit is pending.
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
