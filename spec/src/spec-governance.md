# Specification Governance

The Tasks release includes its declared agent skill in the npm artifact
and signed registry payload. The registry reproduction test compares the
packaged skill bytes with the owning source.

The native operation adapter is mapped to the owning Tasks runtime chapter.
Its generated catalog/manifest drift check and provider tests have registered
Docker validation lanes. Server owns hosted operation acceptance separately. LN-TASK-100/101 uses a separate self-contained headless bundle entry; signed release preparation includes it and rejects imports or oversized handler output, while native-engine acceptance remains separate from browser rendering.

The installable registry runtime uses a dedicated bundle entry that imports the
published Tasks stylesheet before re-exporting the package API. Bundle
preparation rejects an archive whose stylesheet omits the global Tasks role
tokens, and cold development plus production archive acceptance verifies that
the computed Tasks accent resolves through the active host theme. The governed
App Shell and Shell stories both use the real public Lapis `WorkspaceShell`;
the mobile story explicitly selects and proves its mobile workspace surface.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

Tracked dependencies use registry API `^0.2.3`, Design Core `^0.9.0`, UI `^0.1.5` and Mira `~0.2.0`.
Explicit temporary source acceptance follows LPT-SPEC-014 with verified archives
in isolated installations. Source ownership and public contracts remain unchanged.
Shared specification tooling resolves the Deno-free `@lapismd/spec-validator@0.2.1` from npm.

The public Core peer admits `^0.7.4 || ^0.8.0 || ^0.9.0` while this qualification
uses the current 0.9 renderer. API prerequisites remain checksum-verified local
archives under LPT-SPEC-014; registry-only and archive evidence stay distinct.
The local Docker VM lacked build memory, so final portable checks use the
documented bounded remote Docker context, without a native fallback.

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPT-SPEC-023 | registry distribution MUST prepare deterministic ESM installable archives from the exact admitted stable release commit, retain the source runtime ID, and sign only inside the protected `registry-production` environment with the app's pinned Ed25519 release key. It MUST verify the actual published archive, checksum, coordinates and resolved tag before dispatching `plugin_release`; retained assets MUST supply their original signed source commit. Publishing MUST preserve immutable versions and every existing npm approval/provenance gate. A manual dry run MUST prepare and verify without signing, upload or dispatch. Workflow code MUST come from current main, and tagged source MUST be merged into main with successful aggregate CI. registry source metadata MUST live at the repository root and declare fixed real WorkspaceShell stories under `Plugins/Tasks/Registry Screenshots`. Captures MUST preserve declared order, alt text and public App ownership, use 1200x800 at 2x in light/dark, and generate preview/full/light/dark cards using the pinned shared compositor and bundled Inter. Capture MUST NOT create or approve Visual Delta baselines. Vendored distribution modules MUST remain byte-identical to their recorded upstream commit and SHA-256; generic fixes belong upstream first. Signing/publication are reviewed native CI exceptions so private keys never enter Docker or source builds. |

