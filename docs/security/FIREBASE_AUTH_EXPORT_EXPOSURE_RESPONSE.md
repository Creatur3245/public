# Firebase Auth export exposure response

A public Git tree contained `seed/auth_export/accounts.json` with 92
account records, including email fields, salts, provider metadata and
timestamps. 91 records had a `passwordHash` field using a
`fakeHash`-labelled format with password-labelled material. This appears
synthetic, but its provenance and whether any values were reused are not
verified. The file has been removed from `main` and its path is now
ignored. No account values are copied into this document.

This is a containment action only:

- Prior Git commits, forks, clones, caches, CI artifacts and release
  archives may still contain the blob.
- The owner must establish whether the export is production-derived,
  notify the Firebase project/security owner, and determine required
  password/session revocation and user notification.
- Treat account metadata and any password-labelled material as exposed
  until the owner verifies that the export is synthetic and that no
  values were reused. Any reused password-labelled values must be
  rotated; deleting the file does not remove historical copies.
- Any history rewrite must be owner-approved and coordinated with
  collaborators. Rewriting history cannot retract copies already
  obtained.
- Do not restore or recommit account exports. Use encrypted,
  access-controlled storage for any required operational backup.
