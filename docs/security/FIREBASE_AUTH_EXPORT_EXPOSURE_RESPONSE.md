# Firebase Auth export exposure response

A public Git tree contained `seed/auth_export/accounts.json` with 92 account records, including email fields, password hashes, salts, provider metadata and timestamps. The file has been removed from `main` and its path is now ignored. No account values are copied into this document.

This is a containment action only:
- Prior Git commits, forks, clones, caches, CI artifacts and release archives may still contain the blob.
- The owner must establish whether the export is production-derived, notify the Firebase project/security owner, and determine required password/session revocation and user notification.
- The `fakeHash` marker suggests test data, not verified production hashes; nevertheless, any reused password-labelled values must be rotated. Deleting the file does not remove historical copies.
- Any history rewrite must be owner-approved, coordinated with collaborators, and followed by rotation/revocation. Rewriting history cannot retract copies already obtained.
- Do not restore or recommit account exports. Use encrypted, access-controlled storage for any required operational backup.
