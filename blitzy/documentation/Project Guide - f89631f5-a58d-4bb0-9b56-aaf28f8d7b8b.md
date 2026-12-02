# 1. Executive Summary

## 1.1 Project Overview

`hello_world` is a single-file Node.js HTTP service: one Express listener on `127.0.0.1:3000`, two constant-text responses, no database, no configuration file, no client. This work added one dependency, `express@^5.0.0`, and one endpoint, `GET /good-evening`, which answers `200` with the exact media type `text/plain` and the 13-byte body `Good evening\n`. Everything the route does not claim — every other path and every other method — keeps the `200 / text/plain / Hello, World!\n` response the service gave before the change. Two existing files changed; nothing was created.

## 1.2 Completion Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 69% Complete
    "Completed Work (20h)" : 20
    "Remaining Work (9h)" : 9
```

| Metric | Hours | Note |
|---|---|---|
| Total Hours | 29 | Completed plus remaining |
| Completed Hours (Baseline: Human with agentic-assist) | 20 | Both requested files delivered and verified |
| Remaining Hours | 9 | Path-to-production work, Section 2.2 |

**69% complete.** (Completed 20h ÷ (Completed 20h + Remaining 9h)) × 100 = 68.97%, rounded to 69%. Every requested deliverable is implemented and verified; what remains is the path-to-production work in Section 2.2.

## 1.3 Key Accomplishments

- `GET /good-evening` answers `200`, `Content-Type: text/plain` with no charset parameter, and the 13-byte body `Good evening\n` (`server.js:8`).
- The long-standing greeting survives for `/` and for every unclaimed path and method: `200`, `text/plain`, `Hello, World!\n` (`server.js:10-14`).
- The route precedes the path-less catch-all, so no request reaches a 404 (`server.js:8`, `server.js:10`).
- `express` is the only dependency, declared by registry range in the existing npm package and resolvable at boot (`package.json:11-13`).
- The service still starts with `node server.js` on `127.0.0.1:3000` and logs exactly one startup line (`server.js:16-19`).
- A failed bind fails truthfully: exit code 1, `EADDRINUSE` on stderr, no startup line (`server.js:17`).
- Change confined to the two existing files: no module, test, configuration, handler or lockfile change.
- No secrets, no request-derived value in a response or the log, no injection sink.

## 1.4 Critical Unresolved Issues

**6 of 6** tracked follow-ups remain open — four path-to-production steps and two accepted caveats — with all **4 of 4** requested deliverables closed and verified.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| Committed `package.json` and `package-lock.json` are out of sync, so `npm ci` aborts `EUSAGE` ("Missing: express@5.3.0 from lock file") | A clean checkout cannot be built by a lockfile-driven pipeline until the lockfile is refreshed | Platform / DevOps | 2h (T-1) |
| No automated test framework or regression gate exists (`npm test` exits 1, 0 tests) | Neither response contract is protected against a future edit to `server.js` | Development team | 5h (T-3) |
| `express` is declared as `^5.0.0`, unpinned in the repository and never checked against published advisories | A future 5.x resolution or a published advisory would go unnoticed until deployment | Security owner | 1h (T-2) |
| `X-Powered-By: Express` is sent on every response | Framework disclosure to any client of the listener; retained deliberately | Accepted — decision required if the listener ever leaves loopback | 0h |
| Host and port are hardcoded to `127.0.0.1:3000` (`server.js:3-4`) | One instance per host; a second exits 1 with `EADDRINUSE` | Operations | 0h in scope; configuration change if multi-instance deployment is required |
| `"main": "index.js"` names a file that does not exist, and the placeholder `test` script exits 1 (`package.json:5-8`) | Tooling that reads `main` or runs `npm test` fails; no test or start script is discoverable through npm | Development team | Accepted, 0h — pre-existing, untouched by design |

## 1.5 Access Issues

No access issues identified. The dependency resolves from the public npm registry without a credential, and the service needs no database, broker, queue, third-party API or environment variable.

## 1.6 Recommended Next Steps

1. **[High]** Refresh and commit `package-lock.json` for `express@^5.0.0` so `npm ci` installs on a clean checkout (2h).
2. **[High]** Review the `^5.0.0` range against published advisories and record the resolved version (`5.3.0` today) in the repository (1h).
3. **[Medium]** Add an automated contract suite covering both responses — status, charset-free `text/plain`, exact 13- and 14-byte bodies (5h).
4. **[Medium]** Wire the static gates and the contract suite into CI so every change runs them (1h).
5. **[Low]** Before exposure grows, decide whether `X-Powered-By` stays and whether host and port become configurable.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Express migration of the entry point | 4 | `const express = require('express')` replaces the `http` import, `const app = express()` replaces the `createServer` construction, and `app.listen` replaces `server.listen` — one HTTP layer, one dispatch path (`server.js:1`, `server.js:6`, `server.js:16`). |
| `GET /good-evening` route contract | 4 | One-statement registration producing status `200`, `Content-Type: text/plain` through an explicit `setHeader`, and the 13-byte body written with `res.end('Good evening\n')` (`server.js:8`). |
| Path-less catch-all preserving the greeting | 3 | The three original response statements carried byte-identically into `app.use((req, res) => { … })`, registered after the route so every unclaimed path and method keeps `200 / text/plain / Hello, World!\n` (`server.js:10-14`). |
| `express` declared as the only dependency | 2 | One `dependencies` object appended last in the manifest with the registry range `^5.0.0`; no `engines`, no dev or peer dependencies, every existing key unchanged (`package.json:11-13`). |
| Startup and bind-failure signalling | 2 | The listen callback takes the error Express passes and rethrows it, so a failed bind exits 1 with `EADDRINUSE` and no startup line, while a successful bind logs exactly one line (`server.js:16-19`). |
| Scope discipline and package-authority reconciliation | 1 | Change held to the two existing files — no module, test, documentation, configuration or lockfile artefact — with `express` consumed by package name from the registry and no scaffolding produced. |
| Static and runtime verification of both contracts | 4 | Syntax and manifest gates, contract probes on the wire for the route and the catch-all, body-length measurement, and a forced bind-failure run (`node --check`, `npm ls`, `curl`). |
| **Total** | **20** | Matches Completed Hours in Section 1.2 and the "Completed Work" slice in Sections 1.2 and 7. |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Reproducible install: refresh and commit `package-lock.json` for `express@^5.0.0` so `npm ci` resolves the dependency on a clean checkout (T-1) | 2 | High |
| Dependency assurance: review the `^5.0.0` range against published advisories and record the resolved version in the repository (T-2) | 1 | High |
| Automated contract regression gate for both responses — status, exact media type, exact bodies — runnable with one command (T-3) | 5 | Medium |
| CI wiring of the static gates, the lockfile install and the contract assertions (T-4) | 1 | Low |
| **Total** | **9** | Matches Remaining Hours in Section 1.2 and the "Remaining Work" slice in Sections 1.2 and 7. |

Two items deliberately carry no hours: the delivered listen-callback guard (`server.js:16-19`) is the form the startup contract requires and needs no further work, and the package-authority reading of the project's npm rule requires no scaffolding.

## 2.3 Estimation Basis

Completed hours are sized from the delivered work itself: one framework migration of an existing listener, one endpoint with a fixed three-property contract, one preserved catch-all, one manifest field, one startup-signalling change, and a verification pass over each contract. Remaining hours are sized from the standard path-to-production steps this repository does not yet have — a lockfile that installs, a dependency version that has been reviewed, an automated contract gate, and the CI job that runs it.

Confidence is high for the two install and dependency items (2h and 1h): both are bounded, well-understood edits to files that already exist. Confidence is medium for the contract suite (5h): the two contracts are fixed and small, but the repository has no test framework, so the estimate includes choosing and wiring one. Completion percentage is calculated only from these figures:

`(Completed 20h ÷ (Completed 20h + Remaining 9h)) × 100 = 68.97% ≈ 69%`

# 3. Test Results

The service ships no automated test suite by design: `npm test` runs the npm placeholder script, which prints `Error: no test specified` and exits 1. What follows is every check that was actually executed against the delivered tree, with its outcome.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Syntax and manifest gates | Node.js (`node --check`, `JSON.parse`) | 2 | 2 | 0 | Not configured | `server.js` parses and `package.json` is valid JSON, so the package loads and its manifest is well-formed. |
| Automated test suite | npm placeholder script (no test framework present) | 0 | 0 | 0 | Not configured | No automated test exists in the repository — the shipped `test` script executes nothing and exits 1. |
| New route contract, `GET /good-evening` | Manual HTTP probes (`curl.exe`) | 2 | 2 | 0 | Not configured | The new route answers `200`, `Content-Type: text/plain` with no charset parameter, `Content-Length: 13`, body `Good evening\n`. |
| Preserved greeting, catch-all | Manual HTTP probes (`curl.exe`) | 4 | 4 | 0 | Not configured | `/`, an unclaimed path, and a `POST` to the claimed path all answer `200`, `text/plain`, 14-byte `Hello, World!\n`; no request received a 404. |
| Startup and bind failure | Process probe (`node server.js`, exit code and both streams) | 2 | 2 | 0 | Not configured | A successful bind logs exactly one 41-byte startup line with an empty stderr; a failed bind exits 1, logs no startup line, and emits `EADDRINUSE` at `server.js:17`. |
| Dependency resolution and install path | npm (`npm ls`, `npm install`, `npm ci`) | 3 | 2 | 1 | Not configured | `express` resolves as the single direct dependency (`5.3.0`) and installs from the registry; `npm ci` against the committed lockfile fails out-of-sync — open item T-1. |

**Not Covered**

- **No automated test exists for either response.** Neither contract is protected by a regression test; a future edit to `server.js` is caught only by a manual probe. This is the largest coverage gap in the project and is carried as task T-3.
- **No coverage measurement.** No coverage tool is configured, so no coverage percentage can be quoted for this codebase.
- **No CI pipeline.** Nothing runs the static gates, the install or any contract check on a change; the checks above were executed by hand and are not enforced.
- **No load, soak or concurrency test.** Sustained traffic, long-running resource growth and multi-client concurrency are unmeasured; only short sequential probes were run.
- **No process-supervision or lifecycle test.** Restart policy, container lifecycle, service-manager integration and graceful shutdown signalling are unexercised.
- **No dependency vulnerability scan.** No advisory or audit pass covers `express` or its 64 transitive packages — open item T-2.
- **No browser or UI test.** Both endpoints emit `text/plain` and the service presents no screen, form or client-side surface, so there is nothing beyond the response bytes to verify.

# 4. Runtime Validation & UI Verification

- ✅ **Startup** — `node server.js` from the repository root logs exactly one line, `Server running at http://127.0.0.1:3000/`, with an empty stderr; the single listener is bound to `127.0.0.1:3000` and never to `0.0.0.0`.
- ✅ **`GET /good-evening`** — `200`, `X-Powered-By: Express`, `Content-Type: text/plain` with no charset parameter, `Content-Length: 13`, body `Good evening\n`.
- ✅ **`GET /`** — `200`, `text/plain`, 14 bytes `Hello, World!\n`, the response the service gave before the change.
- ✅ **Unclaimed path** (`/unclaimed-path`) — `200`, `text/plain`, 14 bytes; the path-less catch-all answers it and no path returned a 404.
- ✅ **Non-GET method on the claimed path** (`POST /good-evening`) — `200`, `text/plain`, 14 bytes; the route claims `GET` only and the catch-all answers everything else.
- ✅ **Bind failure** — with `127.0.0.1:3000` already held, a second `node server.js` exits 1, writes `Error: listen EADDRINUSE` to stderr with the stack at `server.js:17`, and prints no startup line.
- ✅ **Shutdown** — stopping the process that owns port 3000 releases the port; no listener remains and stderr stays empty.
- ⚠ **Dependency install** — `npm install` and the manifest-neutral install both complete (65 packages, both manifests unchanged by the latter); `npm ci` against the committed lockfile fails `EUSAGE`, so a lockfile-driven pipeline cannot build the tree until T-1 is done.
- ⚠ **Health and readiness signalling** — no health, readiness or metrics endpoint exists; `/health`, `/metrics` and `/status` are answered by the catch-all with `200 Hello, World!`, so a path-based probe cannot tell a real endpoint from an unknown one.
- ➖ **User interface** — not applicable: both endpoints serve `text/plain` bytes and the service presents no screen, component, layout or asset to verify.

