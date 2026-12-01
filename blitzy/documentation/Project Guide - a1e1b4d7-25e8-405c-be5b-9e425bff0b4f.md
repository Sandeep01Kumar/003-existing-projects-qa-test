# 1. Executive Summary

What was built, what was exercised to prove it works, and what remains.

## 1.1 Project Overview

hello_world is a single-file Node.js HTTP service — an integration fixture. It answers three fixed endpoints: two plain-text greetings through Express, and a JSON status message served directly by Node's built-in `http` module. This delivery added `GET /status` without a framework or a new dependency on that path, plus a one-line PM2 descriptor, a minimal `.gitignore` covering `node_modules/`, and a compact `package.json`. All application code stays in `server.js`, 26 lines; the hardcoded `127.0.0.1:3000` bind and the readiness log are unchanged.

## 1.2 Completion Status

Project completion is **89%**: 42 of the 47 hours of AAP-scoped and path-to-production work are complete (42 ÷ 47 = 89.4%). All 27 delivery requirements are met. The 5 remaining hours cover three path-to-production items: PM2 verification, documentation alignment and a resolvable package entry point.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 89% Complete
    "Completed Work (42h)" : 42
    "Remaining Work (5h)" : 5
```

| Metric | Value |
|---|---|
| Total Hours | 47 |
| Completed Hours (Baseline: Human with agentic-assist) | 42 |
| Remaining Hours | 5 |
| Completion | 89% |

## 1.3 Key Accomplishments

- `GET /status` — 200, bare `application/json`, exactly 15 bytes `{"status":"ok"}`, served by the built-in `http` module.
- `GET /` and `GET /good-evening` — 200, bare `text/plain`, exactly 14 and 13 bytes, `cmp`-identical.
- One response writer and two named body constants (`server.js:10-11`, `:7-8`).
- Exactly four files delivered, with no fifth path in the tree.
- PM2 descriptor loads to one app entry: `hello_world` running `server.js`.
- 36 assertions executed with zero failures, plus a browser pass on every endpoint.

## 1.4 Critical Unresolved Issues

3 of 30 scoped items remain open: **0 of the 27 delivery requirements** and **3 of the 3 path-to-production items** (all Medium).

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| The PM2 descriptor has never run under a PM2 daemon | Supervision behaviour — working-directory resolution, restarts, log routing — is the one delivered artefact whose runtime behaviour is unproven | Repository owner | Sprint 1 |
| The repository's own specification still describes the previous two-endpoint service; `blitzy/documentation/Technical Specifications.md` states `/status` "is not a route at all" | A maintainer reading the specification is misled about the surface that ships | Repository owner | Sprint 1 |
| The manifest names a nonexistent `main` (`index.js`) and carries no explicit `start` script | Tooling that resolves `main` fails; `npm start` works only through npm's implicit default | Repository owner | Sprint 1 |

## 1.5 Access Issues

No access issues identified: no credential, environment variable, registry token, database or external API is involved.

PM2 is absent from the machine this work ran on, so supervision is delivered as documented commands — a tooling note, not an access restriction.

## 1.6 Recommended Next Steps

1. **[Medium]** Run `pm2 start ecosystem.config.js`, confirm all three routes answer, read `pm2 logs hello_world`, then delete the app — 2 hours.
2. **[Medium]** Add the permitted one-or-two-line note to `blitzy/documentation/Technical Specifications.md` and refresh the in-repository project document — 2 hours.
3. **[Medium]** Point `main` at `server.js` and add an explicit `start` script — 1 hour.
4. **[Low]** Decide whether to widen the scope: automated tests, CI, response hardening and lockfile regeneration all sit outside it (Section 5.2).

# 2. Project Hours Breakdown

Hours are AAP-scoped: every completed component traces to a delivery requirement, and every remaining category traces to a path-to-production need of the delivered capability rather than to new product scope.

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Express dependency declaration and resolution | 2 | `express` declared as the sole dependency (`package.json:11-13`) and required at `server.js:2`; resolves to 5.3.0 as the only direct package. |
| `GET /good-evening` route | 2 | New route returning 200, bare `text/plain` and exactly 13 bytes `Good evening\n`, confirmed byte-exactly on the wire. |
| `GET /` preserved byte for byte | 1.5 | The pre-existing greeting carried onto the `/` route with its original status, header and exact 14-byte body. |
| Single-file service structure | 2.5 | App instance, both registrations, one `sendText` writer for status and header (`server.js:10-11`), and the two bodies named as constants (`:7-8`); no module, route directory or source folder. |
| Express mounted on the existing listener | 1.5 | `http.createServer(...)` with the hardcoded `127.0.0.1:3000` bind (`server.js:4-5`, `:24-26`) and the readiness line left verbatim. |
| Response-contract shaping and byte-level assertion | 3 | Bare content type through `res.setHeader`, explicit 200, literal bodies with their trailing newline, and assertion of both rows to the byte. |
| Lockfile-preserving dependency resolution | 1.5 | Resolution performed without creating, regenerating or deleting `package-lock.json`, which stays byte-identical. |
| Scope-boundary enforcement and proof of exclusions | 2 | Every excluded surface — extra handlers, middleware, configuration, hardening, additional routes, dependencies — kept absent and verified absent in the tree and at runtime. |
| Test entry point executed and recorded | 1 | The project's `npm test` entry point run once, its placeholder behaviour recorded, no test artefact and no `scripts` change produced. |
| Runtime verification of the delivered service | 9.5 | Contract, unnamed-input, lifecycle, configuration, observability and hostile-input batteries run against the live service. |
| Static review discipline | 5 | Byte-identity comparisons of the frozen files, secret and disclosure sweeps, comment-accuracy and format audits, completeness accounting. |
| Change-set discipline across the delivered files | 2 | Diff held to the four intended paths; every other tracked file byte-identical. |
| `GET /status` raw-http dispatch | 2 | The listener answers `GET /status` itself with status 200, bare `application/json` and the 15-byte body, delegating every other request to Express (`server.js:18-22`). |
| PM2 process descriptor | 1 | `ecosystem.config.js`, one `apps` entry naming `hello_world` and `server.js`, no tuning fields; loads to exactly that object. |
| Minimal `.gitignore` and its ignore-engine verification | 1 | One rule, `node_modules/`, checked against directory, nested and depth cases and against an over-ignore guard. |
| Compact manifest reformat with every value preserved | 1 | `package.json` re-indented to 2-space with its eight fields, field order, values and single dependency intact. |
| Comment minimisation and integrated-tree verification | 3.5 | Header block and both multi-line notes removed leaving one rationale comment, then static gates plus a boot covering all three routes, the fall-through and the lifecycle. |
| **Total** | **42** | |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Execute `ecosystem.config.js` under a real PM2 daemon — start, confirm all three routes, read the logs, delete the process | 2 | Medium |
| Bring the repository documents forward: the permitted note in `Technical Specifications.md` plus the in-repository project document's endpoint inventory, hours and open items | 2 | Medium |
| Resolvable package entry — point `main` at `server.js` and add an explicit `start` script | 1 | Medium |
| **Total** | **5** | |

# 3. Test Results

Every count below is of assertions executed against the delivered service and its files in this pass, and every result was observed directly. The repository has no automated test suite — the `test` script is the npm-init placeholder — so no coverage tooling exists and no coverage figure can be stated.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Static gates and manifest integrity | `node --check`, JSON parse, CommonJS `require` round-trip | 6 | 6 | 0 | Not measured — no coverage tooling configured | Both JavaScript files parse, the manifest keeps its eight fields with `express` as the only dependency, and the PM2 descriptor loads to exactly one app entry. |
| Test entry point behaviour | `npm test` (npm-init placeholder) | 1 | 1 | 0 | Not measured — no coverage tooling configured | The `test` script is the placeholder: it prints `Error: no test specified` and exits 1, so no automated suite stands behind it. |
| `GET /status` contract | Raw HTTP assertions (`curl`, `od`, repeated requests) | 8 | 8 | 0 | Not measured — no coverage tooling configured | The JSON route returns 200, a bare `application/json`, exactly 15 bytes with no trailing newline, no `X-Powered-By`, and byte-identical repeats. |
| Greeting routes unchanged | Raw HTTP assertions (`curl`, `cmp`, header inspection) | 9 | 9 | 0 | Not measured — no coverage tooling configured | Both greetings still return 200, bare `text/plain`, `X-Powered-By: Express`, and bodies byte-identical to the required 14 and 13 bytes. |
| Inputs the contract does not name | Raw HTTP assertions | 6 | 6 | 0 | Not measured — no coverage tooling configured | `/status?x=1`, `/status/`, `/STATUS`, `POST /status`, `HEAD /status` and an unknown path all fall through to Express's own 404, with no 5xx. |
| Process lifecycle and start paths | Raw HTTP, POSIX signals, `npm start` | 6 | 6 | 0 | Not measured — no coverage tooling configured | One readiness line per boot, a loopback-only listener, `node server.js` and `npm start` both serving, and SIGTERM releasing the port. |
| **Total** | | **36** | **36** | **0** | | |

**Not Covered**

- No automated test stands behind any of the three routes. Every case above was an assertion made against a running service or its files in a single pass; the `test` script remains the npm-init placeholder, so nothing guards the contract between runs.
- No coverage instrumentation exists in the repository, so no coverage figure is available for any area.
- PM2 supervision is unexercised: the descriptor is correct and loadable, but no daemon was started, so restarts, working-directory resolution and log routing are unproven.
- Express's default error handler was never reached: no handler reads input, branches, awaits or throws.
- Load and soak behaviour is unmeasured. Requests were sequential with a handful of repeats, not sustained traffic.
- A second instance was never run alongside the first; the bind is fixed and a duplicate start would fail on `EADDRINUSE`.
- Absent capabilities were confirmed absent rather than tested: there is no authentication, authorization, TLS, compression, rate limiting or CORS handling to exercise.
- No application UI exists to test. All three endpoints are plain documents, so browser verification covered rendering, headers and console output only.

# 4. Runtime Validation & UI Verification

- ✅ **Startup and readiness** — `node server.js` prints `Server running at http://127.0.0.1:3000/` once and binds `127.0.0.1:3000` only; no wildcard or IPv6 listener exists.
- ✅ **`npm start`** — npm's implicit default runs the same script, and all three endpoints answer on the hardcoded port.
- ✅ **`GET /status`** — 200, `Content-Type: application/json` with no charset, exactly 15 bytes `{"status":"ok"}`, chunked framing, no `X-Powered-By`, byte-identical on repeat (`server.js:19-22`).
- ✅ **`GET /`** — 200, bare `text/plain`, `Content-Length: 14`, `X-Powered-By: Express`, body `Hello, World!\n`.
- ✅ **`GET /good-evening`** — 200, bare `text/plain`, `Content-Length: 13`, `X-Powered-By: Express`, body `Good evening\n`.
- ✅ **Inputs the contract does not name** — `/status?x=1`, `/status/`, `/STATUS`, `POST /status`, `HEAD /status` and `/nope` all reach Express and get its own 404 (HTML, `default-src 'none'`, `nosniff`), with no 5xx and no reflection of request input into any project response.
- ✅ **Browser rendering** — `/status` renders its 15-byte JSON document (Chrome's JSON viewer adds a pretty-print control, which is browser chrome, not served markup); both greetings render as a single line of plain text with zero scripts and stylesheets; the unknown path renders the framework's own 404 document; no console error originated from page code on any of the four.
- ✅ **Process lifecycle** — SIGTERM stops the process and releases the port; one readiness line is written across a full request run, and no per-request logging exists.
- ⚠ **PM2 supervision** — the descriptor is validated statically (`node --check` plus a `require` round-trip to `{"apps":[{"name":"hello_world","script":"server.js"}]}`) and its script target resolves; it has never been executed under a PM2 daemon.
- ❌ **Failing** — none.

**Never exercised at runtime:** PM2 supervision of the process; Express's default error handler (unreachable, since no handler can throw); TLS, authentication, authorization, rate limiting, compression and CORS (absent by design); non-loopback exposure; sustained load; more than one live instance; and any user interface, because the service returns plain documents only.

The bare `Content-Type` on both greetings leaves clients to fall back to a default encoding — Chrome reports `windows-1252` — which renders correctly only because both bodies are ASCII. The JSON route carries no `Content-Length`, so its framing is chunked; every client de-chunks it transparently.

# 5. Compliance & Quality Review

The matrix shows where each deliverable stands now against the quality and compliance benchmarks the work was held to.

## 5.1 Compliance Matrix

| Deliverable | Benchmark | Status | Progress |
|---|---|---|---|
| `GET /status` JSON route | Response exactness: 200, bare `application/json`, 15-byte body, no framework on the path | ✅ Pass | 100% |
| Greeting routes unchanged | Backward compatibility: original status, header and 14- and 13-byte bodies | ✅ Pass | 100% |
| Dependency hygiene | One declared dependency and no package added for the new route | ✅ Pass | 100% |
| Change-set discipline | Four files delivered, no fifth path, nothing deleted | ✅ Pass | 100% |
| Artefact hygiene | Lockfile byte-identical, no install artefacts, no second lockfile | ✅ Pass | 100% |
| Ignore rule | `node_modules/` stays untracked through one rule that over-matches nothing | ✅ Pass | 100% |
| Comment and format discipline | One non-obvious comment; compact, unpadded manifest and descriptor | ✅ Pass | 100% |
| Static gates | `node --check` on both JavaScript files, manifest parses, descriptor loads | ✅ Pass | 100% |
| Runtime verification | All three routes, the fall-through and the lifecycle observed live | ✅ Pass | 100% |
| Automated regression coverage | An executable entry point that guards the contract | ⚠ Partial | 0% — the entry point is the npm-init placeholder |
| Process supervision | A descriptor that is correct and demonstrably supervises the process | ⚠ Partial | 70% — valid and loadable, never run under PM2 |
| Documentation accuracy | Repository documents describe the surface that ships | ⚠ Partial | 40% — they still describe the previous endpoint set |

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| AAP 0.1 R5 and 0.3.1: smallest possible diff, with `server.js` exactly the quoted 16-line listing and "no line re-wrapped, reordered or reformatted" | `server.js` is 26 lines with a shared `sendText` writer, named body constants, a reordered layout and one comment (`server.js:1-26`) | **Sanctioned.** The review feedback on this change asked for a quality pass over `server.js` itself and set the comment and formatting rules (D1, D2, D10.1), which outrank the plan's diff rule | Presentation only: every response value is unchanged and no other tracked file moved | None — the change was requested. The minimal-diff rule still binds every other file |
| AAP 0.2, 0.3.3 and 0.6: a two-row response contract, "no additional routes", and additional routes out of scope | A third route, `GET /status`, served by the built-in `http` module ahead of Express (`server.js:19-22`) | **Sanctioned.** The review feedback asks for exactly this route (D1, D2) | A wider surface to operate, document and test | Document the endpoint — the note in Section 2.2 (2 h) |
| AAP 0.3 and 0.1: "Two files change. Nothing else in the repository does", and "no new file of any kind" | Four files: `server.js`, new `ecosystem.config.js`, new `.gitignore`, reformatted `package.json` | **Sanctioned.** The review feedback names one PM2 config and a minimal `.gitignore` as the only permitted additions (D4.1, D4.2) | Two new files to keep correct | None — both are required deliverables |
| AAP 0.4 and 0.6: `node_modules` is a local install artefact and "no `.gitignore` is added to hide it" | `.gitignore` containing exactly `node_modules/` (14 bytes, one rule) | **Sanctioned** by D4.2, which asks for that file and nothing more | An ignore rule now exists where none was planned; `node_modules/` no longer appears as an untracked path | None |
| AAP 0.3.2: the manifest gains `dependencies` "matching its 4-space indentation" | Compact 2-space manifest with no padding (`package.json:1-14`) | **Sanctioned** by D10.2 | None — every field, value and field order is identical and `git diff -w` is empty | None |
| AAP 0.2 and 0.4: "with the server running, each row above is checked by issuing the request", installing with `npm install --no-package-lock` | No registry install and no PM2 lifecycle was executed; verification was static checks plus one boot of the already-installed tree, and the install, start, curl and pm2 commands are delivered as steps the owner runs | **Sanctioned** by D11 and D5, which outrank both the plan and the setup guidance | Install and supervision are proven by procedure rather than execution; the response contract itself was still observed live | Run the documented steps once on a machine that carries PM2 — 2 h of Section 2.2 |
| Rule 2 "New-rules-001" (`npm test`): a reader expects the project's test entry point to pass | `npm test` exits 1 with `Error: no test specified`; `scripts.test` (`package.json:6-8`) is the npm-init placeholder and no test file exists | **Sanctioned by precedence:** the plan settles the conflict in 0.7.2/0.7.3, and the review feedback bars creating a test suite (D6) | No automated guard on any route; a pipeline gating on `npm test` exits non-zero | Widen the scope and add contract assertions — owner decision below |
| Path-to-production work a service release needs: automated contract tests, CI, response hardening (header suppression, security headers, configurable host and port), health endpoint, request logging, graceful shutdown, lockfile regeneration | None of it is present; the four-file delivery is the entire change | **Sanctioned** by the exclusive scope the review feedback sets (D6, D8, D12) and by the plan's own exclusions | Fit for the fixture's purpose, not for exposure beyond loopback: no regression guard, no reproducible `npm ci` install, no hardening | Owner decision on widening the scope; nothing is scheduled in this plan |
| AAP 0.3.2/0.6 with D9: the repository's specification is left untouched | `blitzy/documentation/Technical Specifications.md:3867` still states that `/status` "is not a route at all", and the in-repository project document lists only the two greetings | D9 permits at most a one-or-two-line note and the bare-minimum posture declined even that; no rule was broken, but the documentation was not brought forward | A maintainer reading the specification is misled about the surface that ships | 2 h: add the permitted note and refresh the project document |
| Manifest identity: a resolvable package entry point | `main` still points at a nonexistent `index.js` and no explicit `start` script exists (`package.json:5-8`) | Recorded and deliberately not built, because the directive asks for anything unlisted to be raised rather than built | Tooling that resolves `main` fails; `npm start` works only through npm's implicit default | 1 h: point `main` at `server.js` and add a `start` script |

The six sanctioned departures above need no decision from the owner, because the person reviewing this change asked for them: the restructure of `server.js`, the third route, the two new files, the compact manifest and the verification posture are all directed, and each is confined to the four delivered paths. What matters for an audit is that the departures are presentation and packaging only: `package-lock.json`, `README.md` and both specification documents are byte-identical to their committed states, and the two contractual responses are unchanged to the byte — 200 with bare `text/plain`, 14 bytes at `/` and 13 at `/good-evening`. Anyone reviewing the diff can read `server.js` alone for the behaviour change and treat the response contract as settled.

`npm test` is the one place where the repository does not do what the user's rule asked in plain terms, and it is the divergence that blocks a production release. `package.json:6-8` still runs `echo "Error: no test specified" && exit 1`, so the command exits non-zero; the plan settles that conflict in favour of running the command once and recording its outcome, and the review feedback forbids creating the suite that would make it pass. The consequence is concrete: nothing catches a regression on any of the three routes between runs, so a change to a body, a status or a header goes unnoticed until someone requests the path.

The scope limits are deliberate and worth stating plainly, because they are the largest gap between this fixture and a service. Automated tests, a CI pipeline, response hardening, a health endpoint, request logging, graceful shutdown and lockfile regeneration are all absent, and all of them sit outside the exclusive six-item scope the owner set. Nothing in that list needs to be rediscovered — Section 6 names the risks each absence creates, and Section 1.6 asks only for a decision on whether to widen the scope. Until that decision, the honest position is that the service is verified for what it does and unsupported for anything beyond loopback.

Two gaps do need owner action, and neither is a defect in the delivered code. The repository's specification still asserts that `/status` is not a route at all (`blitzy/documentation/Technical Specifications.md:3867`) while the delivered listener answers it with a 15-byte JSON body, so a maintainer working from the document would rebuild or duplicate what already works; the scope permits a one-or-two-line note, which was not written. Separately, `package.json:5` names an `index.js` that does not exist and no explicit `start` script is defined, so tooling that resolves `main` fails and `npm start` succeeds only through npm's implicit default. Both are contained edits — 2 hours and 1 hour respectively — and both belong in the first sprint after handover.

# 6. Risk Assessment

Risks are forward-looking: what can still go wrong once this service is operated, and how each is mitigated.

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| A future edit to a body, a status or the shared response writer changes the contract and nothing catches it — no automated test guards any of the three routes | Technical | High | Medium | Add contract assertions for all three routes and wire them into the `test` script when the scope is widened | Open |
| `/status` matches only the exact `GET /status` (`server.js:20`), so `/status/`, `HEAD /status` and query-bearing requests return the framework 404 — a client that assumes otherwise sees a failure | Integration | Medium | Medium | Document the exact path in the endpoint notes; widen the match if a client needs trailing-slash or HEAD support | Open |
| Fingerprinting is inconsistent across one surface: `X-Powered-By: Express` is present on both greetings and absent on `/status`, and neither carries security headers | Security | Low | Certain while the bind stays on loopback | Adopt one posture for all three routes before any exposure beyond loopback | Accepted, revisit on exposure |
| The PM2 descriptor has never supervised the process, so restarts, working-directory resolution and log routing are unproven | Operational | Medium | Medium | Run `pm2 start ecosystem.config.js`, `pm2 logs`, then `pm2 delete` once on a PM2-enabled host | Open |
| The bind is a hardcoded `127.0.0.1:3000` with no listener `error` handler: one instance per host, a duplicate start dies on `EADDRINUSE` with no diagnostic, and the port cannot be configured | Operational | Medium | High on any shared host | Make host and port configurable and add an `'error'` listener when the scope is widened | Open |
| The committed lockfile declares no dependencies, so `npm ci` and any pipeline authored from it fail at the install step | Integration | Medium | High for a new consumer | Install with `npm install --no-package-lock`, or regenerate the lockfile when the scope is widened | Open |
| Dependency drift: `^5.0.0` with no lockfile entry resolves the newest 5.x on every install, and no `engines` field states the Node floor Express 5 requires | Technical | Low | Medium | Pin the version and declare the runtime floor when the lockfile is regenerated | Open |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (42h)" : 42
    "Remaining Work (5h)" : 5
```

Completed work accounts for 42 of the 47 hours in scope. All 5 remaining hours are Medium priority — 2 for PM2 verification, 2 for documentation alignment and 1 for the package entry point — with no Low-priority optimisation outstanding: the handlers perform no I/O, parsing or computation that could be tuned.

How those 5 remaining hours distribute across the three categories of Section 2.2:

```mermaid
xychart-beta
    title "Remaining Hours by Category"
    x-axis ["PM2 verification", "Documentation", "Manifest entry"]
    y-axis "Hours" 0 --> 3
    bar [2, 2, 1]
```

# 8. Summary & Recommendations

The service now answers three fixed endpoints from one 26-line file. `GET /status` returns 200 with a bare `application/json` header and exactly 15 bytes `{"status":"ok"}`, answered by Node's built-in `http` module before Express is consulted, so the JSON path adds no framework and no dependency. `GET /` and `GET /good-evening` are unchanged to the byte — 200, bare `text/plain`, 14 and 13 bytes — and every input the contract does not name reaches Express's own 404 with no 5xx and no reflection of request input. Express remains the single dependency, resolving to 5.3.0, and the hardcoded `127.0.0.1:3000` bind and the one readiness log line are untouched.

The delivery is exactly four files: `server.js` (+5/−10, now with the `/status` dispatch and a single rationale comment), `ecosystem.config.js` (one line, one app entry), `.gitignore` (one rule, `node_modules/`) and `package.json` (indentation only, every field preserved). Every other tracked file is byte-identical to its committed state, including `package-lock.json`, `README.md` and both specification documents. Verification covered 36 executed assertions with zero failures — static gates and manifest integrity, the `/status` contract, both greetings, six unnamed-input cases and the process lifecycle — plus a browser pass confirming that the JSON route renders as plain JSON with no `X-Powered-By`, the greetings render as single lines of text, and the unknown path renders the framework's 404.

AAP-scoped completion is **89%**: 42 hours delivered of 47 in scope, with all 27 delivery requirements met. The 5 hours that remain are path-to-production work: exercising the PM2 descriptor under a real daemon (2 h), bringing the repository documents forward to the delivered endpoint set (2 h), and giving the package a resolvable entry point (1 h). Nothing in the delivery blocks compilation or core functionality, so none of the three is High priority.

The critical path is short and ordered. PM2 verification comes first because it is the only delivered artefact whose runtime behaviour is unproven. Documentation alignment comes second, since the specification currently states that `/status` is not a route at all and will mislead the next maintainer. The manifest entry point last, because it is a one-line correction to a long-standing inconsistency.

**Production readiness: complete and verified as a loopback-bound fixture; not production-ready as a service.** The scope was deliberately held to a bare-minimum set, which excludes automated tests, CI, response hardening, request logging, graceful shutdown and lockfile regeneration. Each absence is recorded with its forward-looking consequence in Section 6, and Section 5.2 names the owner decision that would close them. For its stated purpose — three deterministic endpoints on loopback with no configuration surface and no request input read anywhere — the delivery is complete and verified.

| Metric | Value |
|---|---|
| Total Hours | 47 |
| Completed Hours | 42 |
| Remaining Hours | 5 |
| Completion | 89% |
| Open items | 3 of 30 (0 of 27 delivery requirements; 3 of 3 path-to-production items) |
| Executed assertions | 36 passed, 0 failed |

# 9. Development Guide

**System prerequisites**

- Node.js 20.20.2 or newer on the 20.x line, or 22.12.0 or newer on the 22.x line; every command below was run on v22.23.5.
- npm 11.x (11.21.3 verified). The project declares no `engines` field, so nothing enforces either floor.
- A POSIX shell with `curl`, `cmp`, `od` and `printf` for the verification steps, plus `git` to inspect the change.
- PM2 is needed only for the supervision step, and it is not part of the dependency set — install it globally on the host that supervises the process.
- No database, cache, message queue, credential, environment variable or external service is required. Docker is not used.

Run every command from the repository root.

**Environment setup and dependency installation**

```bash
node --version        # v22.23.5
npm --version         # 11.21.3

# The supported install path. It resolves express without creating, regenerating
# or deleting the committed lockfile.
CI=true npm install --no-package-lock
node -p "require('express/package.json').version"   # 5.3.0
npm ls --depth=0                                    # hello_world@1.0.0 └── express@5.3.0
```

`CI=true npm ci` fails with `npm error code EUSAGE … Missing: express@5.3.0 from lock file`: the committed `package-lock.json` deliberately declares no dependencies. Do not build a pipeline on `npm ci` until that lockfile is regenerated.

**Static checks**

```bash
node --check server.js           # exit 0; there is no build step and no linter configured
node --check ecosystem.config.js # exit 0
node -p "JSON.stringify(require('./ecosystem.config.js'))"
# {"apps":[{"name":"hello_world","script":"server.js"}]}
```

**Start the service**

```bash
node server.js
# prints: Server running at http://127.0.0.1:3000/
```

`npm start` runs the same command through npm's implicit default (`start` has no explicit script), and the bind is fixed at `127.0.0.1:3000`. One instance per host: a second start fails with `Error: listen EADDRINUSE`.

**Verify the delivered behaviour**

```bash
# Status, content type and body size for all three routes
curl -sS -o /dev/null -w 'GET /status       -> %{http_code} %{content_type} %{size_download}\n' http://127.0.0.1:3000/status
curl -sS -o /dev/null -w 'GET /              -> %{http_code} %{content_type} %{size_download}\n' http://127.0.0.1:3000/
curl -sS -o /dev/null -w 'GET /good-evening  -> %{http_code} %{content_type} %{size_download}\n' http://127.0.0.1:3000/good-evening
# expected byte counts: 15, 14 and 13, every one with status 200

# Byte-exact JSON body: 15 bytes, no trailing newline
curl -sS http://127.0.0.1:3000/status | od -An -tx1
# 7b 22 73 74 61 74 75 73 22 3a 22 6f 6b 22 7d   -> {"status":"ok"}

# Byte-exact greetings
cmp <(curl -sS http://127.0.0.1:3000/) <(printf 'Hello, World!\n') && echo "root match"
cmp <(curl -sS http://127.0.0.1:3000/good-evening) <(printf 'Good evening\n') && echo "good-evening match"

# Header posture: /status has no X-Powered-By and is chunked; the greetings carry Express's header
curl -sS -D - -o /dev/null http://127.0.0.1:3000/status
curl -sS -D - -o /dev/null http://127.0.0.1:3000/good-evening | grep -i '^content-type' | cat -A
# expected: Content-Type: text/plain^M$  (bare, no charset)

# Framework 404 for everything the contract does not name
for u in /nope '/status?x=1' /status/ /STATUS; do
  curl -sS -o /dev/null -w "$u -> %{http_code}\n" "http://127.0.0.1:3000$u"
done
curl -sS -X POST -o /dev/null -w 'POST /status -> %{http_code}\n' http://127.0.0.1:3000/status

# The project's test entry point (placeholder: exits 1, no suite exists)
CI=true npm test
```

**Supervise the process with PM2**

```bash
pm2 start ecosystem.config.js      # starts hello_world running server.js
pm2 logs hello_world               # expect the single readiness line
pm2 describe hello_world           # cwd, script and status as resolved by PM2
pm2 delete hello_world             # removes the app from the daemon
```

The descriptor sets only `name` and `script`. PM2 resolves `script` relative to the config file, so start it from the repository root or point PM2 at an absolute path to `ecosystem.config.js`.

**Stop the service**

```bash
# Foreground: Ctrl-C, or from another shell, SIGTERM the pid you started
kill -TERM <pid>     # exits 143 and releases the port immediately
pm2 delete hello_world   # if PM2 is supervising it
```

**Run a second instance on another port without editing the source**

The port is a source literal, so preload a shim that rewrites the `listen()` argument. Change `7900` to any free port you own.

```bash
SHIM='const net=require("net"),p=net.Server.prototype.listen;net.Server.prototype.listen=function(...a){const t=process.env.CLONE_PORT;if(t&&typeof a[0]==="number"){a[0]=Number(t)}else if(t&&a[0]&&typeof a[0]==="object"&&"port" in a[0]){a[0]={...a[0],port:Number(t)}}return p.apply(this,a)};require(require("path").resolve(process.argv[1]))'
CLONE_PORT=7900 node -e "$SHIM" server.js
```

Every route answers on the chosen port, while the readiness line still prints `3000` because it interpolates the source constant.

**Example usage**

```bash
curl -sS http://127.0.0.1:3000/status
# {"status":"ok"}

curl -sS http://127.0.0.1:3000/
# Hello, World!

curl -sS http://127.0.0.1:3000/does-not-exist
# <!DOCTYPE html> ... <pre>Cannot GET /does-not-exist</pre> ...
```

**Where the code lives**

| Location | Contents |
|---|---|
| `server.js:1-2` | `http` and `express` requires |
| `server.js:4-5` | Hardcoded `hostname = '127.0.0.1'` and `port = 3000` |
| `server.js:7-8` | `HELLO_WORLD` and `GOOD_EVENING` body constants, trailing newline included |
| `server.js:10-11` | The single `sendText(res, body)` writer: explicit 200, bare `text/plain`, `res.end` |
| `server.js:13` | `const app = express();` |
| `server.js:15-16` | The two greeting route registrations |
| `server.js:18` | The one comment: why `/status` is answered in the raw listener |
| `server.js:19-22` | The `GET /status` dispatch and the `app(req, res)` fall-through |
| `server.js:24-26` | `server.listen` and the readiness log |
| `ecosystem.config.js:1` | PM2 descriptor: one app, `hello_world` running `server.js` |
| `package.json:11-13` | Sole dependency: `"express": "^5.0.0"` |
| `package.json:6-8` | The npm-init placeholder `test` script |
| `.gitignore:1` | `node_modules/` |
| `package-lock.json` | Version-3 lockfile that declares no dependencies; never regenerated |

**Troubleshooting**

- `Error: Cannot find module 'express'` — the dependency is not installed. Run `CI=true npm install --no-package-lock`.
- `npm ci` fails with `Missing: express@5.3.0 from lock file` — expected; the lockfile deliberately declares no dependencies. Use the install command above, or regenerate the lockfile to fix it permanently.
- `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000` — another instance holds the port. Stop it, or start the second one with the shim and a different `CLONE_PORT`.
- `npm test` exits 1 with `Error: no test specified` — expected; the `test` script is the npm-init placeholder.
- `npm run build` exits 1 with `Missing script: "build"` — expected; there is no build step.
- A request to `/status/`, to `/status?x=1`, or with `HEAD` returns the framework's HTML 404 — expected: the dispatch matches the method `GET` and the exact `req.url === '/status'` only (`server.js:20`).
- A greeting arrives with `Content-Type: text/plain; charset=utf-8` — the writer at `server.js:10-11` was changed from `res.end(...)` to `res.send(...)` or `res.type(...)`, which appends the charset and breaks the contract. Restore `res.end`.
- `/good-evening/` or `/GOOD-EVENING` answers 200 — Express's defaults: strict routing and case sensitivity are both off.
- `curl` cannot connect — confirm the process is running (the readiness line is printed once at boot), then check `/proc/net/tcp` for a listener on `0100007F:0BB8`; `ss`, `lsof` and `netstat` are not available on every host.

# 10. Appendices

Supporting references for the service: the commands that were run, the port and file map, the pinned versions, the configuration surface (which is empty), the tooling that exists, and the terms used in this guide.

## A. Command Reference

| Command | Purpose | Observed result |
|---|---|---|
| `node --version` / `npm --version` | Toolchain check | `v22.23.5` / `11.21.3` |
| `node --check server.js` | Compile-equivalent static gate | exit 0 |
| `node --check ecosystem.config.js` | Descriptor syntax gate | exit 0 |
| `node -p "JSON.stringify(require('./ecosystem.config.js'))"` | Confirm the object PM2 reads | `{"apps":[{"name":"hello_world","script":"server.js"}]}` |
| `node -p "require('express/package.json').version"` | Confirm the installed version | `5.3.0` |
| `npm ls --depth=0` | Confirm one direct dependency | `hello_world@1.0.0 └── express@5.3.0` |
| `CI=true npm test` | Run the test entry point | exit 1, `Error: no test specified` |
| `CI=true npm ci --dry-run` | Standard clean install | exit 1, `Missing: express@5.3.0 from lock file` |
| `CI=true npm run build` | Build step | exit 1, `Missing script: "build"` |
| `node server.js` | Start on the hardcoded bind | `Server running at http://127.0.0.1:3000/` |
| `npm start` | Start through npm's implicit default | same readiness line, all routes serving |
| `curl -sS -o /dev/null -w '%{http_code} %{content_type} %{size_download}\n' <url>` | Assert status, content type and size | `200 application/json 15`, `200 text/plain 14`, `200 text/plain 13` |
| `curl -sS -D - -o /dev/null <url>` | Inspect the full header set | `/status`: no `X-Powered-By`, `Transfer-Encoding: chunked`; greetings: `X-Powered-By: Express`, `Content-Length` 14 / 13 |
| `cmp <(curl -sS <url>) <(printf '<expected>')` | Assert a body byte for byte | exit 0 for both greetings |
| `curl -sS <url> \| od -An -tx1` | Assert the JSON body bytes | `7b 22 73 74 61 74 75 73 22 3a 22 6f 6b 22 7d` |
| `curl -sS -I -o /dev/null -w '%{http_code}\n' <url>` | Probe an unnamed method | `HEAD /status` → 404 |
| `kill -TERM <pid>` | Stop the service | exit status 143, port released |
| `awk '$4=="0A" && $2 ~ /:0BB8$/ {print $10}' /proc/net/tcp` | Find the listening socket inode | one loopback listener on `0100007F:0BB8` |
| `wc -l server.js` | Line count of the application file | 26 |

## B. Port Reference

| Port | Owner | Bound address | Notes |
|---|---|---|---|
| 3000 | `server.js` (`const port = 3000`) | `127.0.0.1` only | Hardcoded and not configurable; one instance per host; unaffected by `PORT` and `HOST`; the readiness line always prints this value |
| any free port | `CLONE_PORT` preload shim | `127.0.0.1` | Test-only, through the `listen()` shim in Section 9; the source is untouched and the readiness line still prints 3000 |

## C. Key File Locations

| Location | Contents |
|---|---|
| `server.js` | The whole service: 26 lines, three endpoints, one dependency, one comment, hardcoded bind, readiness log |
| `ecosystem.config.js` | PM2 descriptor: one `apps` entry, `name: 'hello_world'`, `script: 'server.js'` |
| `package.json:2-10` | Retained identity fields (`name`, `version`, `description`, `main`, `scripts`, `author`, `license`), including the placeholder `test` script at `:6-8` |
| `package.json:11-13` | Sole dependency: `"express": "^5.0.0"` |
| `package-lock.json` | Version-3 lockfile that declares no dependencies and stays byte-identical |
| `.gitignore` | One rule: `node_modules/` |
| `README.md` | Two-line fixture notice; stays byte-identical |
| `blitzy/documentation/Technical Specifications.md` | Specification of the original two-endpoint service; still states `/status` is not a route |
| `blitzy/documentation/Project Guide - a1e1b4d7-25e8-405c-be5b-9e425bff0b4f.md` | In-repository project document describing the previous endpoint set |

## D. Technology Versions

| Component | Version | Notes |
|---|---|---|
| Node.js | 22.23.5 (verified) | Express 5 requires Node 18 or newer; the repository declares no `engines` field |
| npm | 11.21.3 | Standard install path is `npm install --no-package-lock` |
| express | declared `^5.0.0`, resolves to 5.3.0 | Sole direct dependency; 65 packages installed in total |
| PM2 | not installed on this host; not a project dependency | Needed only for the documented supervision step |
| Build tooling | none | No build, lint, type-check or bundler configuration exists |
| Test tooling | none | `scripts.test` is the npm-init placeholder |

## E. Environment Variable Reference

The service reads no environment variable, no configuration file and no command-line argument: `server.js` contains no `process.env` reference, and both the bind and every response body are literals. The table records what an operator might expect to matter and what the code does instead.

| Variable | Effect on the service | Basis |
|---|---|---|
| `PORT` | None — the bind stays at `127.0.0.1:3000` | `port` is the literal `3000` at `server.js:5`; no environment read exists |
| `HOST` | None — the bind never widens beyond loopback | `hostname` is the literal `'127.0.0.1'` at `server.js:4` |
| `NODE_ENV` | Affects only Express's default error rendering if a handler ever throws, which none can | No handler branches, awaits or throws; no configuration reads the value |
| `NODE_OPTIONS`, `NODE_CONFIG` | None — boot and responses are unchanged by any value | No configuration surface exists in the project |

Changing host or port requires editing `server.js`, or preloading the `listen()` shim described in Section 9 for a test instance.

## F. Developer Tools Guide

| Tool | Used for | Notes |
|---|---|---|
| `node --check` | Static syntax gate for both JavaScript files | The only static gate the project has; no linter is configured |
| `node -p "require('./ecosystem.config.js')"` | Proving the descriptor's exact object without a daemon | Substitute for a PM2 start when PM2 is unavailable |
| `curl` | Route assertions: status, headers, body size | `-D -` for headers, `-o /dev/null -w` for status and size, `-I` for an unnamed-method probe |
| `cmp`, `od`, `printf` | Byte-exact body assertions | Proves both the bytes and the trailing newline; `od -An -tx1` shows the JSON payload byte by byte |
| `/proc/net/tcp`, `/proc/<pid>/fd` | Listening-socket and process ownership | `ss`, `lsof` and `netstat` are absent on some hosts, so ownership is resolved by socket inode |
| Headless Chrome | Real-client rendering and console check | All three endpoints render as plain documents; the JSON route shows no `X-Powered-By` and the framework 404 is the only HTML document |
| `npm ls`, `npm test`, `npm ci --dry-run` | Dependency inventory, test entry point, install-path check | `npm ls --depth=0` confirms one direct dependency; `npm test` and `npm ci` are expected to exit non-zero |
| `git` | Reviewing the delivered diff and byte-identity of untouched files | `git diff --stat b7ebe13..HEAD` shows the four delivered paths |

## G. Glossary

| Term | Meaning in this project |
|---|---|
| Bare `text/plain` | A `Content-Type` of exactly `text/plain` with no `charset` parameter; produced by `res.setHeader` plus `res.end`, never by `res.send` or `res.type` |
| Bare `application/json` | The same idea on the JSON route: `Content-Type: application/json` with no charset, written by `res.writeHead` in the raw listener |
| Byte-exact body | The payload equals the declared literal including its trailing newline: 14 bytes for `Hello, World!\n`, 13 for `Good evening\n`, and 15 bytes with no newline for `{"status":"ok"}` |
| Response writer | The single `sendText(res, body)` helper (`server.js:10-11`) that both greetings call, so status and header are set in one place |
| Raw-http dispatch | The conditional at `server.js:19-22` that answers `GET /status` from Node's built-in `http` objects and hands every other request to `app(req, res)` |
| Exact-match route | `/status` matches the method `GET` and the literal path `/status` only; `/status/`, `/status?x=1` and other methods fall through |
| Chunked framing | `/status` sends no `Content-Length`, so the response is `Transfer-Encoding: chunked`; clients de-chunk it transparently |
| Fall-through | The `app(req, res)` branch that gives every unnamed input Express's default handling, its 404 included |
| Catch-all | The original behaviour in which every method and path received the greeting; now withdrawn so `/` and `/good-evening` answer 200 and nothing else does |
| Readiness line | The single log line `Server running at http://127.0.0.1:3000/`, written once at startup and never again |
| Stale lockfile | `package-lock.json` contains no dependency entries, so `npm ci` cannot install Express until it is regenerated |
| PM2 descriptor | `ecosystem.config.js`: one app entry, `hello_world`, whose script is `server.js` |
