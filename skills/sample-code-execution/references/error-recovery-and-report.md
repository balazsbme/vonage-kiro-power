# Demo-Scoped Recovery and Execution Report

Use this reference after a demo-scoped failure or when an execution ends. Follow the prerequisite and approval gates in [Prerequisite Assessment and Approval Gates](prerequisite-assessment.md) and the target-specific procedure in [App-to-App Voice JavaScript Reference](app-to-app-voice-javascript.md).

Never put API credentials, private keys, User JWTs, authorization headers, tunnel credentials, raw request bodies, or secret-bearing URLs in troubleshooting notes, evidence, or the report. Record only safe identifiers, timestamps, routes, statuses, and redacted facts.

## Evidence-first, demo-scoped troubleshooting

Before proposing any change, collect and record every applicable source below. If a source is unavailable, record that result or limitation instead of treating it as evidence.

1. **Local-server output:** collect the safe route, status, timestamp, and correlation value for the affected request or event.
2. **Tunnel-provider result:** collect the matching request/delivery record, or record why the selected provider has no observable record for this tunnel.
3. **MCP result:** collect the safe tool name, input field or resource identifier, response status, and sanitized result.
4. **Vonage records report:** query and collect the available matching report result, including a delayed, unavailable, or no-match outcome.

Classify the failure only after those observations are recorded. A missing local log, tunnel record, MCP result, or report is a limitation or missing evidence, not proof that the end-to-end path worked.

Keep every remedy within one of these boundaries:

- the selected target sample and its current local copy;
- the current tunnel URL integration; or
- the directly associated Vonage Application configuration.

Do not redesign unrelated sample behavior, change another application's configuration, use a Dashboard-manual or CLI fallback, install missing tooling, or repeat a chargeable action without its current explicit confirmation. Re-run only the affected approved step after the scoped remedy, then update the evidence and report classifications.

### Vonage documentation lookup rule

When diagnosing or executing requires a Vonage concept, query `vonage-docs` before giving the guidance. Add the applicable official documentation link returned by `vonage-docs` to the user-facing remedy. Do not invent a documentation URL. If the Docs MCP result cannot supply the needed link, record that limitation and retain the blocker or next action.

## HTTP and prerequisite recovery outcomes

Use the collected evidence to produce one applicable outcome. Keep response text and captured records sanitized.