## Requirements

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPT-SPEC-001 | `spec/src` MUST remain the canonical standalone specification and MUST build with mdBook.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| LPT-SPEC-002 | Protected package, manifest, source, Storybook, validation, and CI changes MUST update an owning canonical chapter in the same Jujutsu change. Host plugin-class registration is specified in LN-TASK-007 and does not move governance ownership.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| LPT-SPEC-003 | Every normative requirement ID MUST be unique and MUST have exactly one verification row with concrete evidence.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LPT-SPEC-004 | Published package manifests MUST use portable semver ranges and MUST NOT contain `workspace:`, `link:`, `file:`, or machine-specific dependency paths. Registry packages such as `yaml` MAY be added when the Markdown-first task model needs them. Recurrence execution MUST pin `rrule` exactly at `2.8.1` so library behavior cannot drift independently from its RFC compatibility tests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LPT-SPEC-005 | Published LapisMD dependencies MUST resolve through npm semver ranges. Local package source or artifacts MAY replace matching install dependencies through `.pnpmfile.cjs` only when those paths exist; absent local paths and CI MUST retain registry resolution. External repositories MUST NOT become workspace members or mutate dependency `node_modules`. Workspace overrides MUST pin the CodeMirror and Lezer packages used by Storybook shell hosts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| LPT-SPEC-006 | Package Storybook MUST expose checkout-owned `storybook`, `storybook:stop`, and `storybook:restart` commands. They MUST default to port 7030, honour `.env.storybook.local`, reuse one supervisor per checkout, refuse to replace a listener owned by another checkout, apply exactly one Svelte transform pipeline to package and linked-source modules before Storybook docgen in the dev server and static build and within the browser-test project, and synchronously apply the selected preview theme before story play functions run.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| LPT-SPEC-007 | Tracked agent guidance MUST require explicit or context-owned App access, restrict `globalThis.app`, and require the package ownership audit for App-related changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LPT-SPEC-008 | Repository validation MUST reject story titles outside the `Plugins/Tasks/*` taxonomy.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| LPT-SPEC-009 | Repository validation MUST compare every SUMMARY chapter with an exact metadata-only Storybook mirror and MUST keep those mirrors as Storybook's first section in SUMMARY order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LPT-SPEC-011 | Tracked agent guidance MUST require preserving unrelated work, committing every independently verified change with Jujutsu without waiting for another request, and using a PR-quality message that explains what changed, why it changed, and which validation passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LPT-SPEC-012 | Every executable Storybook family MUST declare application, component, integration or prototype coverage. The guard MUST follow its selected CSF-Svelte render path through actual imports. Application coverage MUST reach exactly one public WorkspaceShell; focused component coverage MUST identify the real rendered subject. Missing or stale declarations, unused imports, replacement roots and private production presentation overrides MUST fail checks.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| LPT-SPEC-013 | Portable root validation commands MUST default to the fail-closed Docker runner and be registered in the lane inventory. Every other root script MUST match an explicitly reviewed native development or bootstrap exception. Docker errors MUST NOT trigger a host fallback. Intentional native diagnosis MUST require an explicit runtime override.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LPT-SPEC-014 | Docker validation MUST transfer the exact tracked Jujutsu revision and ancestry without ignored local state, host dependency/source mounts or a Docker socket. Registry installs MUST be frozen. Explicit temporary archive acceptance MUST verify package identity and checksum, restore tracked manifests and lockfiles before checks, and record archive provenance.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| LPT-SPEC-015 | The Docker image MUST pin base and toolchain identities and install Chromium matching the locked Playwright version. Default browser acceptance MUST use sequential bounded shards and one worker. Explicit file, test-name and shard arguments MUST remain literal and MUST NOT be silently expanded into unrelated cases.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| LPT-SPEC-016 | Synthetic story controls MUST use the visible padded dotted FixtureControls boundary. Application fixtures MUST use overlay placement outside production geometry; focused component stories MAY use inline placement. The boundary MUST NOT conceal production roots or dynamic component replacement. Functional acceptance MUST verify the visible boundary in an affected story.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| LPT-SPEC-017 | Every Docker worker MUST have finite CPU, memory and shared-memory limits and a per-checkout lease. Reports MUST retain source, image, tool, argument and outcome identities with available outputs and combined logs. Cleanup MUST collect reports before deleting stopped owned runs and MUST NOT prune global data or delete another checkout's containers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| LPT-SPEC-018 | Browser acceptance MUST fail on Svelte runtime diagnostics from console warnings or errors, including mount, interaction and teardown. The guard MUST install before story hooks, retain original diagnostic stacks until post-test and post-file assertions without interrupting framework cleanup, and preserve console output without suppression or allowlisting.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LPT-SPEC-019 | The classified validation:all command MUST execute the existing check, unit/native test, build, publint, static Storybook, complete catalog and specification lanes, then immutable release preparation, sequentially within one Docker snapshot and dependency installation. It MUST preserve first-failure propagation, refuse aggregate selectors and retain every individual command and exact target.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LPT-SPEC-020 | Specification discovery MUST expose native `spec:search` and `spec:index` developer commands backed by the repository QMD collection. Conceptual discovery MUST use semantic search; search and index MUST stay outside CI and validation. Doctor MUST verify this wiring.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| LPT-SPEC-021 | Public npm releases MUST use Changesets version PRs and synchronize package/runtime-manifest versions. Pull requests and main pushes MUST fan Docker governance, quality, unit, native, static Storybook, and three explicit Storybook interaction shards out in parallel, then run full and production dependency audits, and MUST report one stable Validate result that fails unless every required lane succeeds. Main-source publication MUST consume the exact checksummed tarball produced after that aggregate, with provenance. The workflow MUST verify the downloadable registry artifact, signatures and a clean registry consumer before creating the package-scoped GitHub release. Registry verification MUST tolerate a bounded npm propagation delay of at least five minutes without republishing, while still failing if the exact immutable version never becomes downloadable. Existing versions MUST be immutable; retries MUST compare bytes. Changeset/version/attest/publish/verify commands are reviewed native release bootstrap exceptions and MUST NOT bypass Docker qualification. Signed plugin-registry onboarding remains separate. |
| LPT-SPEC-022 | The explicitly approved temporary `bits-ui@2.20.2` combined LinkPreview, Slider and FocusScope repair MUST remain a tracked pnpm patch with registry semver dependencies, lockfile patch integrity and provenance for each repair, including FocusScope upstream PR #2264. Each consuming application or package root MUST install and qualify the patch itself because package-manager patch metadata does not propagate through published dependencies. The patch MUST be removed after a released upstream replacement contains all recorded repairs and passes their original regressions and complete affected acceptance lanes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| LPT-SPEC-024 | Tasks attestation MUST recover a Rekor equivalent-entry conflict through the supported SDK fetch-on-conflict API and retain mandatory signature, transparency-log, exact subject and workflow-identity verification before saving provenance. Missing conflict location, failed retrieval, malformed entries or verification failures MUST remain fatal.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