**Never exercised at runtime:** sustained load and soak traffic, process supervision and restart policy, graceful shutdown signalling, and non-loopback access or TLS (the listener is loopback-only and plaintext by design). No external integration exists to exercise — the service has no database, queue, cache, broker or outbound call.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| Deliverable | Benchmark | Status | Verified In |
|---|---|---|---|
| `GET /good-evening` contract | Functional correctness of the requested endpoint | ✅ Pass | `server.js:8`; 200, charset-free `text/plain`, 13-byte body on the wire |
| Preserved greeting and catch-all | Backward compatibility of existing behaviour | ✅ Pass | `server.js:10-14`; `/`, an unclaimed path and a non-GET method all answer 200 / `text/plain` / 14 bytes |
| Dependency declaration | Dependency hygiene — one addition, declared and resolvable | ✅ Pass | `package.json:11-13`; one direct dependency, `express@5.3.0` resolved |
| Change surface | Minimal-change discipline | ✅ Pass | Two modified paths, six tracked paths before and after; nothing created, deleted or renamed |
| Excluded artefacts | Scope compliance with the requested exclusions | ✅ Pass | No test, documentation, configuration, handler, health endpoint or lockfile change |
| Package authority | Project rule that npm owns dependency declaration | ✅ Pass | Registry range in the existing npm package; no vendored copy, stand-in or `file:`/`link:` specifier |
| Startup observability | Operability of a fixed-port service | ✅ Pass | One startup line on success; exit 1 with `EADDRINUSE` and no startup line on failure (`server.js:16-19`) |
| Input and secret hygiene | Security baseline | ✅ Pass | No request field is read, no request-derived value reaches a response or the log, no secret and no injection sink in either file |
| Network exposure | Security baseline | ✅ Pass | Listener bound to `127.0.0.1:3000` only; no wildcard bind |
| Reproducible install | Build reproducibility | ❌ Fail | `npm ci` exits 1 `EUSAGE` — the committed lockfile still describes an empty dependency tree (T-1) |
| Automated regression protection | Test coverage | ❌ Fail | No test framework, zero tests, `npm test` exits 1 (T-3) |
| Dependency assurance | Supply-chain assurance | ❌ Fail | `^5.0.0` unpinned in the repository and never reviewed against advisories (T-2) |

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| The plan specifies `app.listen(port, hostname, () => { … })` and describes `server.js` as ending at 18 lines | `server.js:16-19` passes an error-first callback whose first statement rethrows, and the file ends at 19 lines | Express 5.3.0 wraps the `app.listen` callback with `once()` and registers it on the socket's `error` event as well as on `listening` (`node_modules/express/lib/application.js:601-604`), so the planned literal form logs the startup line and exits 0 when the bind fails. The plan's own behaviour requirement — the startup path preserved — outranks its descriptive line count | Positive on operability: a failed bind now exits 1 with `EADDRINUSE` and no startup line. Cost: one line beyond the planned diff, and the file no longer reproduces the plan's diff verbatim | None required — accept as delivered |
| Project Rule 1 (`npm create`) in its literal scaffolding reading: a freshly scaffolded npm project | No scaffolding ran. `express` is declared by registry range in the existing npm package `hello_world` 1.0.0, with no new manifest, README, `.gitignore`, lockfile or test scaffold (`package.json:11-13`, `server.js:1`) | **Sanctioned** — the plan's conflict resolution (§0.9) with its exclusions (§0.8.2) forbids every artefact a scaffolding command would create, and a manifest already exists; the plan outranks the rule | None: npm remains the sole package authority and the rule's purpose is met | None — the departure is sanctioned by the higher source |

