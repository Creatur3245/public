# Deployment authorization gate

All Firebase deployment jobs use `.github/workflows/deployment.yml`.

- The reusable workflow now has an `authorized` boolean input that
  defaults to `false`.
- Admin, Functions and Firestore/Storage rules deployment jobs are
  skipped unless `authorized: true` is explicitly supplied by the
  calling workflow.
- Existing callers do not set the input, so preview, staging-live and
  production deployments are fail-closed by default.
- A successful build, PR approval, green unit test, or authenticated
  task intake is not deployment authorization.
- Before enabling a deployment, record the exact commit SHA, target
  project, component, approver, change ticket, rollback plan and
  expected verification. Require protected GitHub Environment approval
  for production.
- The release-tag workflow must not set `authorized: true`
  automatically. A maintainer must explicitly review and approve the
  exact release.

This gate affects future workflow runs only. It does not cancel
already-running jobs from older commits. The Admin workflow run
52224389108 on the earlier PR head had a Firebase staging preview
deployment step pending; cancel that run/job in GitHub Actions before it
executes. No deployment is authorized by this remediation.