LPT-SPEC-021 version PRs MUST use the existing dependency App only on canonical
main, scoped to this repository with contents and pull-request write permissions.
Missing credentials MUST fail closed and checkout MUST NOT persist credentials.
The version job's workflow token remains read-only. Before App minting,
LPT-SPEC-021 requires the reviewed pinned shared Node24 guard to validate
source-owned CLI3, pnpm, Changesets config, release-helper and workspace-policy
bindings. Adoption requires actual whole-recipe qualification, including the
runtime manifest and canonical version outputs. The existing validation
aggregate, non-PR main gate, frozen registry install, exact custom command,
no-op output and publication authority MUST remain unchanged.
After that guard, the installed CLI's status release plan MUST determine genuine
version intent before App minting. Only a version-changing release for the
expected Tasks package MAY acquire the writer or run Changesets. Empty notes
MUST remain retained without blocking an otherwise qualified unpublished
version. Invalid CLI evidence or unknown targets MUST fail closed.
Version PRs MUST refresh the SHA-256 of the versioned package manifest in
the disabled HIGH proposal, audit policy, blocked collector receipt, and
proposal record in the same change. This binding refresh MUST NOT renew or
broaden the expired approval.
The disabled proposal records the historical audited dependency graph. Fresh
dependency repair is governed by the current raw audits and does not rebind
that expired approval.
Changesets MUST NOT create
GitHub releases directly; the separate existing qualified publisher retains its
OIDC, signatures, provenance, registry verification and workflow credentials.

Aggregate validation shares the outer worker's single lease, exact snapshot and
installation. Inner gates use the native execution port inside that worker;
they MUST NOT create nested workers or silently omit a gate. Reports retain
the actual installed pnpm graph separately from the tracked registry lock.

`spec-first` maps document parser and index sources to
[Documents](plugins/tasks/documents.md), projection, query, repository,
mutation, and file-store sources to [Runtime](plugins/tasks/runtime.md),
list-navigation and catalog-list attach sources to
[Lists](plugins/tasks/lists.md), and planner, view, workspace, and
`src/lib/tasks/**` sources to [Planner](plugins/tasks/planner.md). Leftover
package, manifest, plugin, and Storybook contract sources stay on
[Tasks](plugins/tasks/index.md).

The native recovery catalog family is classified as an application example in
`stories/catalog/story-parity.json`. It renders the public WorkspaceShell and
the production Tasks command/menu presentation; its declared native inspection
result is a fixture, while actual journal, reload and cold recovery acceptance
belongs to the hosted consumer. It grants no native writer authority.

Private native Tasks sources, tests, fixtures and Cargo manifests under
`crates/lapis-task-services` are protected by spec-first and map to
[Runtime](plugins/tasks/runtime.md). This crate is not published through npm or
Cargo. Its source acceptance uses locked native tests/build, strict Clippy and
formatting in addition to the retained TypeScript reference and normal package
lanes. Native parser acceptance does not establish host integration or default
ownership.

The shared `@lapismd/spec-validator` package is repository validation tooling,
not a runtime package. It MUST resolve from npm through the root development
dependency. This exception does not weaken source-first validation for runtime
Lapis, Design Core, or Mira dependencies.

Local development snapshots are disposable installation artifacts. After a
sibling package changes, `pnpm install --lockfile=false --force` refreshes those
snapshots through the existing hook without changing the registry lockfile.
Stop the package Storybook before refreshing and cold-start it afterward.
This is temporary local acceptance, not evidence of registry release readiness.

