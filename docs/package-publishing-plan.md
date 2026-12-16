# Private package publishing

The only publishable workspace is `@trungpq15/lumora-core-web`. Its manifest links to
`TrungPQ15/lumora-core-appkit` and sets `https://npm.pkg.github.com` with `access: restricted`.
The workspace root remains private. Do not change package visibility to Public.

The `main-release` workflow runs semantic-release on pushes to `main` and can also be dispatched
manually from that branch. It creates a GitHub Release/tag and publishes the package with restricted
access.

Changes reach `main` only through pull requests: work branch -> `develop` -> `staging` -> `main`
(the `lumora-main` ruleset requires a pull request and the checks). The release therefore pushes
nothing to `main` (2026-12-16): the version is written into `packages/web/package.json` only in the
release job's checkout before the build, the tag records the released version, and the release notes
are on the GitHub Release. The manifest's version in the repository stays at the last committed
value and is not the released version; `CHANGELOG.md` keeps the history up to 1.3.0.

Before the first release:

1. Confirm the private package versions resolved from the root `resolutions` and the workspace
   `devDependencies` in `packages/web/package.json` are available from GitHub Packages.
2. Configure the repository secret `GH_PACKAGES_TOKEN` with `read:packages` access for those
   packages. The release workflow uses its `packages: write` `GITHUB_TOKEN` permission to publish.
3. Review the latest `v*` tag: semantic-release computes the next version from it.
4. Review the release tags and expected semantic version before merging release-worthy changes to
   `main`. If no baseline tag exists, semantic-release may calculate its first stable release as
   `1.0.0` rather than the manifest's current version.

The workflows use published peer packages for their isolated CI installs. If the root manifest
contains local `file:` resolutions for sibling source repositories, the CI preparation script
removes only those entries in the ephemeral GitHub Actions checkout. Version-based registry
resolutions are preserved. CI can update the lockfile in its ephemeral checkout because a local
development lockfile may contain sibling `file:` entries.

The `repository` field is package metadata and does not prove that GitHub's package-level
**Connect repository** setting is configured. After the first publish, verify the package remains
Private and is connected to `TrungPQ15/lumora-core-appkit` in Package Settings. Connect it there
manually if GitHub has not done so automatically. Do not publish from this checkout.
