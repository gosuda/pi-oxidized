# DEPS-R2 verdict ledger

Per-change record of every shipped-exposure classification made under the DEPS-R2
remediation runbook (`docs/DEPS-R2-remediation-runbook.md`, issue #128). This is the
DEPS-R2 view of the campaign's invariant ledger required by EXT-23: every shipped-input
change commit carries either seven-target evidence or a complete E1–E4 exemption bundle,
and the corresponding row here is the citation. Verdicts are **per change** — no package
carries a permanent class label; a package reclassified after a runtime import or field
move immediately takes its new verdict.

## Row format

Rows are emitted by the checker itself and pasted verbatim:

```
bun run verify:dependency-exposure classify --subject <kind:name> \
  --reference scripts/verification/fixtures/dependency-exposure/reference --emit-ledger-row
```

| Column | Meaning |
|---|---|
| `head` | Commit the classification ran against. For sanity rows this is the reference capture head (the classification describes the captured baseline); for live remediation rows, the post-fix commit the verdict was recorded on. |
| `date` | Reference capture date (the baseline the verdict was decided against). |
| `subject` | `npm:<name>` / `crate:<name>` / `tool:rust-toolchain\|bun-runtime\|bun-bundler`. |
| `class` | `S` (full seven-target post-audit) or `E` (complete E1–E4 bundle; only the lane is skippable). |
| `checks` | `E1..E4` statuses; any `fail` **or** `undecidable` forces `S`. |

Every live row must be accompanied by an entry in the records list below (advisory/yank
citation, gates actually run, commit SHA of the remediation). A row without its record
entry is an audit failure at DEPS-D1.

## Ledger

| head | date | subject | class | checks |
|---|---|---|---|---|
| 5d38f441ac1f | 2026-12-22 | crate:ctutils | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:libsqlite3-sys | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:pin-utils | S | E1:fail E2:pass E3:pass E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:pulldown-cmark | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:rustix | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:rustls-webpki | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:serde_json | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:tokio | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:url | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:webpki-roots | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:zstd | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:zstd-safe | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:zstd-sys | S | E1:fail E2:pass E3:fail E4:pass |
| 5d38f441ac1f | 2026-12-22 | crate:pin-project-lite | S | E1:fail E2:pass E3:fail E4:pass |
| a8896826f4b0 | 2026-09-05 | npm:typebox | S | E1:fail E2:fail E3:pass E4:pass |
| a8896826f4b0 | 2026-09-05 | npm:@types/bun | E | E1:pass E2:pass E3:pass E4:pass |
| a8896826f4b0 | 2026-09-05 | tool:bun-runtime | S | E1:pass E2:fail E3:fail E4:fail |
| 13c44baca218 | 2026-11-28 | crate:tokio | S | E1:fail E2:pass E3:fail E4:pass |
| f27ecbd93a71 | 2026-12-24 | crate:serde | S | E1:fail E2:pass E3:fail E4:pass |
| f27ecbd93a71 | 2026-12-24 | crate:serde_json | S | E1:fail E2:pass E3:fail E4:pass |
| f27ecbd93a71 | 2026-12-24 | crate:pin-project-lite | S | E1:fail E2:pass E3:fail E4:pass |

## Records
- **5d38f441ac1f / cargo CVE-yank remediation batch (2026-12-22) — live remediation, 14 crate rows.** The pre-remediation `cargo deny` scan reported: `ctutils` RUSTSEC-2026-0385; `libsqlite3-sys` RUSTSEC-2026-0459; `pin-utils` RUSTSEC-2026-0441; `pulldown-cmark` RUSTSEC-2026-0414/0433; `rustix` RUSTSEC-2026-0486; `rustls-webpki` RUSTSEC-2026-0382; `serde_json` RUSTSEC-2026-0649/0650/0659; `tokio` RUSTSEC-2026-0386; `url` RUSTSEC-2026-0592; `webpki-roots` RUSTSEC-2026-0381; `zstd` RUSTSEC-2026-0391; `zstd-safe` RUSTSEC-2026-0398/0403; `zstd-sys` RUSTSEC-2026-0410; and yanked `pin-project-lite` 0.2.17. Atomic remediation commit `5d38f441ac1f05340503fa1d083e8e5e1e9df20e` moved the affected graph to `ctutils` 0.4.9, `libsqlite3-sys` 0.41.0, `pin-utils` removed, `pulldown-cmark` 0.13.6, `rustix` 1.1.7, `rustls-webpki` 0.103.17, `serde_json` 1.0.157, `tokio` 1.55.0, `url` 2.5.9, `webpki-roots` 0.26.11/1.0.12, `zstd` 0.13.6, `zstd-safe` 7.4.2, `zstd-sys` 2.2.0+zstd.1.6.0, and `pin-project-lite` 0.2.19, with `Cargo.lock` and the SBOM/reference refreshes in the same commit. The checker classified each subject against the pre-change staged reference captured under `/tmp/pi-pre-reference`: 14/14 invocations exited 0, emitted `DEPENDENCY_EXPOSURE_OK`, and decided Class S (rows above). Gates run: dependency-exposure self-check green; `verify:sbom` green against refreshed baseline captureHead `0cc70bb2`; scripts TypeScript check and scripts tests green in hosted CI; Rust fmt, clippy `--locked -D warnings`, workspace tests, vendored crossterm tests, fixture freshness, documentation-evidence ledger, and `cargo deny check` green in the x86_64 Linux release job; Bun production advisory scans clean on root (31 packages), `packages/extension-host` (30 packages), and `packages/pi-tui-protocol` (0 packages). Performance evidence from the hosted compatibility-performance artifact has `pass: true` and zero blockers. Full seven-target proof: workflow run [51140809672](https://github.com/gosuda/pi-oxidized/actions/runs/51140809672) at `d00bfddf3009c38f1f4d386cfd7fa1268c5fb207` completed successfully with every Build & Verify leg green — `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu`, `x86_64-apple-darwin`, `aarch64-apple-darwin`, `x86_64-pc-windows-msvc`, and both musl legs — plus all compatibility-matrix shards green. The x86 macOS leg additionally validates the workflow-pinned Bun `--cpu=x64` dependency-resolution repair locally reproduced before dispatch.

- **f27ecbd93a71 / serde 1.0.229→1.0.230, serde_json 1.0.151→1.0.157, and pin-project-lite 0.2.17→0.2.19 out-of-band remediation (2026-12-24) — three live remediation rows, Class S.** crates.io marks serde/serde_core/serde_derive 1.0.229 and pin-project-lite 0.2.17/0.2.18 yanked; serde 1.0.230 and pin-project-lite 0.2.19 are not yanked, and OSV returns zero vulnerabilities for serde 1.0.229/1.0.230 and pin-project-lite 0.2.17/0.2.19. serde_json 1.0.151 is not yanked but is affected by RUSTSEC-2026-0649 (`RawValue` deserialization from a map skips JSON validation), RUSTSEC-2026-0650 (untrusted input can bypass the nesting limit and overflow the stack), and RUSTSEC-2026-0659 (boolean map-key deserialization can produce undefined behavior); OSV returns zero vulnerabilities for serde_json 1.0.157. Remediation commits: serde's exact direct pin moved in `e276e1a` (the equivalent earlier commit `9234ca3` was superseded during the branch rebuild and is not an ancestor of integrated main), serde_json's exact direct pin moved in `65be497`, and pin-project-lite's transitive lock entry moved in merge-resolution commit `dd0958b`; `19b9584` recaptured the dependency-exposure reference and SBOM baseline after the merged input set, and `55a3a74`/#208 integrated them before `f27ecbd`. Because neither parent of `dd0958b` contained pin-project-lite 0.2.19, that merge resolution is itself part of the dependency remediation, not merely a textual conflict resolution. Classified S on the current reference: non-dev graph edges into the shipped `pi` binary (E1 fail) and linked into it (E3 fail); no bundler surface (E2 pass), no archive staging (E4 pass). Gates run: `cargo deny check` (advisories, bans, licenses and sources ok), `bun run verify:dependency-exposure self-check` (`DEPENDENCY_EXPOSURE_OK`), `bun run verify:sbom` (`DEPENDENCY_SBOM_OK`), plus the workflow's Rust, TypeScript, host, product, release, unit and performance lanes. Exact integrated-main run 51620241724 on `f27ecbd` passed six of seven build targets and every compatibility lane, but failed `x86_64-apple-darwin` because Bun's Rosetta AVX startup diagnostic polluted strict stderr assertions. Descendant run 51629162090 on `8aecd0c` (`f27ecbd` plus only the stderr-isolation harness repair) passed all seven build targets and all compatibility lanes; its performance artifact reports `pass: true` with zero blockers. This is descendant-head evidence, not a claim that the exact-head run was green. Production npm advisory evidence was re-scanned by traversing only the three surfaces' `dependencies` plus transitive `dependencies`/`optionalDependencies` in `bun.lock`: 31 registry packages (`@earendil-works/chord` 0.85.1, ignore 7.0.6, jiti 2.7.0, typebox 1.3.19, esbuild 0.28.1 and its 26 optional platform packages), plus the local workspace/file package `@earendil-works/pi-tui-protocol`, which has no registry version. OSV returned zero vulnerabilities for all 31 registry packages. The full workspace `bun audit` still reports development/reference dependency advisories; those packages are outside the production closure and were not part of this Rust remediation.

- **13c44baca218 / tokio 1.53.1→1.53.3 out-of-band remediation (2026-11-28) — live remediation row, Class S.** RUSTSEC-2026-0386 (`AsyncFd::new` and related constructors violate I/O safety) fixed by the advisory sweep commit `3f39dcb` (tokio `=1.53.1` → `=1.53.3` in pi, pi-agent, pi-ai, pi-ext and pi-tui); OSV returns 1 vulnerability for `tokio@1.53.1` and 0 for `tokio@1.53.3`, and neither version is yanked. Classified S on the refreshed canonical reference: non-dev graph edges into the shipped `pi` binary (E1 fail: aws-config, aws-smithy-*, axum, google-cloud-*, h2, hyper-*, and the workspace crates) and linked into it (E3 fail); no bundler surface (E2 pass), no archive staging (E4 pass). Gates run on the remediation: `cargo deny check` (advisories ok), `cargo clippy --workspace --all-targets --locked -- -D warnings` (exit 0), `cargo test --workspace --all-targets --no-fail-fast --locked` (passed in the Release Verification run 46174053305 on the sweep head; a local run on a loaded host failed one load-sensitive test that passes in isolation), `bun test scripts`, `bun run verify:sbom` (`DEPENDENCY_SBOM_OK`), `bun run verify:dependency-exposure self-check` (`DEPENDENCY_EXPOSURE_OK`); per-commit evidence in the sweep lane report.

- **a8896826f4b0 / platform-fix re-capture (2026-09-05) — sanity rows re-decided, not new verdicts.** The CI platform batch (repo-wide LF pin, posix surface paths, exec-bit host gate in `stage.ts`) changed an authority module, invalidating the bundle pin by design; every non-musl leg failed the self-check on authority drift. Mechanical regeneration at `a889682` captured 2,451 metafile inputs with captureHead `a8896826f4b0`; all three classes stayed unchanged. `verify:dependency-exposure` 33/33 green.

- **ab1a3524f876 / witness-accuracy re-capture (2026-09-05) — sanity rows re-decided, not new verdicts.** The `cc0181b` record named a captureHead that cannot reproduce its own bundle: the tmpdir staging change landed in `2be7ca2` while the capture ran with the script dirty, and the capture tool did not count itself as a relevant pathspec so its own assert let it pass. The tool now lists its own path, and mechanical regeneration at `ab1a352` captured 2,451 metafile inputs (zero `providers/data/` paths, no staging residue) with captureHead `ab1a3524f876`; all three classes stayed unchanged. `verify:dependency-exposure` 33/33 green. Superseded same-day by the platform-fix re-capture above, whose head carries the CI platform batch.

- **cc0181bc46b4 / staging-hygiene re-capture (2026-09-05) — sanity rows re-decided, not new verdicts.** Council review found the `9d67f0e` bundle pinned the author's absolute checkout path in its argv (in-repo `.capture-staging`) and a use-after-head rows/bundle mismatch. The capture now stages under the OS temp dir, leaving no residue and no checkout path in the bundle; mechanical regeneration captured 2,451 metafile inputs with captureHead `cc0181bc46b4`; all three classes stayed unchanged. `verify:dependency-exposure` 33/33 green. Superseded same-day by the witness-accuracy re-capture above, whose captureHead names the head that actually contains the staging change.

- **9d67f0eff96d / hydrated-data exclusion re-anchor (2026-09-05) — sanity rows re-decided, not new verdicts.** The checked-in reference (last captured at `2c944d965b96`) pinned live-hydrated catalog JSON under the reference data dir (gitignored upstream, rewritten wholesale by any hydration); `openrouter.json` drifted twice in one session and the fail-closed self-check emitted E2-undecidable for `npm:@types/bun`, forcing Class S — a stale-pin artifact, not a real classification. Durable fix per the G3 open item: the capture now skips the generated data dir (same doctrine as the existing `.manifest.json` carve-out; model-list data carries no exposure signal), then mechanical regeneration captured 2,451 metafile inputs (bundle captureHead `cd80b8d`; rows re-emitted at `9d67f0eff96d`); all three classes stayed unchanged. `verify:dependency-exposure` 33/33 green, SBOM baseline green (no drift). Superseded same-day by the staging-hygiene re-capture below, which also moved capture staging out of the repo tree.

- **2c944d965b96 / reference re-anchor (2026-09-03) — sanity rows re-decided, not new verdicts.** The checked-in reference (last captured at `eb91d6b1d4fa`) trailed the current tree: the metafile projection pinned `openrouter.json` at sha `a9a1e3cf…` but the file on disk hashes `f370fd84…`. The fail-closed self-check emitted E2-undecidable for `npm:@types/bun` (stale metafile input), which the verdict algebra forces to Class S — this was a stale-reference artifact, not a real classification. Mechanical regeneration captured 2,490 metafile inputs at `2c944d965b96`; all three classes stayed unchanged. SBOM baseline `verify:sbom` green (no drift).

- **eb91d6b1d4fa / DOC-F final-tree re-ground (2026-08-29) — sanity rows
  re-decided, not new verdicts.** The final parity and performance work added a
  benchmark manifest edge after DEPS-D1 and restored the canonical reference
  checkout. The fail-closed self-check rejected the stale projection.
  Mechanical regeneration captured 2,491 metafile inputs at `eb91d6b1d4fa`;
  all three classes stayed unchanged.

- **849122647411 / DEPS-D1 closing re-ground (2026-08-28) — sanity rows re-decided, not new verdicts.** The
  DEPS-D1 closing git-log audit found the checked-in reference (last captured at `7f325058`) trailing the
  post-Bin-M shipped-input commits (`4ee9916` serde-rc, `75996e1` toolchain
  re-pin to the Rust floor registered in [compatibility.md § Engine Floors](compatibility.md#engine-floors)): the fail-closed checker
  classified every npm subject Class S on rust-input drift and the checked-in self-check went red — the
  reference-refresh-law state (`DEPS-R2-remediation-runbook.md` §5), resolved by mechanical regeneration
  (`16d2ad9`), never by widening the gate. The three anchor rows above were re-emitted by the checker at
  capture head 8491226 (2491 metafile inputs); classes are identical to the b90362dc-era rows. SBOM baseline
  re-anchored in the same closing pass (`80ac57f`; delta = exactly the toolchain channel re-pin).

- **b90362dc / npm:typebox — sanity, not a remediation.** Known-member anchor from the
  checker `self-check` at DEPS-R2 landing: production-field position
  (`packages/extension-host/package.json` `dependencies`, pre and post) and bundled into
  the shipped sidecar (metafile inputs under `.references/pi-2.0/node_modules/typebox/`).
  Any future typebox remediation is Class S: full seven-target lane including both musl
  per-artifact proofs.
- **b90362dc / npm:@types/bun — sanity, its recorded verdict.** Complete E1–E4 bundle:
  devDependencies-only across all three surfaces, zero of the 2493 metafile inputs, no
  shipped-byte-producing invocation, none of the staged inputs. A future @types/bun bump
  may skip only the seven-target lane; lockfile law, advisory scans, and SBOM diff still
  apply. (In the scheduled Bin M epoch it nonetheless keeps its full seven-target gate —
  zero scheduled epoch member is pre-classified exempt; Class E exists only for
  execution-time out-of-band/lifecycle changes carrying this evidence bundle.)
- **b90362dc / tool:bun-runtime — sanity.** Bun embedded-runtime bumps change the
  compiled sidecar bytes and stage the runtime into the runtime-bundle archive: Class S
  by definition.