The unbatched browser acceptance lane can intermittently lose its Vitest
orchestrator connection between story files, reporting `Browser connection was
closed` and `rpc is closed, cannot call "createTesters"`. Serial execution,
Node 24, and Chromium's full headless channel did not resolve it. The root cause
remains open; a successful single run does not prove the transport is reliable.

For temporary complete acceptance, run `node scripts/test-storybook-batches.mjs`.
It runs all three Vitest shards sequentially with one worker and a fresh browser
process per shard, failing immediately on any failed batch. Vitest partitions
the complete discovered story file set; no story, assertion, accessibility gate,
or readiness budget is excluded or relaxed. `pnpm test:storybook` now selects
this bounded runner by default. Explicit selectors remain literal. Plays MUST
wait for visible dialogs, confirmed closure and pointer release before the next
interaction. Tooltip assertions MUST identify the active content rather than
retained closing content from an earlier trigger.

Diagnostic capture MUST retain at least 50 stack frames when supported and
restore the caller's stack-limit setting after each capture.

The preview MUST inherit sans and monospace families from Design Core's public
stylesheet, matching the main Lapis hosts. The real Tasks settings acceptance
MUST verify DM Sans plus Design Core's declared settings heading tokens
(16px, weight 700), following `DC-WS-069` rather than older catalog typography.

The temporary batch runner MUST apply its one-worker bound and disabled file
parallelism to the nested Storybook project through a batch-only configuration.
It MUST reuse the package's existing Vite/Storybook setup and leave the normal
unbatched configuration available for diagnosis.

Runtime-gap acceptance records exact before/after regression counts, exercises
the repository-backed Shell, and runs the complete interaction/axe suite through
the documented fresh-process batches. Temporary local package snapshots retain
registry ranges in publishable manifests; visual review remains pending.

Shell comment acceptance MUST verify the public Design Core chat transcript and
Markdown composer composition and formatting, stored timestamps, accessible
comment actions, keyboard posting, failed-post draft restoration, empty-section default collapse, full-width
heading button extents, activation and borders, and Accordion disclosure/icon state
with draft retention through collapse. It MUST continue to exercise the
existing edit-failure retry, resolution, reopen, and deletion boundaries.

Inline Notes acceptance MUST verify the registered Markdown live-preview stack,
rendered formatting, and a body-only editable buffer in both agenda and List
rows. It MUST finish a successful guarded flush before isolating a subsequent
save failure, preserve the failed draft, and verify persistence on retry and
reopening. Accessibility acceptance MUST include the expanded live editor.
It MUST also verify full-width body geometry in agenda and List inline editors
with title-aligned body text and a visible folding rail to its left, no centered
document padding, a uniform expanded-row/editor background with card-matched
rounding and a transparent border without extra container padding, and
checklist labels beside their checkboxes in a rendered
Markdown List.

The shared demo MUST include a real Task document body with prose, headings,
formatting, and list content. `InlineEditorAlignment` MUST measure authored
paragraph text against the title in Today and List rows, keep folding controls
inside the row but before that text column, and retain the expanded editor for
accessibility acceptance.
It MUST also prove that both inactive Focus list markers have visible,
non-zero bullet paint rather than displaying raw Markdown dashes.

Planner action acceptance MUST visit all seven named destinations, keep page
menus inside the owning Column Canvas header before its trailing collapse
control, and prevent destination-specific actions from leaking to other pages.
Logbook acceptance MUST exercise every status filter against both completed and
canceled Tasks, verify the selected menu state, and cover standalone header
composition.

Lists heading acceptance MUST verify the New list icon's alignment with count
chips, preceding Edit navigation action, keyboard focus feedback, editable
authoritative Markdown source, and equivalent collapsed-popover controls.
Alternate-path and absent-document scenarios MUST seed their navigation
documents before metadata indexing in fresh Apps, preserving the default shared
workspace fixture. Changes to this boot fixture MUST run the complete Shell
interaction/accessibility suite, along with affected catalog stories.

Published Design Core resolves its own declared Bits UI range. Consumer
Storybook and test configuration MUST NOT force its internal components onto
the older consumer Bits UI installation; both declared versions are
pre-optimized for cold browser acceptance.

Cold browser acceptance pre-optimizes the shared `@internationalized/date`
entry point alongside both Bits UI installations, preserving calendar value
identity across consumer and Design Core surfaces.

The local package hook retains development host snapshots and has no Design
Core source mapping. Its mixed-manifest regression verifies that all requested
foundations retain npm ranges even when sibling checkouts exist.

## Docker validation and story composition