The callback signature is the one place where the delivered code departs from the plan's own text, and it is worth understanding before the file is next edited. Express 5 does not hand the listen callback only to the `listening` event: it installs the same function as the socket's `error` handler, so a callback that ignores its argument presents a bound server on a port that was never bound — and because the framework consumes the error, nothing reaches stderr and the process exits 0. The delivered `if (err) throw err;` at `server.js:17` restores the loud failure the raw `http` server had: exit 1, `EADDRINUSE` on stderr, no startup line. Nothing about the success path changed — the startup line, both constants, the route order and both bodies are byte-identical to the plan. No action is needed; a reviewer comparing the tree with the plan should read `server.js:16-19` as the intended form, not as drift.

The package-authority departure is a sanctioned one and requires no decision. Read literally, the project's `npm create` rule would scaffold a new project; applied to a repository that already has an npm manifest, that reading would have created a second manifest, a README, a `.gitignore`, a lockfile and placeholder tests — every one of them excluded by the plan, and none of them needed to satisfy the rule's purpose, which is that npm is the authority for what the project depends on. The delivered `package.json:11-13` keeps that authority: `express` is declared by package name against the public registry, nothing is vendored, and no hand-written stand-in exists anywhere in the tree.

No other divergence from the specification or the project's rules was found. Every other requirement in the plan — both response contracts, the dependency declaration, the two-file change surface, the untouched lockfile and README, the absent test, documentation, configuration, handler and health-endpoint artefacts, and the absence of any scaffolding — is present in the tree exactly as specified.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| Committed `package.json` and `package-lock.json` are out of sync, so any lockfile-driven build (`npm ci`) aborts before installing and a clean checkout cannot resolve `express` | Technical | High | Certain | Refresh and commit the lockfile (T-1); until then build with `npm install` | Open |
| No automated test or regression gate protects either response contract | Technical | Medium | High | Add the contract suite (T-3) and run it in CI (T-4) | Open |
| `express` is declared as `^5.0.0`, unpinned in the repository and never reviewed against published advisories, so a future 5.x resolution or a disclosed advisory would reach deployment unnoticed | Security | Medium | Medium | Review the range against advisories and record the resolved version (T-2) | Open |
| `X-Powered-By: Express` discloses the framework on every response | Security | Low | Certain | Accepted: suppressing it is hardening outside the requested scope. Revisit if the listener ever leaves loopback | Accepted |
| The listener is plaintext HTTP on loopback with host and port hardcoded (`server.js:3-4`), so a change of binding scope would expose an unencrypted service and two instances on one host collide | Security / Operational | Medium | Low | Keep the loopback bind; introduce configuration deliberately if the deployment scope changes | Accepted for the current scope |
| A second instance on the same host exits 1 with `EADDRINUSE` instead of degrading gracefully | Operational | Medium | Medium | The failure is truthful and non-zero, so supervisors detect it; run one instance per host or make the port configurable | Mitigated |
| The catch-all answers every unclaimed path with `200 Hello, World!`, so path-based health checks, 404 alerting and error-rate monitoring cannot distinguish a real endpoint from an unknown one | Operational | Low | High | Probe the two known paths rather than relying on status codes for unknown ones; add a real readiness endpoint if operations require it | Accepted |
| Express matches the route case-insensitively and tolerates a trailing slash, so path variants also return the new body — harmless today, surprising if path-based behaviour is ever added | Technical | Low | Low | Document the matching behaviour before adding routes; the existing contracts are unaffected | Accepted |

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (20h)" : 20
    "Remaining Work (9h)" : 9
