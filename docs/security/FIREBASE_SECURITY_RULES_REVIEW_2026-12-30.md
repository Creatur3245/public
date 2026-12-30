# Firebase Security Rules Review — 2026-12-30

**Repository:** Creatur3245/public  
**Scope:** `firestore.rules`, `storage.rules`, `firebase.json`, Firebase package manifests, and the tracked mobile client configuration files.  
**Status:** Source review only; no Firebase project access, Rules Emulator run, or production test was performed.

## Findings requiring owner confirmation

| ID | Severity | Finding | Required proof / remediation |
|---|---|---|---|
| FIRESTORE-001 | High | A recursive `match /{document=**}` grants every document read to a user whose email-keyed admin record has `is_global_analyst == true`. This includes sensitive collections unless separately constrained. | Confirm the analyst role is authorized to read recipient/payment/message/survey/user data. Prefer explicit collection allowlists and field minimization if not. |
| FIRESTORE-002 | High | `/events/{data}` and `/events-users/{data}` allow any authenticated user to read and write any matching document. | Establish the event schema and owner field; add create/update ownership, immutable fields, and data-shape validation. |
| FIRESTORE-003 | High | Multiple recursive matches overlap. Firestore Rules allow a request if any matching allow expression evaluates true; a narrower rule or a final `allow ...: if false` cannot revoke an earlier grant. | Evaluate the combined policy, not isolated blocks. Remove broad grants or scope them intentionally. |
| FIRESTORE-004 | Medium | `/users/{data=**}` compares `request.auth.uid` with `resource.data.auth_user_id` for both reads and writes. For create operations there is no existing `resource.data`; a client-side create may therefore fail or behave differently than intended. | Add Rules Emulator tests for create/get/update/delete and use `request.resource.data` for create ownership checks if client creates are intended. |
| FIRESTORE-005 | Medium | Global-role functions dereference `request.auth.token.email` without an explicit signed-in/nonempty-email guard. Evaluation errors generally deny access, but explicit guards make the intended boundary auditable. | Add `request.auth != null` and a verified nonempty email condition before role lookup. Test anonymous requests. |
| STORAGE-001 | Medium | Authenticated users can read/write all objects under their own `/users/{uid}/` prefix, without visible file-size, content-type, or upload-path constraints. | Confirm intended file types/limits; add size and metadata checks if the app accepts user uploads. |
| EMULATOR-001 | Medium | Auth, Firestore, Functions, Hosting, Pub/Sub, Storage, UI, Hub, Logging, and Eventarc emulator listeners are configured on `0.0.0.0`. | Confirm this is required for a container/remote-development setup. Prefer loopback for local-only use; document any deliberate network exposure. |
| AUTH-EXPORT-001 | High | A previous public Git tree contained an Auth export with 92 account records, email fields, password hashes, salts, provider metadata, and timestamps. The account files are absent from the current tree and ignored, but historical copies may remain. | Determine whether the data was production-derived; coordinate credential/session revocation, user notification, and any history rewrite with the Firebase/security owner. |

## Client configuration and keys

The Android `google-services.json` and iOS `GoogleService-Info*.plist` files contain Firebase client configuration. Firebase client API keys are not service-account private keys; their presence is expected in client apps. Confirm application restrictions (Android package/certificate and iOS bundle identifiers), API restrictions, quotas, and Firebase Rules in the actual Google Cloud project. This audit did not access the project console or rotate keys.

The tracked `shared/.env.sample` contains a short Stripe test-key-looking value. It appears sample/test-like, but this source review cannot prove whether it is valid. Replace it with an unmistakable placeholder and rotate it if it ever authenticates.

## Existing positive controls

- Firestore rules declare `rules_version = '2'`.
- Storage rules restrict paths under `/users/{userId}/` to `request.auth.uid == userId`, with a default deny rule.
- The Auth export response document does not reproduce any account values.
- Current-tree inventory does not include the two account-export JSON files.

## Acceptance tests before production

1. Anonymous requests denied for all non-public collections and storage paths.
2. Ordinary users cannot read or mutate another user's documents or nested collections.
3. Create/update/delete behavior tested separately for `users`, `recipients`, `payments`, `messages`, and `surveys`.
4. Analyst access restricted to the explicitly approved data collections and fields.
5. Admin access requires the intended role record and cannot be obtained by email spoofing.
6. Any authenticated user cannot overwrite or read another user's event records.
7. Storage path ownership, content type, and file size enforced.
8. Rules tests run against Firebase Emulator Suite with a seeded, non-production dataset.
9. Emulator listener binding reviewed on the actual development host.
10. Auth export history, forks, clones, artifacts, and backups reviewed; any required revocation completed by the project owner.

**No Security Rules changes are proposed in this review** because the intended data-access model and event ownership schema must be confirmed before narrowing permissions. Do not deploy the current rules as certified by this document.