Portable commands and native bootstrap exceptions are governed by the registry
in `scripts/validation/lanes.json` and its fail-closed routing audit. The small
private runner retains the source-pack, checksum-qualified tool, archive and
report patterns used by Notes/Plugins, without importing sibling scripts or
creating a new public package API. Human workflow is in `docs/validation.md`.

Image identity follows the actual recipe and selected tools. Dependency locks
and verified archives select the pnpm cache; Cargo inputs and the Rust recipe
select a separate native cache. Unrelated script or UI dependency edits do not
discard compiled Rust artifacts. Active or unknown remote worker state retains
the checkout lease. Cleanup requires completion evidence and removes the
original lease container ID, never a successor that reused its name.
Workers use Docker init and drop Linux capabilities. The real smoke verifies
the denied-write boundary before starting Chromium, so root privileges cannot
turn permission regressions into false passes.

The explicit coverage inventory supports this repository's CSF-Svelte stories.
It distinguishes the real Tasks Shell from focused AppShell and Column Canvas
examples. The fixture helper isolates synthetic setup controls; it is not
production application UI. Source, interaction, accessibility and visual gates
remain distinct. No visual baseline is approved by this tooling.

Native lifecycle reference capture uses the explicit Docker-routed
`capture:native-lifecycle-reference` authoring command. It exports complete
retained repository results into collected `test-results/lifecycle.json`; the
ordinary `test:native-lifecycle-reference` lane compares frozen expected bytes
and never updates them. Capture alone does not qualify a native implementation.

## npm release operations

The LPT-SPEC-021 readiness integration uses one five-minute monotonic budget
from registry metadata observation through the initial clean installation.
Bounded full-metadata lookup and install-v1 readiness share that budget; no
second propagation window is added. The shared Lapis CI helper receives the
independently verified published name/version/SHA512 identity, including an
existing different-byte publication. It retains npm12.0.2, ignore-scripts and
strict peers. Frozen npm ci, signature verification and publint remain separate
mandatory acceptance gates. Missing shared setup, tool drift, wrong identity,
integrity or unrelated install failures stop verification without republishing.
The release receipt records the published integrity actually verified.

The changed release-helper closure requires a fresh whole-version-recipe proof
before this source can land. Local binding metadata is a preparation proposal,
not evidence of hosted recipe qualification or publication completion.

A source PR includes a public-package changeset. Hosted CI checks out the exact
revision, installs pnpm and Node 24, and runs each portable lane through the
fail-closed Docker runner. Turbo supplies the signed organization cache and
fails open to normal execution when that cache is unavailable. Governance and
release preparation stay uncached. The required checks are Governance, Quality,
Unit tests, Native, Static Storybook, Storybook interactions (1/3), Storybook
interactions (2/3), Storybook interactions (3/3), Dependency audits, and
Validate. `main` is not branch-protected, so Validate is the release gate:
Changesets and npm publication run only after it succeeds. Local
`pnpm validation:all` remains the sequential one-worker aggregate. The
main-source workflow runs these Docker gates before opening the Changesets
Version Packages PR. The version
command synchronizes `package.json`, `manifest.json`, the lockfile and the
canonical release-version declaration; it does not publish. After that PR passes
CI and merges, the workflow qualifies its exact source again, publishes the
checksummed tarball with provenance, downloads that same npm version and proves
strict-peer clean installation, frozen reinstall, signature verification and
publint before creating the package-scoped GitHub release. A green version PR
alone is not completed publication.

`changeset`, `release:version`, `release:attest`, `release:publish` and `release:verify` are reviewed
native release bootstrap commands. The publisher requires the approved main
workflow and exact candidate/source agreement. Preparation MUST reject temporary
archive installations; publishable candidates MUST record frozen registry-only
dependencies. `release:prepare` remains a
Docker lane and is the final step of `validation:all`. CI runs that same
preparation in Validate only after the parallel lanes and dependency audits
succeed, then uploads the checksummed tarball for publication. A failed publish or
registry check leaves the release incomplete and must be followed through;
retrying an already published version must not upload again. The job downloads
that version, checks its size, SHA-256, integrity and provenance, and succeeds.
A local candidate with different bytes is left unpublished. An identical
candidate still runs the clean-consumer verification. `Version packages` and
`Publish and verify npm release` stay in `.github/workflows/ci.yml`. A main
push with genuine package version intent opens the version pull request and does not
publish. Publishing starts only after that pull request merges and no
version-changing releases remain; empty maintenance notes do not count. The
trusted publisher stays bound to `ci.yml`.
The protected main job MUST also retain an npm-compatible Sigstore provenance
bundle whose sole subject is the qualified tarball PURL and SHA512 digest, with
the exact workflow and source revision. Initial npm bootstrap MAY stage that
identical CI artifact with its verified provenance file; it MUST NOT repack or
resign another candidate. The npm credential belongs to the protected `npm-production` environment or the
configured trusted publisher. Signed plugin-registry onboarding and platform
application adoption remain separate acceptance work.