```

**Remaining work by priority**

| Priority | Hours | Share of remaining |
|---|---|---|
| High | 3 | 33% |
| Medium | 5 | 56% |
| Low | 1 | 11% |
| **Total** | **9** | **100%** |

**Remaining hours by category** (from Section 2.2)

| Category | Hours |
|---|---|
| Reproducible install (lockfile refresh) | 2 |
| Dependency assurance (range review) | 1 |
| Automated contract regression gate | 5 |
| CI wiring | 1 |
| **Total** | **9** |

**Delivered state by capability**

| Capability | State |
|---|---|
| `GET /good-evening` contract | Complete and verified |
| Preserved greeting for every unclaimed path and method | Complete and verified |
| Dependency declaration and resolution | Complete and verified |
| Startup and bind-failure signalling | Complete and verified |
| Reproducible install from the committed lockfile | Open (2h) |
| Automated regression protection | Open (5h + 1h) |
| Dependency advisory review | Open (1h) |

# 8. Summary & Recommendations

The requested change is delivered and verified: `GET /good-evening` answers `200` with the exact media type `text/plain` and the 13-byte body `Good evening\n`, and every path and method the new route does not claim keeps the `200 / text/plain / Hello, World!\n` response it returned before the change. `express@^5.0.0` is the only dependency, declared in the manifest that already existed and resolvable at boot; the change is confined to `server.js` and `package.json`; and the service still starts with `node server.js` on `127.0.0.1:3000`. Against the work scoped for this release the project stands at **69% complete** — 20 of 29 hours — with the balance made up entirely of path-to-production steps rather than unfinished features.

| Measure | Value |
|---|---|
| Completion | 69% (20 of 29 hours) |
| Requested deliverables closed | 4 of 4 |
| Response contracts verified on the wire | 2 of 2 |
| Open follow-ups | 6 of 6 tracked (4 path-to-production, 2 accepted caveats) |
| Files changed | 2 (`server.js`, `package.json`) |

What the reader can rely on today is a two-endpoint service whose behaviour is exact and observable: byte-verified bodies, a charset-free media type, a catch-all that never returns a 404, a single loopback listener, one startup line on success, and a loud non-zero failure when the port is taken. Those properties were each exercised directly — status, headers, body length, the catch-all across paths and methods, and a forced bind failure — and each behaved as specified. Nothing in either file reads a request field, so no caller-supplied value can reach a response or the log; there are no secrets, no filesystem access and no outbound call.

The critical path to production is short and concrete. First, the committed lockfile must be refreshed and committed so `npm ci` installs `express`; until that is done, a clean checkout needs `npm install`, and a lockfile-driven pipeline aborts before it builds anything. Second, the `^5.0.0` range should be reviewed against published advisories and the resolved version recorded, because the repository pins nothing today. Third, and most valuable over time, the two response contracts should be captured in an automated suite and that suite wired into CI — this is the one gap that lets a future edit regress the service silently.

Production readiness, judged for the scope this service has: ready. The functional, integration, lifecycle and security properties that matter for one loopback listener serving two constant-text responses are all present and verified, and the two accepted caveats — the `X-Powered-By` header and the hardcoded loopback port — are deliberate scope decisions rather than defects. Readiness for a broader deployment is not claimed: no test suite guards the contracts, no CI runs them, and no vulnerability review covers the dependency tree. Closing the four follow-ups in Section 2.2 (9 hours) is what moves the project from "delivered and verified" to "protected and reproducible".

# 9. Development Guide

Every command below was executed against this repository and its output recorded.

**System prerequisites**

- Node.js 22.x — verified on v22.23.5. Express 5 declares `node >= 18`.
- npm 10.x — verified on 10.9.9, bundled with Node.
- No database, cache, queue, broker, container runtime, Windows service or environment variable is required: `server.js` reads no `process.env` and opens no outbound connection.
- No build toolchain: there is no compile, transpile or bundle step.

**Repository layout**

| Path | Role |
|---|---|
| `server.js` | The whole service: import, host and port constants, route registration, path-less catch-all, listener |
| `package.json` | The npm manifest; declares `express` as the only dependency |
| `package-lock.json` | Lockfile, currently describing an empty dependency tree |
| `README.md` | Project note |

**Dependency installation** (run from the repository root)

```powershell
npm install --no-audit --no-fund
```

Expected: exit 0, `added 65 packages`. This is the install path that works today; note it rewrites the tracked `package-lock.json`, so restore it if the lockfile must stay at its committed content:

```powershell
git checkout -- package-lock.json
```

To install without touching either manifest:

```powershell
npm install "express@^5.0.0" --no-save --package-lock=false --no-audit --no-fund
```

Do not use `npm ci` until the lockfile has been refreshed for the declared dependency — on the committed pair it exits 1 with `npm error code EUSAGE` and `Missing: express@5.3.0 from lock file`.

**Starting the service**

```powershell
node server.js
```

Expected, and nothing else:

```
Server running at http://127.0.0.1:3000/
```

The listener binds `127.0.0.1:3000` only. Leave this running in its own window or job while verifying, then stop it as shown below.

**Verification**

```powershell
node --check server.js
```

Expected: exit 0, no output — the entry point parses.

```powershell
node -e "JSON.parse(require('fs').readFileSync('package.json','utf8')); console.log('manifest ok')"
```

Expected: `manifest ok`.

```powershell
npm pkg get dependencies
```

Expected:

```json
{
  "express": "^5.0.0"
}
```

```powershell
npm ls --depth=0
```

Expected: `hello_world@1.0.0` and `express@5.3.0` (one direct dependency), exit 0.

Contract checks against the running service:

```powershell
curl.exe -sS -i http://127.0.0.1:3000/good-evening
```

Expected: `HTTP/1.1 200 OK`, `X-Powered-By: Express`, `Content-Type: text/plain` with no charset parameter, `Content-Length: 13`, body `Good evening`.

```powershell
curl.exe -sS -o NUL -w "status=%{http_code} type=%{content_type} size=%{size_download}`n" http://127.0.0.1:3000/
curl.exe -sS -o NUL -w "status=%{http_code} type=%{content_type} size=%{size_download}`n" http://127.0.0.1:3000/unclaimed-path
curl.exe -sS -o NUL -w "status=%{http_code} type=%{content_type} size=%{size_download}`n" -X POST http://127.0.0.1:3000/good-evening
```

Expected for all three: `status=200 type=text/plain size=14` — the greeting `Hello, World!\n` for every path and method the route does not claim.

Bind-failure check (the startup signal must not lie). With the service already running, in a second window:

```powershell
node server.js
```

Expected: exit code 1, no `Server running at` line, and `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000` with the stack at `server.js:17`.

**Stopping the service**

```powershell
$c = Get-NetTCPConnection -LocalPort 3000 -State Listen
Stop-Process -Id $c.OwningProcess
```

Expected: the port is free afterwards and no listener remains.

**Example usage**

```powershell
curl.exe -sS http://127.0.0.1:3000/good-evening
curl.exe -sS http://127.0.0.1:3000/
curl.exe -sS http://127.0.0.1:3000/any/other/path
```

Output: `Good evening`, then `Hello, World!`, then `Hello, World!` — the last line demonstrates the catch-all, which is deliberate: this service answers every unclaimed request with the greeting and never with a 404.

**Troubleshooting**

| Symptom | Cause | Resolution |
|---|---|---|
| `Error: Cannot find module 'express'` | Dependencies not installed in this checkout | Run `npm install --no-audit --no-fund` from the repository root |
| `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000`, exit 1, no startup line | Another process holds the fixed port | Stop the owning process (`Get-NetTCPConnection -LocalPort 3000 -State Listen`), or change `const port` for a local run and do not commit the change |
| `npm error code EUSAGE … Missing: express@5.3.0 from lock file` | `npm ci` against the committed lockfile, which still describes an empty tree | Use `npm install`, or refresh and commit the lockfile (task T-1) |
| `npm test` exits 1 with `Error: no test specified` | The repository ships the npm placeholder test script and no test framework | Expected; there is nothing to run until a suite is added (task T-3) |
| `npm run build` exits 1 with `Missing script: "build"` | There is no build step in this project | Expected; the buildable equivalent is `node --check server.js` |
| An unexpected path returns `Hello, World!` instead of 404 | The path-less catch-all answers everything the route does not claim | By design; do not add a 404 handler without revisiting the protected contract |
| `X-Powered-By: Express` appears on responses | Express sets it by default and it is retained deliberately | Expected; suppressing it is a hardening decision outside the current scope |

# 10. Appendices

## A. Command Reference

| Purpose | Command | Expected result |
|---|---|---|
| Install dependencies | `npm install --no-audit --no-fund` | Exit 0, 65 packages |
| Install without touching manifests | `npm install "express@^5.0.0" --no-save --package-lock=false --no-audit --no-fund` | Exit 0, both manifests unchanged |
| Syntax check | `node --check server.js` | Exit 0, silent |
| Validate the manifest | `node -e "JSON.parse(require('fs').readFileSync('package.json','utf8'))"` | Exit 0 |
| Declared dependencies | `npm pkg get dependencies` | `{"express": "^5.0.0"}` |
| Resolved dependency tree | `npm ls --depth=0` | `hello_world@1.0.0`, `express@5.3.0` |
| Start the service | `node server.js` | One startup line, stderr empty |
| Probe the new route | `curl.exe -sS -i http://127.0.0.1:3000/good-evening` | 200, `text/plain`, `Content-Length: 13` |
| Probe the greeting | `curl.exe -sS -i http://127.0.0.1:3000/` | 200, `text/plain`, `Content-Length: 14` |
| Find the listener | `Get-NetTCPConnection -LocalPort 3000 -State Listen` | One `127.0.0.1:3000` entry |
| Stop the service | `Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess` | Port released |
| Test suite | `npm test` | Exit 1, `Error: no test specified` (no framework present) |
| Build | `npm run build` | Exit 1, `Missing script: "build"` (no build step) |

