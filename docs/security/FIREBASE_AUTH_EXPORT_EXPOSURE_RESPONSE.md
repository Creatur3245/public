# Firebase Auth export exposure response

A public Git tree contained `seed/auth_export/accounts.json` with 92 account records, including email fields, password hashes, salts, provider metadata and timestamps. The file has been removed from `main` and its path is now ignored. No account values are copied into this document.

This is a containment action only:
- Prior Git commits, forks, clones, caches, CI artifacts and release archives may still contain the blob.
- The owner must establish whether the export is production-derived, notify the Firebase project/security owner, and determine required password/session revocation and user notification.
- The `fakeHash` marker suggests test data, not verified production hashes; nevertheless, any reused password-labelled values must be rotated. Deleting the file does not remove historical copies.
- Any history rewrite must be owner-approved, coordinated with collaborators, and followed by rotation/revocation. Rewriting history cannot retract copies already obtained.
- Do not restore or recommit account exports. Use encrypted, access-controlled storage for any required operational backup.


## Follow-up verification — 2026-12-30

A fresh recursive inventory of the current default branch did not contain `seed/auth_export/accounts.json` or `seed/auth_export/users.json`; `seed/auth_export/config.json` remains and contains configuration only. This confirms current-tree absence, not removal from Git history, forks, caches, CI artifacts, or previously cloned copies.

The mobile `google-services.json` and `GoogleService-Info*.plist` files contain Firebase client configuration and API-key fields. Client Firebase API keys are identifiers used by applications and are not equivalent to service-account private keys. Their presence alone does not prove a credential compromise. Verify API-key application/API restrictions, quotas, Firebase Authentication settings, and Security Rules in the owning Google Cloud/Firebase project. No keys were rotated as part of this repository-only audit.

The root `.gitignore` now excludes generic local `.env` files, PEM/key material, service-account JSON, and the previously identified auth export paths, while preserving explicitly named sample environment templates. This does not untrack any already tracked file and does not scrub history.