The `npm-production` environment is configured for the `main` branch only,
required reviewer `stevejuma` (GitHub user 46745434), self-review permitted and
no wait timer. Root owns approval of the exact qualified candidate and any npm
bootstrap/authentication. The authenticated account was confirmed as `stevejuma`;
no repository-secret value is recorded or assumed, and inherited organization
credentials must be assessed independently. For an unpublished package, bootstrap
MUST reuse the qualified tarball and its already verified CI provenance bundle.
Trusted-publisher configuration names `lapismd/lapis-plugin-tasks`, workflow
filename `ci.yml`, environment `npm-production` and direct publish permission.
The publish job installs npm 12.0.2 and does not write a registry auth token.
An empty inherited `NPM_TOKEN` must not land in `.npmrc`, because that blocks
the trusted-publisher OIDC exchange. The publish at `fdee90f3` failed
`ENEEDAUTH` after provenance signing for that reason. An identical-version
skip verifies existing bytes but does not prove an OIDC publish or validate a
newly configured trusted publisher.

The Tasks runtime and required-peer closure is audited independently of package
signatures and source-owner approvals. Published Design Core ^0.7.4 and Mira
~0.1.5 are the required floors. A duplicate consumer dependency must not
substitute for that source-owned release boundary. An exception recorded by
another package does not transfer to Tasks.

The first split dependency audit failed while fixable advisories were still
installed. Workspace override floors now require `dompurify >=3.4.17`,
`source-map-js >=1.2.2`, `brace-expansion >=5.0.12`, `minimatch >=11.0.1`,
`glob >=14.0.2`, `katex >=0.18.2`, Hono `4.13.16`, and `@hono/node-server`
`2.1.6`. Those floors clear the DOMPurify,
source-map-js, brace-expansion, minimatch GHSA-g3hv-75wg-m249, glob
GHSA-3g3m-2fjr-6pw4, residual KaTeX GHSA-238p-pmpm-9mq7, Hono
`GHSA-4m76-xfj5-7975`/`GHSA-h7mg-cq63-vhpq`/`GHSA-46wx-v44x-9hh2`/`GHSA-4h7h-rv7c-7m2v`/`GHSA-3gg2-335m-rxc6`,
and `@hono/node-server` `GHSA-qv5m-9pm6-hqp3`/`GHSA-jpvv-r467-5p4w` findings. Mermaid
still declares `katex ^0.16.47` and cacache still declares `glob ^13`; the
floors are the Tasks remediation of those transitive ranges and do not replace
the adopted Mira 0.1.5 release. The Bits UI patch hash stays
`debd3bc7d43917f0967f0cc1e212fc5c7721c751d3b92bf8f31030d1c96289ad`.

`deepmerge@4.3.1` has no patched release for GHSA-gcqx-w48m-w2h4. pnpm
`auditConfig.ignoreGhsas` admits only that advisory, which enters through
`@sveltejs/vite-plugin-svelte`. Remove the ignore when a patched deepmerge
version exists. Full and production dependency audits must otherwise exit zero.

Registry browser qualification retains Vite `6.4.5` with the Svelte `5.1.1` Vite
plugin. The compiler MUST retain ownership of generated virtual CSS during
Storybook development, static builds and Vitest browser execution.

Detached provenance verification MUST pass the issuer and anchored workflow
identity through Sigstore 4.1.1's two-argument options overload and check the
returned signer identity. A real verifier regression MUST reject valid foreign
workflow provenance and a tampered payload before any bundle is retained.
The npm provenance predicate MUST include `internalParameters.github` with
the admitted event and exact numeric repository and owner ID strings. Signing
MUST reject foreign IDs and events outside main push or manual dispatch.

## Temporary Bits UI patch