## B. Port Reference

| Port | Bind address | Service | Notes |
|---|---|---|---|
| 3000 | `127.0.0.1` | The HTTP service | Hardcoded in `server.js:4`; one instance per host, loopback only. A second instance exits 1 with `EADDRINUSE` |

No other port, socket, queue or broker is used by the service.

## C. Key File Locations

| File | Lines | Contents |
|---|---|---|
| `server.js` | 19 | `express` import, host and port constants, `app` construction, `GET /good-evening` route, path-less catch-all, guarded `app.listen` |
| `package.json` | 14 | Package metadata plus the single `dependencies` entry for `express` |
| `package-lock.json` | 13 | `lockfileVersion: 3`, empty dependency tree |
| `README.md` | 2 | Project note |

Working state that is not tracked: `node_modules/` (65 packages after install).

## D. Technology Versions

| Component | Version | How it is read |
|---|---|---|
| Node.js | v22.23.5 | `node -v`; satisfies the `node >= 18` floor of Express 5 |
| npm | 10.9.9 | `npm -v` |
| express | 5.3.0, resolved from `^5.0.0` | `npm ls --depth=0`, `require('express/package.json').version` |
| Lockfile format | `lockfileVersion: 3` | `package-lock.json` |
| Shell | Windows PowerShell 5.1 | Host default |