| Condition | Recovery outcome | Required boundary and evidence handling |
| --- | --- | --- |
| HTTP `400` | Identify the invalid field, its expected format, and the corrective action. Correct only the affected target input or associated application webhook value. | Preserve the safe MCP validation result. Do not alter unrelated sample configuration. Use `vonage-docs` and link its official result if the required format depends on a Vonage concept. |
| HTTP `401` | Use the [credential-gate recovery message](prerequisite-assessment.md#credential-gate-recovery) exactly. Halt the dependent action until the user completes recovery and `get-balance` succeeds again. | Do not expose credentials or attempt another dependent execution action while the credential gate is blocked. |
| HTTP `402` | Call `get-balance`, record and show only its API-returned balance **amount**, and direct the user to [Vonage Billing](https://dashboard.nexmo.com/billing). | Do not infer or display a currency. Missing currency is an Open Question only when it materially blocks a prerequisite or charge-risk decision; otherwise do not ask about it. Do not repeat a chargeable action without current confirmation. |
| HTTP `403` | Identify the relevant missing permission or required Voice capability, then give its target-scoped corrective action. | Query `vonage-docs` for the applicable concept and include the returned official documentation link. Do not broaden permissions or change another application's capabilities. |
| HTTP `429` | Honor the response `Retry-After` interval before retrying the affected approved request. If `Retry-After` is absent, wait **one second** before retrying. | Record the supplied interval or the one-second fallback and the retry result. Do not turn retries into a wider workflow or repeat an unconfirmed chargeable action. |
| HTTP `5xx` | Wait **five seconds**, then retry the affected approved request. If the failure persists, direct the user to the [Vonage API Status page](https://vonageapi.statuspage.io/). | Record the initial result, retry timestamp and result, and status-page next action. Keep the remedy scoped to the failed demo step. |
| Timeout | Wait **five seconds**, then retry the affected approved request. If the timeout persists, direct the user to the [Vonage API Status page](https://vonageapi.statuspage.io/). | Record that the result timed out, the retry timestamp and result, and any local or tunnel limitation. Do not claim platform failure without the available evidence. |
| Missing runtime, package manager, SDK tooling, cloudflared, or ngrok | Name the blocking prerequisite, ask the user to install it, and state the target action it blocks. List remaining assessment, documentation, approval, and other non-dependent actions. | Do not install or update the prerequisite. For a missing tunnel provider, retain the public-HTTPS and webhook path as blocked. |

## Execution-report template

Issue this report when the target execution ends, is blocked, or is stopped. Replace bracketed values with safe observed facts. A resource ID, bare tunnel URL, route, timestamp, and correlation value may be recorded when they do not contain secret material. Redact URL query strings, fragments, credentials, tokens, and headers.

```markdown
# Execution Report — [target sample name]

## Target and documentation

- **Target sample:** [repository URL or local path and revision]
- **Sample documentation:** [official guide URL]
- **Run period:** [start timestamp] to [end timestamp]
- **Outcome:** [completed / partially proven / blocked / stopped]

## Automation and manual actions

- **Selected automation level:** [full automation where feasible and approved / user-performs-actions/agent-verifies]
- **Automated actions and safe results:**
  - [action, MCP or local result, timestamp]
- **User-performed actions:**
  1. [numbered action and reported status]
  2. [numbered action and reported status]
- **Agent verification method for each manual action:** [evidence source and result]

## Account risk and confirmation

- **Balance observation:** API-returned amount only: [amount or unavailable], observed [timestamp].
- **Chargeable action and risk:** [action and warning, or not applicable].
- **Chargeable-action confirmation:** [confirmed / declined / pending / not applicable], [timestamp or reason].
- **Long-lived application or webhook confirmation:** [confirmed / declined / pending / not applicable], [resource and timestamp].
- **Number-purchase confirmation:** [confirmed / declined / pending / not applicable].
- **Missing-currency Open Question:** [none, or material question and blocked dependent action].

## Resources used

- **Vonage Application ID:** [identifier or not used]
- **Client SDK users:** [safe identifiers/names or not used]
- **Tunnel provider:** [cloudflared / ngrok / not used]
- **Active tunnel URL:** [redacted bare HTTPS URL or not used]
- **Current local sample adaptation:** [none, or bounded tunnel-URL integration change]

## Completed paths and proven evidence

| End-to-end path or setup claim | Evidence source | Safe observed fact | Timestamp/correlation | Classification |
| --- | --- | --- | --- | --- |
| [claim] | [local log / tunnel result / MCP result / records report] | [fact] | [time/value] | proven |

## Unproven paths and missing evidence

| End-to-end path | Evidence collected | Missing or limited evidence | Classification | Next action |
| --- | --- | --- | --- | --- |
| [claim] | [safe facts] | [missing source or provider limitation] | unproven / delayed / blocked | [specific action] |

## App-to-App Voice evidence

### Local Answer webhook evidence

- **Route:** `GET /voice/answer`
- **Safe local observation:** [timestamp, route, status, safe correlation, and NCCO-response result; or unavailable]
- **Classification:** [proven / unproven / blocked]

### Local Event webhook evidence

- **Route:** `ALL /voice/event`
- **Safe local observation:** [timestamp, method, route, event status, and safe correlation; or unavailable]
- **Classification:** [proven / unproven / blocked]

### Tunnel delivery evidence

- **Provider result:** [matching Answer/Event delivery record, or provider limitation]
- **Correlation with local evidence:** [matching / not matching / unavailable]
- **Classification:** [proven only when required tunnel and local evidence agree; otherwise unproven]

### Vonage records-report evidence

- **Report query/result:** [safe matching in-app Voice result, delayed result, no match, or unavailable]
- **Classification:** [proven / unproven / delayed / blocked]
- **Next action:** [specific available next action]

## Blockers and next steps

| Blocker or failure | Evidence collected first | Demo-scoped remedy or user action | Status |
| --- | --- | --- | --- |
| [blocker] | [local/tunnel/MCP/records facts or limitations] | [target, current-tunnel, or associated-application action] | [pending / blocked / resolved] |

## Documentation used for recovery

- **Vonage concept:** [concept or not needed]
- **Docs MCP result:** [official documentation link returned by `vonage-docs`, or documented lookup limitation]

## Temporary local MCP override

- **Override status:** [not needed / proposed / confirmed / active / removed]
- **Affected local agent-client setting:** [path or not applicable]
- **Local build entry point:** [safe local path or not applicable]
- **Exact removal action:** Remove the temporary local `vonage-api` override entry, or restore its released configuration to `"command": "npx"` with `"args": ["-y", "@vonage/vonage-mcp-server-api-bindings"]`, then restart or reload the MCP server.
- **Removal result or next action:** [completed timestamp, or the action still required]
```

For App-to-App Voice, do not mark the Alice-to-Bob path proven from a browser report, local startup output, a tunnel URL, or a successful webhook configuration alone. The Answer and Event delivery claims require their specified local and tunnel evidence. The records-report section may remain `delayed` or `unproven` when no matching in-app Voice record is available.