The user explicitly approved a limited package-manager patch for the released
`bits-ui@2.20.2` dependency while upstream PR
[#2264](https://github.com/huntabyte/bits-ui/pull/2264) awaits a maintainer release.
The shared patch retains the previously approved LinkPreview deferred-selection timer
cleanup and six Slider destroyed-state guards, and adds owner repair `692fbdf5`
for stale same-container FocusScope cleanup. This scoped exception does not
authorize unrelated package patches, a fork publication, diagnostic suppression
or changes to existing assertions.

| Repair                                       | Provenance                                                                                                                                                                                                                                              |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LinkPreview deferred-selection timer cleanup | Plugins source `bf492db552702fd310dcc6439152d42d472de068`, carried by the existing Notes `bits-ui@2.20.2` patch, SHA256 `d9b49a52c343dfbd392e235b5d748e5922f3e16e727cf92064437a95c90530f9`. Registry 2.20.2 already includes the listener-safe cleanup. |
| Slider destroyed-state guards                | Plugins source `201b1feb60fe97ee383ea30b061e453e1ad5e853`, its `bits-ui@2.19.5` patch SHA256 `4fbe511eb1c148b33aa474fa3bd7efd13d8401111b37dbbb7f9bd64c951ec894`. The six guards are retained against the matching 2.20.2 implementation.                |
| FocusScope same-container cleanup            | Owner source `692fbdf5` and upstream PR [#2264](https://github.com/huntabyte/bits-ui/pull/2264).                                                                                                                                                        |

Tasks must apply the tracked patch through its own `patchedDependencies`
configuration and frozen lockfile, keeping all package dependencies on normal
registry versions. The isolated Docker installer consumes that exact root
configuration; Core's own patch metadata is insufficient for Tasks acceptance.
The final registry-only full Tasks validation must use actual released API
0.2.3, Core 0.7.4 and development Mira ~0.1.5 with the explicit root Bits patch. API 0.2.3 carries the
Notes lifecycle repair. Tasks must raise both API peer/development minimums to
`^0.2.3` and explicitly resolve the published lock entry, even when the owner
publishes that release under its `next` tag; an existing `^0.2.2` lock is not
proof that the lifecycle fix is installed. The Core peer and development
minimum must admit published Design Core `^0.9.0` or newer, and the development
Mira range must admit published `~0.2.0`.

The shared payload is `patches/bits-ui@2.20.2.patch`, SHA256
`debd3bc7d43917f0967f0cc1e212fc5c7721c751d3b92bf8f31030d1c96289ad`.
The exact root override admits only `bits-ui@2.20.2`, and the frozen lock records
that payload hash for every peer-specialized instance.

Tasks consumers obtain the authoritative patch assets from the qualified
published Design Core package: `patches/manifest.json`,
`patches/bits-ui@2.20.2.patch` and `patches/README.md`. Final Core intake MUST
verify those actual registry assets against the Tasks root payload and use the
manifest's three installed postimage hashes for consumer graph qualification.
The prepared Core source archive proves the asset layout only; it is not
published-registry acceptance.

The root patch configuration is not inherited by npm consumers of Tasks.
Every consuming host must apply the same version-qualified patch in its own
package-manager root, regenerate its lock, and qualify all affected functional,
interaction and accessibility surfaces. A clean npm metadata/integrity receipt
alone does not qualify an unpatched UI host. Keep the patch until an upstream
release contains every recorded repair and passes each original reproduction
plus the complete affected lanes, then remove the root patch declaration/file and
refresh every affected consumer lock together.

The Visual Delta development dependency intake resolves registry version
`0.1.5` in the frozen lockfile. Existing comparison-only visual review and
explicit baseline approval rules remain in force for the Tasks catalog.

Before requesting fresh npm provenance, release attestation MUST look up the
exact candidate name and version. Only registry HTTP 404 permits signing.
Existing matching package coordinates MUST skip signing for either identical or
different immutable bytes; the publication step MUST still verify the existing
registry artifact, provenance and signatures. Registry errors or malformed
identity metadata MUST fail closed before signing.

The Mira 0.2 maintenance intake changes only the development catalog graph.
Tasks runtime dependencies and every governance, quality, interaction and
accessibility gate remain required. The merged existing-version attestation
recovery remains unchanged and retains exact registry artifact verification.

Registry product imagery for the task-details overview and gallery card MUST
reproduce the current governed capture. A product-media refresh updates only
declared WebP outputs and retains the fixed stories, light/dark variants and
separate Visual Delta baseline-approval boundary.

The Core 0.13 / Mira 0.2 catalog intake uses the published API 0.4.0 and
Workspace 0.4.1 cohort, superseding the historical catalog floors above while
preserving the old API peer line. Workspace 0.3 excludes Core 0.13 and MUST NOT
be coerced with an override or a consumer type cast. Source qualification MAY
use checksum-verified Markdown and Search candidate archives from their owning
Plugins repository in the isolated worker only. That provisional evidence MUST
remain separate from final registry-only acceptance after those independently
versioned packages are published. Manifests, tracked lockfiles, host ownership,
patch provenance and all normal gates remain governed by their existing rules.

The released Markdown 0.2.6 and Search 0.1.10 replace provisional owner archives
for this catalog cohort. Final consumer and release acceptance MUST use the
frozen registry-only graph with no temporary archive projection. Historical
candidate evidence does not authorize publication or replacement of old versions.

Task detail review uses the released Design Core 0.13.2 public Markdown composer.
The specification lanes use the Deno-free spec-validator 0.2.0 release.
Final acceptance uses the frozen registry-only dependency graph.
Tracked dependency manifests and the lockfile retain registry semver ranges.

Live List mutation acceptance waits for both source persistence and matching
rendered Task order before the next action. Full-file layout tokens exclude
compact inline Task notes and preserve their existing folding rail and margins.

Registry bundle externalization MUST intersect the Tasks manifest's declared
shared modules with the published API's public web host map. The Markdown
composer host module MUST be declared explicitly. Archive acceptance MUST open
Comments and render its composer and formatting controls in both cold development
and production hosts before teardown. The generated-import audit remains strict.

API0.6 host compatibility under LN-TASK-001 retains portable public ranges and
qualifies the real published API0.6 development cohort. Source peer admission,
package artifacts, downstream archive intake and final publication remain
separate evidence; this change authorizes no package publication.

LPT-SPEC-024 uses the public SDK recovery option for equivalent Rekor entries.
The existing registry preflight, complete cryptographic verification, exact
subject/workflow identity and protected publication gates remain mandatory.
No provenance output may be saved after recovery or verification failure.

The qualified version-runtime closure MUST bind the Tasks signing helper along
with the release entrypoint. Adoption follows actual whole-recipe evidence;
current-source hosted qualification remains required before merge.

## Shared dependency workflow

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LPT-SPEC-025 | Compatible Core development intake MUST retain public peer contracts and registry coordinates, verify source-owned policy and exact current catalog facts in two managed chapters, and run the independent offline guard in ordinary quality/check lanes outside specification exemptions. Only a forward0.13 patch may change the development pin, matching override and mechanical lock closure. Named audit evidence, the exact prior catalog `Core <old-development-coordinate>` token—whether the existing historical range or pin—to pinned `Core <new>` and the mapped `Core<version>, runtime versions` token MAY receive only guard-derived substitutions; public compatibility evidence, source identity, authority, approval, expiry and all other bytes MUST remain unchanged. Unrelated source/catalog changes MUST fail. |
| LPT-SPEC-026 | Successful existing CI/npm and Pages workflows MAY send a completion hint only through the reviewed immutable coordinator implementation and its matching source policy. Verification MUST precede App minting and final dispatch; candidate code/artifacts/caches, callback self-triggers and inherited secrets MUST remain excluded. Source activation and every audit, functional, publication and ownership gate remain separate.                                                                                                                                                                                                                                                                                                                                                                                                  |

Core0.13.7, runtime versions and public peers remain unchanged; version guarding
retains the reviewed development-coordinate workspace digest.
HIGH admission MUST remain disabled until exact user approval; it ends
November19 at00:00UTC or a fix, whichever comes first.
Existing LOW acceptance and every other gate remain; no approval transfers.

Package preparation builds the Tasks MCP application as a standalone HTML
resource, checks the declared operations against the Tasks catalog, and
includes the resource and its manifest in the published npm artifact.

The tracked registry lock resolves the Tasks MCP App dependencies with the
local package hook disabled, matching the isolated validation worker. Lock
digest references in the expired audit records track the registry lock.

The background-job development host MUST resolve i18next at or above26.3.4
through its released API peer range. Raw production and complete development
audits remain blocking; expired or absent advisories MUST NOT inherit approval.

The 0.4.0 version-only manifest change refreshes inactive graph bindings for
the disabled proposal, expired decision and negative fixture. Original authority,
approval dates, expiry and source identity remain fixed; no authorization is
renewed. The [release binding receipt](../records/2026-11-25-background-release-bindings.md)
retains the original exact failure and retry evidence.

The Tasks development graph resolves the patched Tailwind 4.3.5 cohort,
DOMPurify, glob, minimatch, cross-spawn and ws. Full and production audits
pass with no findings. The source-owned audit policy and its historical
approval records are preserved. The Node 24 version recipe binds the exact
refreshed workspace policy while retaining the existing Changesets runtime.

The native Tasks operation adapter shares the runtime chapter mapping for
Cargo and provider changes. The provider is private and carries no independent
package publication authority.