## E. Environment Variable Reference

The service reads **no** environment variable. Both bind values are constants in the source:

| Constant | Value | Location |
|---|---|---|
| `hostname` | `'127.0.0.1'` | `server.js:3` |
| `port` | `3000` | `server.js:4` |

No secret, credential, token or connection string is required or stored. Express honours a `DEBUG` variable inherited from the shell for its own diagnostic output; nothing in this project sets it or depends on it.

## F. Developer Tools Guide

| Tool | Status | Notes |
|---|---|---|
| `node` / `npm` | Required | The only toolchain needed to install, start and probe the service |
| `curl.exe` | Used for probing | On Windows PowerShell use `curl.exe`, not `curl`, which is an alias for `Invoke-WebRequest` |
| `Get-NetTCPConnection` / `Stop-Process` | Used for lifecycle checks | Find and stop the process that owns port 3000 |
| Test framework | Absent | `npm test` runs the npm placeholder and exits 1; adding a framework is task T-3 |
| Linter / formatter / type checker | Absent | None configured; nothing to run and nothing invented |
| CI pipeline | Absent | No workflow, pipeline or container definition exists; adding one is task T-4 |

## G. Glossary

| Term | Meaning |
|---|---|
| **Route** | The `app.get('/good-evening', …)` registration that claims one method and path |
| **Catch-all** | The path-less `app.use(…)` registration that answers every request the route does not claim |
| **Protected contract** | The `200 / text/plain / Hello, World!\n` response that `/` and every unclaimed request must keep |
| **Charset-free media type** | The exact header value `text/plain` with no `; charset=utf-8` suffix — achievable only with `setHeader` plus `res.end`, never with `res.send` or `res.type` |
| **Bind failure** | A failed `listen`, most often `EADDRINUSE` when the fixed port is already held; signalled as exit 1 with no startup line |
| **Lockfile drift** | `package.json` declaring a dependency that `package-lock.json` does not describe, which makes `npm ci` abort |
| **AAP** | The action plan — the technical specification this release was delivered against |
