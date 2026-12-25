# DEPS-R1 — Re-grounded dependency bins (execution-date schedule)

Stable ID `DEPS-R1`, issue metaphorics/pi-oxidized#117, Phase 1 of the EXT-23
(#23) dependency upgrade policy. Research artifact: **no schedule-affecting
repo edits** — this document re-dates the bins, pins the seven-target lane
recipe by reference, anchors the SBOM baseline, and seeds the per-member
exposure records. The 2026-08-26 schedule is superseded; zero members execute
from remembered values.

| Field | Value |
|---|---|
| Execution date | 2026-08-27 (registry queries timestamped 2026-08-27T14:55–14:58Z) |
| Tree head at re-grounding | `20be789` (reference-refresh `0d65c6a`, SBOM `c4ed50c`) |
| crates.io | `https://crates.io/api/v1/crates/<name>{,/versions}` |
| npm | `https://registry.npmjs.org/<name>` |
| Rust channel | `https://static.rust-lang.org/dist/channel-rust-stable.toml` |
| Advisories | `https://api.osv.dev/v1/query` (aggregates RustSec + GitHub/npm) |

## 1. Re-dated bins (2026-08-27)

Binning rule (EXT-23): same-major patch → **P**; same-major ≥1.0 minor → **M**;
any 0.x minor step, any major step, toolchain channel → **X**.

### Bin P — patch sweep (DEPS-B1, one commit)

| Member | Pinned | 2026-08-26 target | **2026-08-27 latest stable** | Bin verdict |
|---|---|---|---|---|
| futures | 0.3.32 | 0.3.34 | 0.3.34 | P (unchanged) |
| globset | 0.4.19 | 0.4.20 | 0.4.20 | P (unchanged) |
| ignore (crate) | 0.4.30 | 0.4.33 | 0.4.33 | P (unchanged) |
| jiff | 0.2.32 | 0.2.35 | 0.2.35 | P (unchanged) |
| schemars | 1.2.1 | 1.2.2 | 1.2.2 | P (unchanged) |
| serde | 1.0.228 | 1.0.229 | 1.0.229 | P (unchanged) |
| serde_json | 1.0.150 | 1.0.151 | 1.0.151 | P (unchanged) |
| thiserror | 2.0.18 | 2.0.20 | 2.0.20 | P (unchanged) |
| tokio-util | 0.7.18 | 0.7.19 | 0.7.19 | P (unchanged) |
| ignore (npm) | 7.0.5 | 7.0.6 | 7.0.6 | P (unchanged) |

### Bin M — minor sweep (DEPS-B2, one commit)

| Member | Pinned | 2026-08-26 target | **2026-08-27 latest stable** | Bin verdict |
|---|---|---|---|---|
| aws-config | 1.9.0 | 1.11.0 | 1.11.0 | M (unchanged) |
| aws-sdk-bedrockruntime | 1.136.0 | 1.142.0 | 1.142.0 | M (unchanged) |
| google-cloud-auth | 1.14.0 | 1.15.0 | **1.16.0** | **M (re-targeted; 1.15→1.16 is a same-major minor)** |
| tokio | 1.52.4 | 1.53.1 | **1.53.3** | **M (re-targeted; 1.53.1→1.53.3 is a same-major patch inside the binned 1.53 line, RUSTSEC-2026-0386)** |
| uuid | 1.24.0 | 1.25.0 | **1.26.0** | **M (re-targeted; 1.25→1.26 is a same-major minor)** |
| @types/bun (npm) | 1.3.9 | 1.4.0 | 1.4.0 | M (unchanged) |
| typebox (npm) | 1.1.38 | 1.3.19 | 1.3.19 | M (unchanged) |

### Bin X — majors, one dependency per commit (DEPS-X1/X2/X3)

| Member | Pinned | 2026-08-26 target | **2026-08-27 latest stable** | Bin verdict |
|---|---|---|---|---|
| base64 | 0.22.1 | 0.23.1 | 0.23.1 | X (unchanged) |
| serde-saphyr | 0.0.29 | 1.1.0 | 1.1.0 | X (unchanged) |
| typescript (npm) | 5.9.3 | 7.0.2 | 7.0.2 | X (unchanged) |

### Toolchain unit (DEPS-T1)

| Member | Pinned | Policy floor | **2026-08-27 stable channel** |
|---|---|---|---|
| rust-toolchain | 1.97.1 | [compatibility.md § Engine Floors, Rust row](compatibility.md#engine-floors) | **stable channel at that row's floor version** (`88d9e12ae 2026-08-18`, channel date 2026-08-20) |

`rust-std` publishes both musl triples on the channel version matching the Rust floor registered in [compatibility.md § Engine Floors](compatibility.md#engine-floors)
(`x86_64-unknown-linux-musl`, `aarch64-unknown-linux-musl`: `available = true`),
so the EXT-26 musl legs stay provisionable on the re-grounded toolchain.

**Moved-member ledger (August re-grounding):** two members moved since
2026-08-26 — `google-cloud-auth` 1.15.0→1.16.0 and `uuid` 1.25.0→1.26.0 —
both same-major minor steps, both re-binned to (remain in) Bin M with
re-dated targets. A third member moved on 2026-11-28: `tokio` 1.53.1→1.53.3,
a same-major patch inside the binned 1.53 line diverted out-of-band by
RUSTSEC-2026-0386 (remediation commit `3f39dcb`), remaining in Bin M with a
re-dated target. Two further members moved on 2026-12-24: `serde`
1.0.229→1.0.230 and `serde_json` 1.0.151→1.0.157, both same-major patch steps
inside their binned lines diverted out-of-band by the December yank/advisory
records below; both remain in Bin P with re-dated targets. Transitive
`pin-project-lite` 0.2.17→0.2.19 moved in the same remediation but is not a
scheduled bin member.
No member crossed a bin boundary; no member dropped or was added. npm `jiti`
2.7.0 (direct runtime pin, not a bin member) is already at latest.

## 2. Yank and advisory state (August: zero diversions; November and December diversions recorded below)

- **Yanked versions:** none. Every scheduled target version is `yanked = false`
  on crates.io (per-version check, not the crate summary); npm has no yank
  mechanism and no scheduled target carries a `deprecated` flag.
- **Active advisories:** zero. OSV queries (2026-08-27T14:55–14:58Z) over the
  **from** version (20 queries) and the **to** version (20 queries) of every
  scheduled member returned 0 vulnerabilities each — including the two
  re-targeted members' new targets (`google-cloud-auth@1.16.0`, `uuid@1.26.0`).
- **Diversion ledger (August snapshot):** empty. No member diverted to the
  DEPS-R2 out-of-band CVE/yank path; there is no Class S/E divergence verdict
  to record. The two syntect-transitive deny.toml ignores
  (RUSTSEC-2025-0141, RUSTSEC-2024-0320) are out of bin scope and remain
  governed by DEPS-R3; the scheduled member set does not touch them.
- **Diversion ledger (November addendum, 2026-11-28):** `tokio` 1.53.1→1.53.3
  diverted out of band by RUSTSEC-2026-0386 (remediation commit `3f39dcb`).
  Verdict ledger row `| 13c44baca218 | 2026-11-28 | crate:tokio | S |
  E1:fail E2:pass E3:fail E4:pass |` with its record entry. The syntect
  ignores above stay out of bin scope under DEPS-R3.
- **Out-of-band tokio advisory state (2026-11-28; not part of the August
  snapshot above):** OSV queries for the scheduled pair return 1
  vulnerability for `tokio@1.53.1` (RUSTSEC-2026-0386, `AsyncFd::new` and
  related constructors violate I/O safety) and 0 for `tokio@1.53.3`.
  Neither version is yanked. Gates run on the remediation: `cargo deny
  check` (advisories ok), `cargo clippy --workspace --all-targets
  --locked -- -D warnings` (exit 0), `cargo test --workspace
  --all-targets --no-fail-fast --locked` (passed in the Release
  Verification run 46174053305 on the sweep head; a local run on a
  loaded host failed one load-sensitive test that passes in isolation),
  `bun test scripts`,
  `bun run verify:sbom` (DEPENDENCY_SBOM_OK),
  `bun run verify:dependency-exposure self-check`
  (DEPENDENCY_EXPOSURE_OK); full per-commit evidence in the lane report.
- **Diversion ledger (December addendum, 2026-12-24):** `serde`
  1.0.229→1.0.230 diverted out of band because 1.0.229 was yanked
  (remediation commit `e276e1a`; the equivalent earlier commit
  `9234ca3` was superseded during the branch rebuild and is not an ancestor
  of integrated main); `serde_json` 1.0.151→1.0.157 diverted out of band by
  RUSTSEC-2026-0649, RUSTSEC-2026-0650 and RUSTSEC-2026-0659 (remediation
  commit `65be497`). Transitive `pin-project-lite` 0.2.17→0.2.19 moved in
  merge-resolution commit `dd0958b` because 0.2.17/0.2.18 were yanked; it is
  not a scheduled bin member, but the lockfile input is recorded with the
  remediation. Verdict ledger rows `| f27ecbd93a71 | 2026-12-24 |
  crate:serde | S | E1:fail E2:pass E3:fail E4:pass |`,
  `| f27ecbd93a71 | 2026-12-24 | crate:serde_json | S |
  E1:fail E2:pass E3:fail E4:pass |`, and `| f27ecbd93a71 | 2026-12-24 |
  crate:pin-project-lite | S | E1:fail E2:pass E3:fail E4:pass |` with their
  shared record entry. Because neither parent of `dd0958b` contained
  pin-project-lite 0.2.19, that merge resolution is itself part of the
  dependency remediation, not merely a textual conflict resolution.
- **Out-of-band serde/serde_json/pin-project-lite advisory state
  (2026-12-24; not part of the August snapshot above):** crates.io marks
  serde/serde_core/serde_derive 1.0.229 and pin-project-lite 0.2.17/0.2.18
  yanked; serde 1.0.230 and pin-project-lite 0.2.19 are not yanked. OSV
  returns zero vulnerabilities for serde 1.0.229/1.0.230 and pin-project-lite
  0.2.17/0.2.19; it returns the three named advisories for serde_json
  1.0.151 and zero for 1.0.157. Gates run: `cargo deny check` (advisories,
  bans, licenses and sources ok), `bun run verify:dependency-exposure
  self-check` (`DEPENDENCY_EXPOSURE_OK`), `bun run verify:sbom`
  (`DEPENDENCY_SBOM_OK`), and the workflow lanes. Exact integrated-main run
  51620241724 on `f27ecbd` passed six of seven build targets and every
  compatibility lane, but failed `x86_64-apple-darwin` because Bun's Rosetta
  AVX startup diagnostic polluted strict stderr assertions. Descendant run
  51629162090 on `8aecd0c` (`f27ecbd` plus only the stderr-isolation harness
  repair) passed all seven build targets and all compatibility lanes; its
  performance artifact reports `pass: true` with zero blockers. This is
  descendant-head evidence, not a claim that the exact-head run was green.
  Production npm advisory evidence was re-scanned by traversing only the
  three surfaces' `dependencies` plus transitive
  `dependencies`/`optionalDependencies` in `bun.lock`: OSV returned zero
  vulnerabilities for all 31 registry packages in that production closure.
- The deny.toml tripwire (`unused-ignored-advisory = "deny"`,
  `yanked = "deny"`) re-proves both facts mechanically at every epoch
  post-audit (`cargo deny check`), so this section is re-verified — not
  remembered — at each epoch boundary.

## 3. Seven-target post-audit lane recipe (pinned by reference)

The universal post-audit lane is **defined by EXT-26 (issue #26, landed)** and
consumed read-only here — never re-implemented:

- **Targets:** `scripts/release/targets.ts` `RUST_TARGETS` (seven triples,
  REL-T1) — the five build/test triples `x86_64-unknown-linux-gnu`,
  `aarch64-unknown-linux-gnu`, `x86_64-apple-darwin`, `aarch64-apple-darwin`,
  `x86_64-pc-windows-msvc`, plus per-musl-artifact proof on
  `x86_64-unknown-linux-musl` and `aarch64-unknown-linux-musl`.
- **Musl artifact proofs (four axes, per EXT-26):** host-native artifact
  execution from the unpacked archive; static-link/unpack/integrity gates
  (zero `readelf -d` NEEDED, `ldd` "not a dynamic executable", ELF whitelist,
  pass1/pass2 checksum diff); compiled-host JSONL handshake smoke (protocol
  v1 / compatibility version per the `COMPATIBILITY_VERSION` row of
  [compatibility.md § Protocol and Compatibility Versions](compatibility.md#protocol-and-compatibility-versions));
  bundled-Bun-fallback JSONL smoke. Musl legs
  carry zero interaction claims; QEMU is a labeled contingency only.
- **Runner topology and evidence rules:** EXT-26's binding five-Tier-N table
  with resolved-image-version evidence fields.
- **Per-epoch gate:** the DEPS-R2 exposure checker
  (`scripts/verification/dependency-exposure.ts`) decides Class S/E per
  change; scheduled epoch members always run the full lane (no pre-approved
  exemptions, EXT-23).

**Epoch-start gate status:** REL-T4 (#108) landed the seven-leg workflow matrix.
All five build/test triples and both musl artifact-proof legs now run in
`.github/workflows/release-verification.yml`; the EXT-23 Phase 1 prerequisite
is satisfied.

## 4. SBOM baseline (the per-epoch diff anchor)

- Fixture (historical seed, not a re-asserted current capture): `scripts/verification/fixtures/deps-r1-sbom-baseline.json`
  (schema `pi.deps.sbom.v1`, captured 2026-08-27 against the clean tree at
  `20be789`, content sha256 `7a54b9d2bfe2…`).
  The 2026-08-28 re-anchor `849122647411` with content sha256 `c62a6c51aeb2…` is likewise historical; DEPS-R2
  owns the successor ledger. No staged re-capture is claimed here; the owning tool regenerates the fixture after integration.
- **Tooling (historical seed counts):** `scripts/verification/deps-sbom.ts` (`verify:sbom`). Content at the seed = 499 locked Rust packages (48 direct pins, license + direct/dev-only edge position each), toolchain channel + CI pin, three package.json surfaces, both bun.lock files of record (322 + 320 resolutions), the bundled Bun runtime pinned by the `BUN_RUNTIME_VERSION` row of [compatibility.md § Runtime and Release Constants](compatibility.md#runtime-and-release-constants) plus its seven sha256 asset pins, seven release targets.
- Rust package `source` is authoritative: `workspace` for workspace members, `path` for non-member local-path packages (e.g. approved vendored crates wired through `[patch.crates-io]`), and `registry` for all other external sources. The classifier uses cargo metadata's per-package `source` field, not merely workspace membership, so a patched path crate is never misreported as registry.
- `SbomContent.rust.vendorPins` is an optional, omit-when-empty list of `{path, sha256}` file pins for every tracked vendored source / manifest / provenance / license file. A vendored source byte change alters the SBOM digest; the field is absent when no vendored crate is tracked. Vendored coverage is the frozen six-scope `VENDOR_SCOPES` set — `vendor/*/Cargo.toml`, `vendor/*/Cargo.toml.orig`, `vendor/*/LICENSE`, `vendor/*/.cargo_vcs_info.json`, `vendor/*/VENDORED.txt`, `vendor/*/src/**` — where the trailing `**` is required because a Git pathspec wildcard matches the whole path with no implicit directory recursion (`vendor/*/src` matches only the directory entry); crate-local `target/` and `Cargo.lock` stay out of scope as unindexed build residue that is never pinned.
- Every epoch post-audit regenerates (`capture`) and diffs against this
  baseline; `verify` fails closed on drift (license/provenance/version
  movement). 8-test suite `deps-sbom.test.ts` pins the digest chain,
  live-tree anchor, determinism, and drift sensitivity.
- **Reference-refresh law applies:** any commit changing an SBOM input
  (manifest, lockfile, surface, toolchain/CI pin, asset pins, vendored pins) refreshes the
  baseline in the same commit — a red verify means "refresh", never "skip".
- **Committed default is unchanged.** `bun run scripts/verification/deps-sbom.ts capture [--out <file>]` refuses any staged or unstaged dirt over the declared relevant inputs and preserves the existing output. There is no `--allow-dirty-inputs` alias. Committed captures use the private `scripts/verification/capture-inputs.ts` helper for pre/post/publication stability but record no staged provenance. `verify [--snapshot <file>]` takes no `--staged-inputs`; unknown, repeated, or malformed capture flags, a missing `--out` value, a value beginning with another flag, and `--staged-inputs` on `verify` are usage errors before any producer or output mutation.
- **Explicit staged mode (after integration).** `bun run scripts/verification/deps-sbom.ts capture --staged-inputs [--out <file>]` captures only after the helper (`beginStagedInputCapture`, `parseStagedInputProvenance`, `assertCaptureOutputPathsDisjoint`) proves every declared relevant input is an ordinary indexed file with identical raw working bytes. Relevant unstaged content or mode changes, untracked files including ignored-but-untracked files, empty intent-to-add, unmerged entries, symlinks, gitlinks, and skip-worktree or assume-unchanged states all refuse; unrelated staged, unstaged, or untracked changes are ignored. A clean index is legal under this explicit mode for an idempotent refresh; a staged deletion is represented by absence from the inventory (a deleted required manifest then fails the producer normal missing-input check) and a staged rename is legal when the producer can still discover its inputs. Raw-byte equality follows `.gitattributes` (LF-forced, fixtures `-text`); the helper performs no filter, normalization, or object write. The worktree must have an existing commit (detached `HEAD` is valid); repository or index redirection environment variables are rejected rather than captured silently, and both sha1 and sha256 object formats are accepted with case and width checks.
- **Provenance, honestly labelled.** Staged captures add optional `stagedInputProvenance` (`schema: pi.deps.staged-inputs.v1`, `mode: staged`, `baseHead` set to the real current `HEAD` commit, `objectFormat: sha1|sha256`, nonempty sorted `pathspecs`, nonempty sorted `entries` of `{path, mode: 100644|100755, blob}` with each entry inside the declared scope) and set `captureHead` equal to that `baseHead`. `captureHead` names the real parent commit, never the uncommitted result, and is never rewritten to the eventual commit ID. Parsing is offline structural validation; historical objects need not exist locally and `baseHead` need not equal the current `HEAD` for parsing, and malformed stored data is never reordered into validity. When the property is absent, legacy committed behavior is preserved; when present, loaders parse it strictly, require the enclosing `captureHead` to exist and equal `baseHead`, and never fall back to committed mode on null, malformed, or unknown metadata. Schema stays `pi.deps.sbom.v1`, `contentSha256` stays a content-only digest, and provenance is recorded information, not a signature or attestation.
- **Same-green-commit sequence.** Stage only the intended relevant sources (plus the approved dependency and its actual first callsite), run the owning staged captures, stage only the tool-reported generated files, run the gates, then commit together. Generated destinations live outside both input scopes and captures stage nothing. When inputs change after capture, recapture the affected snapshots. This is the supported refresh path without a temporary commit, fake commit ID, expanded dirty exception, install, or manual fixture editing; no intermediate red commit is authorized.
- **Atomic publication, bounded guarantee.** Content is captured in memory, rechecked immediately after capture, serialized and validated, then installed through one atomic file replacement (unique exclusive temporary file in the destination directory, rechecked immediately before `renameSync` over the canonical path; the canonical file is never truncated in place). The pre/post reader with identity and time observations catches ordinary edit-restore races, but it does not prove absence of every adversarial ABA rewrite and is not a global filesystem transaction; no locking, watchers, retries, or transaction framework is claimed. A detected relevant worktree, index, or `HEAD` race stops capture and leaves the old output intact; rerun only when stable. The provenance claim covers exactly the declared indexed inventory; it does not cover ignored `.references`, `node_modules`, hydrated provider catalogs, Cargo home or cache, out-of-repo config, or tool executables and environment.

## 5. License re-verification of all direct pins

`cargo deny check licenses` semantics (OR-satisfaction against the deny.toml
allowlist) hold for every direct pin, re-verified at execution date from the
live registries:

- **48 Rust direct external pins** (via `cargo metadata --locked` at `20be789`):
  all license expressions are OR-composites of allowlisted atoms —
  `MIT`, `Apache-2.0`, `Unlicense` (and `rustix`'s
  `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT`, satisfied by its
  allowlisted OR branches). Full table in the SBOM fixture
  (`content.rust.packages[direct=true].license`).
- **Scheduled targets' licenses (live, from-version → to-version):** all
  unchanged across every scheduled pair — e.g. serde `MIT OR Apache-2.0`,
  jiff/globset/ignore/memchr `Unlicense OR MIT`, aws-* / google-cloud-auth
  `Apache-2.0`, schemars/tokio-util `MIT`; npm: ignore/typebox/@types/bun
  `MIT`, typescript `Apache-2.0`. Zero license drift among scheduled pairs.
- **npm direct from-version pins at this re-verification date:** ignore 7.0.5,
  @types/bun 1.3.9, typescript 5.9.3, typebox 1.1.38, jiti 2.7.0 (latest, MIT)
  — all allowlisted. `file:` workspace deps are local MIT sources, not
  registry pins. DEPS-R2 records the successor target versions.

## 6. Exposure-record seed (invariant ledger)

Checker: `bun run verify:dependency-exposure classify --subject <s> --reference
scripts/verification/fixtures/dependency-exposure/reference --emit-ledger-row`,
run on the **refreshed** canonical reference (capture head `20be789`, see §7);
following the verdict-ledger convention for sanity rows, the `head` column cites
the reference capture head. The refreshed reference landed as commit `0d65c6a`.
Per-change verdicts; rows below are the seed, not permanent labels.
The current exposure reference is the DOC-F final-tree re-anchor at
`eb91d6b1d4fa` (2026-08-29); its metafile projection contains 2,491 inputs.
The rows below remain the dated seed ledger.

| head | date | subject | class | checks |
|---|---|---|---|---|
| 20be789e | 2026-08-27 | crate:futures | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:globset | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:ignore | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:jiff | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:schemars | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:serde | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:serde_json | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:thiserror | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:tokio-util | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:aws-config | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:aws-sdk-bedrockruntime | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:google-cloud-auth | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:tokio | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:uuid | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:base64 | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | crate:serde-saphyr | S | E1:fail E2:pass E3:fail E4:pass |
| 20be789e | 2026-08-27 | npm:ignore | S | E1:fail E2:fail E3:pass E4:pass |
| 20be789e | 2026-08-27 | npm:@types/bun | E | E1:pass E2:pass E3:pass E4:pass |
| 20be789e | 2026-08-27 | npm:typebox | S | E1:fail E2:fail E3:pass E4:pass |
| 20be789e | 2026-08-27 | npm:typescript | E | E1:pass E2:pass E3:pass E4:pass |
| 20be789e | 2026-08-27 | tool:rust-toolchain | S | E1:pass E2:pass E3:fail E4:fail |
| 0348ecf0 | 2026-08-28 | npm:typebox | S | E1:fail E2:fail E3:pass E4:pass |
| 0348ecf0 | 2026-08-28 | npm:@types/bun | E | E1:pass E2:pass E3:pass E4:pass |
| 5e28ac5d | 2026-08-28 | crate:base64 | S | E1:fail E2:pass E3:fail E4:pass |
| 7f325058 | 2026-08-28 | crate:serde-saphyr | S | E1:fail E2:pass E3:fail E4:pass |

Reading: every crate member links into the shipped `pi` binary on non-dev
edges (E3 fail) → Class S. `npm:ignore` sits in the root `dependencies`
production field and bundles into the sidecar → S. `@types/bun` and
`typescript` currently carry complete E1–E4 bundles (dev-only, unbundled) —
**recorded, not exercised**: per EXT-23, zero scheduled epoch member is
pre-classified exempt, so both keep their full seven-target gates in Bin M /
Bin X respectively. The toolchain produces shipped bytes → S, and DEPS-T1's
bump carries the seven-target lane plus its own generated-doc commit.

## 7. Landing notes

- **Exposure reference refresh (commit `0d65c6a`):** commits after DEPS-R2's
  `b90362dc` capture (par-math's `pi-tui->pi-bench-alloc` edge; tui-v6 era
  extension-host `src/host.ts`, `src/lean-runner.ts`, `src/virtual-modules.ts`
  drift) had left the checked-in reference stale and the self-check red
  (`npm:@types/bun` decided S fail-closed). Refreshed per the runbook §5
  reference-refresh law: capture on the clean tree (2493 metafile inputs,
  unchanged count), self-check green, 33/33 checker tests pass. The §6 seed
  rows were emitted against the refreshed reference.
- **Pre-existing tsc noise:** `bun run check` reports errors in
  `scripts/verification/xc-matrix.ts` (lines 94/98) at this head — untouched
  by DEPS-R1, owned elsewhere; `deps-sbom.*` files are clean under the same
  check.
- **Residual drift for the next cadence:** this schedule is dated 2026-08-27;
  DEPS-B1 re-verifies its own members at epoch start per EXT-23 rule 1.
