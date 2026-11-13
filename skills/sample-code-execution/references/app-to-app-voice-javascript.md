# App-to-App Voice JavaScript Reference

Use this target profile only with the completed gates in [Prerequisite Assessment and Approval Gates](prerequisite-assessment.md). This reference defines a future, approved demonstration procedure. Reading or applying this reference does **not** automate a browser, start a local server or tunnel, alter a published sample, or place a call.

## Target profile

| Item | Required value |
| --- | --- |
| Published sample | [App-to-App Voice JavaScript sample](https://github.com/Vonage-Community/tutorials-client_sdk-ios-android-js/tree/main/app-to-app-js) |
| Sample guide | [App-to-App Voice JavaScript guide](https://developer.vonage.com/en/tutorials/vg-app-to-app/introduction/javascript?source=voice) |
| Local server | Express on port `3000` |
| Runtime and package manager | Node.js JavaScript runtime and the sample's existing npm package-manager workflow |
| Browser client library | Vonage Client SDK |
| Client SDK users | Separate `Alice` and `Bob` users, each with a separately generated current User JWT |
| Default automation level | `user-performs-actions/agent-verifies` |
| Number requirement | The in-app Voice path does not require a purchased number. The call can still be chargeable. |

Do not infer a balance currency. Before an execution action, complete the `get-balance` credential gate and record only the API-returned balance amount. Immediately before the chargeable call path, refresh that observation, state the charge risk, resolve any material missing-currency Open Question, and obtain explicit confirmation for that call.

## Prepared target behavior

After the runtime and package-manager checks succeed, configure the current local Express sample for port `3000`:

| Route | Required behavior | Safe local evidence |
| --- | --- | --- |
| `GET /voice/answer` | Return an NCCO that speaks and connects the target Client SDK user. | Timestamp, route, request/correlation identifier when available, and that the NCCO response was returned. |
| `ALL /voice/event` | Accept Voice event deliveries for every HTTP method and write safe event details to local-server output. | Timestamp, method, route, event status, and a safe correlation identifier when available. |

Never log a User JWT, application private key, API credential, tunnel credential, authorization header, or full request payload when it can contain one. A safe local log demonstrates receipt; it does not make an unobserved browser action proven.

Use `create-client-sdk-user` or select existing managed users for `Alice` and `Bob`. Obtain a distinct User JWT for each identity with `generate-client-sdk-user-jwt`. Keep each JWT private to its intended browser client and out of the assessment, tunnel records, local logs, and execution report.

## Prerequisites, provider selection, and webhook confirmation

Follow the prerequisite reference in order before any preparation action:

1. Complete the credential gate. If `get-balance` fails, display that reference's credential recovery message exactly and halt dependent actions.
2. Assess the current local sample, Node.js, and npm without installing or updating anything. If the runtime or package manager is unavailable, block the local-server path, ask the user to install it, and retain assessment, documentation, approval, and evidence-planning work.
3. Check both `cloudflared` and `ngrok` without installing either. Public HTTPS is required because the Voice platform must reach the local Answer and Event routes. If neither is available, block tunnel and webhook work, ask the user to install one, and retain non-tunnel work.
4. Select an available provider only under the resolved-preference rules in the prerequisite reference. A selected provider must create a current HTTPS tunnel URL before the webhook configuration is proposed.
5. Form the proposed callback URLs from that current tunnel URL: `GET <tunnel-url>/voice/answer` and `ALL <tunnel-url>/voice/event`.
6. Before creating a Voice application or changing an application's Voice webhooks, show the exact application or planned application plus both callback URLs and obtain explicit confirmation for that long-lived configuration change. Then use the applicable `vonage-api` application tool. Do not use a Dashboard-manual or CLI fallback.
7. Create/select Alice and Bob and generate their separate JWTs only after their dependent prerequisites are complete. Record safe MCP results, never token values.

A tunnel URL is a prerequisite for webhook configuration, not proof that a webhook was delivered or that a call worked.

## Current-local-copy tunnel adaptation

The published sample's localtunnel flow may be adapted only after a selected `cloudflared` or `ngrok` provider has produced the current tunnel URL. Limit the adaptation to the current local copy and this demonstration:

- Replace only the localtunnel URL integration needed to direct Voice Answer and Event callbacks to the selected tunnel URL.
- Preserve the Express port, `GET /voice/answer` NCCO behavior, `ALL /voice/event` safe logging, browser-client behavior, and all unrelated sample behavior.
- Record the original local integration and the current tunnel URL so the local copy can be restored after the demonstration. Do not commit, publish, or present the adaptation as a redesign of the published sample.
- Do not alter a copy, launch a server or tunnel, or configure webhooks until the applicable credential, prerequisite, provider-selection, and explicit long-lived-configuration confirmation gates above are satisfied.

This reference documents that bounded adaptation only. It does not make the adaptation or launch either component.

## Default manual browser procedure

Use these instructions when the resolved automation level is `user-performs-actions/agent-verifies`. Give them only after preparation succeeds and, immediately before Step 3, the user explicitly confirms the chargeable Alice-to-Bob call.

1. Open the Alice browser client and authenticate it with Alice's current User JWT.
   - **Agent verification:** Record the user-reported authentication outcome and the safe MCP evidence that a distinct current JWT was generated for Alice. Do not log or request the JWT. Browser authentication itself remains user-reported unless a separate approved, observable proof path exists.
2. Open the Bob browser client and authenticate it with Bob's current User JWT.
   - **Agent verification:** Record the user-reported authentication outcome and the safe MCP evidence that a distinct current JWT was generated for Bob. Do not log or request the JWT. Browser authentication itself remains user-reported unless a separate approved, observable proof path exists.
3. From Alice, call Bob.
   - **Agent verification:** After the user reports the attempt, inspect the selected provider's available request evidence and the local `GET /voice/answer` log. Mark call initiation proven only when both show the matching Answer delivery and NCCO response.
4. In Bob, answer the incoming call.
   - **Agent verification:** Record Bob's reported result, then inspect the selected provider's available Voice event delivery and the local `ALL /voice/event` log. Mark platform event delivery proven only when both sources show a matching safe event.
5. Tell the agent when the expected call state is reached or an error is observed.
   - **Agent verification:** Collect the safe tunnel and local Answer/Event evidence, then run `get-records-report` for available in-app Voice evidence after the call. Record every result as proven, unproven, delayed, or blocked rather than inferring success from the notification alone.

The agent does not drive either browser, authenticate as Alice or Bob, place the call, or answer it.

## Evidence and provider limitations

Record safe, time-bound evidence with the prerequisite reference's claim, source, timestamp/correlation, observed fact, classification, and next-action fields.

| Outcome | Required evidence | Classification rule |
| --- | --- | --- |
| Answer webhook delivery | Selected provider's request/delivery record for `GET /voice/answer` **and** matching local Answer-route log showing the NCCO response. | `proven` only when both sources agree; otherwise `unproven` with the missing source. |
| Voice event delivery | Selected provider's request/delivery record for `ALL /voice/event` **and** matching safe local Event-route log. | `proven` only when both sources agree; otherwise `unproven` with the missing source. |
| Call activity evidence | A post-call `get-records-report` query for available in-app Voice evidence. | `proven` when a matching record is available. If the report is delayed, omits in-app Voice evidence, or lacks a matching record, record `unproven` or `delayed`, not a failed call. |

Provider evidence depends on the selected provider and its current local setup:

- **cloudflared:** Use provider request/delivery evidence only when the selected cloudflared setup exposes an observable per-request record. If it does not, local route logs can establish local receipt but cannot satisfy the two-source tunnel proof requirement. Record the tunnel-source limitation and mark the affected delivery outcome unproven.
- **ngrok:** Use the ngrok request-inspection record only when it is enabled and observable for the current tunnel. If it is unavailable, inaccessible, or lacks the relevant request, local route logs alone do not prove tunnel delivery. Record the limitation and mark the affected delivery outcome unproven.
- **Either provider:** A startup message, tunnel URL, or successful webhook configuration is not delivery evidence. Never replace missing provider evidence with browser screenshots, token values, or an assumption that the call succeeded.

If an expected log or provider record is missing, retain the current local sample, current tunnel integration, and directly associated application configuration as the troubleshooting boundary. Hand the collected local output, provider result or limitation, applicable MCP result, and available records report to the recovery and execution-report procedure. Do not widen the sample adaptation or initiate another call without a new applicable confirmation.
