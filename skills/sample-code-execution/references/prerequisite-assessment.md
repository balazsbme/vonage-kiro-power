# Prerequisite Assessment and Approval Gates

Complete this assessment before any execution action for a published Vonage sample. An execution action includes creating or changing account resources, starting local components or a tunnel, configuring webhooks, generating sample credentials, purchasing a number, or initiating a sample path. Do not use a Dashboard-manual or CLI setup fallback. Use available `vonage-api` MCP tools; if a required tool is unavailable, leave its action blocked and record the next action.

## Filled-before-action assessment

Start with this template. Replace every `[pending]` value with a fact, an explicit approval status, or a blocked/Open Question record before the related execution action. Do not put API credentials, private keys, JWTs, tunnel credentials, or other sensitive values in this assessment or its evidence.

| Field | Record before the related action |
| --- | --- |
| Assessment status | `[pending / complete / blocked]`, assessor, and timestamp. |
| Target sample | Repository URL or local path, revision when relevant, and selected sample documentation URL. |
| Components | Required server components, client components, local routes/ports, and each applicable Vonage SDK. |
| Runtime toolchain | Required runtime, package manager, SDK tooling, and executable checks. For each, record `available` or `missing`, the observed version when available, and the actions that remain available when missing. |
| Credential gate | `get-balance` result: `[success / failed]`; **API-returned balance amount only**: `[amount]`; observation timestamp. Do not infer, store, or display a currency. |
| MCP setup actions | Each available `vonage-api` tool that can create, select, configure, inspect, or report for this target; the intended input values; and whether it changes a long-lived resource. |
| Public HTTPS and tunnel | Whether public HTTPS is required; cloudflared check; ngrok check; resolved preference; selected provider; and tunnel URL after it exists. |
| Autonomous proof | Each precise outcome that tools, safe local logs, or tunnel delivery records can prove, the source, and the evidence needed. |
| User-performed actions | Each required browser, device, or human action and the exact agent verification method. |
| Account risk | Each chargeable path, number-purchase need, long-lived application/webhook change, returned balance amount observation, charge-risk warning, and its separate confirmation status. |
| Automation decision | Resolved automation level, feasibility rationale, user preference when requested, and any additional approved automation with its autonomous proof path. |
| Temporary local override | `[not needed / proposed / confirmed / active / removed]`, local build entry point, affected agent-client setting, confirmation, and removal action. |
| Open Questions | For every unresolved item: question, source of uncertainty, dependent action, answer or blocked status, and timestamp. |
| Evidence handoff | Safe evidence records collected so far, unproven outcomes, and the report or troubleshooting next action. |

### Balance and missing-currency rule

Record and show the balance amount exactly as returned by `get-balance`. Do not add a currency field, guess a currency from account context, obtain one from another source, or show one to the user.

If the absent currency makes a prerequisite decision or charge-risk decision materially uncertain, add an Open Question before its dependent action. For example: `Can the proposed chargeable action proceed when only the API-returned balance amount is available and no currency was returned?` Keep the dependent action blocked until the user resolves that question. A currency absence that does not affect a decision is not a reason to collect a preference.

## Ordered state machine

Advance only when the current state's completion condition is met. A stop condition blocks the named dependent action, not unrelated assessment or documentation work.

| State | Required work | Completion condition | Stop condition and next action |
| --- | --- | --- | --- |
| `credential-gate` | Call `get-balance` through `vonage-api` before **any** execution action. Record only the API-returned balance amount and timestamp. | The call succeeds and any material missing-currency Open Question is recorded. | If it fails, display the recovery wording below exactly and halt. After the user completes recovery, re-run `get-balance`. |
| `assess-target` | Fill target repository/docs, components, required toolchain, MCP setup actions, autonomous proof boundaries, user actions, risks, and public-HTTPS need. | Each assessment field is factual, pending, or an Open Question with a dependent action. | Do not start a local server, tunnel, configure an account resource, or exercise the sample while required facts are missing. Resolve them in `resolve-open-questions`. |
| `check-local-prerequisites` | Check, without changing the machine, every required runtime/toolchain executable and, when public HTTPS is required, both `cloudflared` and `ngrok`. Record availability and version if observable. | All dependencies for the intended action are available, or their dependent actions are marked blocked. | Never install or update a runtime, package manager, SDK, cloudflared, or ngrok. Ask the user to install the missing prerequisite and list remaining assessment, documentation, and non-dependent actions. |
| `resolve-open-questions` | Ask only for information unavailable from the target, its documentation, account state, or the local checks that blocks a dependent action. Ask for an automation level only when it remains an Open Question. | Every blocking question has an answer or the dependent action is marked blocked. | Do not collect preferences when no Open Question exists. Do not advance a dependent action on an assumed answer. |
| `select-tunnel` | Apply the selected provider rule below when public HTTPS is needed. Create no webhook configuration until a selected provider has produced a tunnel URL. | A compatible provider and tunnel URL are recorded, or the public-HTTPS path is blocked. | If both providers are unavailable, explain the public-HTTPS requirement, ask the user to install one, and retain only assessment, documentation, and other non-tunnel actions. |
| `confirm` | Present every applicable sensitive action separately using the confirmation matrix. State the exact intended resource/value, risk, and reversal or next action. | A distinct explicit confirmation is recorded for each applicable action. | Missing, declined, expired, or materially changed approval leaves only that action pending. No earlier or unrelated approval implies another approval. |
| `prepare` | After its prerequisites and confirmation are complete, create/select application and users through `vonage-api`, start local components, obtain the tunnel URL, configure approved webhooks, and obtain required sample credentials. Record the safe MCP or local result for each automated step. | The prepared target has the evidence required to begin its approved demonstration path. | Stop each failed or unapproved step. Do not use a Dashboard or CLI fallback. Hand the recorded blocker and next action to `report`. |
| `demonstrate` | Perform only feasible, approved automation. For a required manual step, give the user numbered actions and the exact evidence the agent will inspect. | The autonomous action completes or the user reports the manual result. | A chargeable path remains blocked until its separate confirmation. Unobservable outcomes remain unproven. |
| `verify-and-handoff` | Collect the relevant safe local-server output, tunnel delivery/result, MCP result, and available records-report result. Compare each against the stated proof boundary. | Each outcome is marked proven, unproven, or blocked with evidence or missing evidence. | A demo-scoped failure goes to troubleshooting with the collected evidence. Otherwise hand the completed assessment and evidence to the execution report. |
| `report` | Hand off the target/docs, selected automation level, user actions, account-risk and approval status, resource identifiers/URLs used, evidence, blockers, next actions, and local-override status/removal action. | The report distinguishes proven outcomes from unproven outcomes. | End the run. Do not claim an end-to-end outcome without its recorded evidence. |

## Credential-gate recovery

When `get-balance` fails, display this existing recovery message exactly and do not continue until the user confirms the recovery steps and a new `get-balance` call succeeds:

> **Your Vonage credentials are not configured yet.** To fix this, add the following to the `.env` file in this plugin's data directory (the plugin README shows where your agent client keeps it):
>
> ```text
> VONAGE_API_KEY=your_api_key_here
> VONAGE_API_SECRET=your_api_secret_here
> ```
>
> You can find both values at [https://dashboard.nexmo.com/settings](https://dashboard.nexmo.com/settings).
>
> Once you have saved the file, **restart your agent client** so the `vonage-api` server picks up the new environment variables, then try again.

The canonical credential gate is also available at [../../get-started/references/credential-gate.md](../../get-started/references/credential-gate.md). Do not run another workflow or dependent action while this gate is blocked.

## Open Questions and automation decision

An Open Question is required only when missing information blocks a dependent action. Record the question before asking it and include the dependent action. Useful categories include:

- target/documentation conflict or a missing required component;
- an unavailable runtime, package manager, SDK, tunnel provider, or MCP tool;
- tunnel-provider preference when more than one compatible provider is available;
- the user's approval for a sensitive action;
- a material prerequisite or charge-risk uncertainty caused by the absence of API-returned currency; and
- automation feasibility, where an outcome cannot be proven from safe local observations, tunnel records, or MCP results.

When automation level is an Open Question, ask the user to choose exactly one:

1. `full automation where feasible and approved`
2. `user-performs-actions/agent-verifies`

If there is no Open Question, proceed without asking for preferences. Select additional automation only when the assessment identifies a feasible autonomous proof path and the necessary separate approval is recorded. Otherwise retain `user-performs-actions/agent-verifies` for the affected action and supply a numbered user action plus verification method.

## Local toolchain and tunnel checks

Check required executables and versions read-only before their dependent action. A check answers whether the local runtime, package manager, SDK tooling, `cloudflared`, or `ngrok` is already available. It never installs, updates, upgrades, or configures any of them.

For a missing runtime/toolchain, record:

- the missing executable and the target action it blocks;
- that the user must install it before the local-server path can continue; and
- remaining actions, such as assessment, documentation lookup, credential assessment, approval collection, and evidence-plan preparation.

For a target that requires public HTTPS, check both tunnel providers before configuring a webhook:

| Availability and preference | Selection or stop rule |
| --- | --- |
| Preferred provider is available | Select that provider. |
| Only one provider is available and no preference conflicts | Select the available provider. |
| Both are available but the user's preference is unresolved or conflicts with availability | Create an Open Question and wait for the choice. |
| Neither is available | Explain that the platform must reach the local callback through public HTTPS. Do not install either provider. Block tunnel creation and webhook configuration, ask the user to install cloudflared or ngrok, and list non-tunnel actions that remain available. |

Record the provider and temporary HTTPS URL only after the selected provider actually creates it. A tunnel URL is a prerequisite for webhook configuration, not proof that the sample path succeeded.

## Separate confirmation matrix

Use a direct yes/no request that names one action. Record the user's affirmative response, timestamp, intended values, and reversal or next action. Do not combine confirmations or infer one from a general request to run the sample. Immediately before a chargeable action, call or refresh `get-balance`, show only its API-returned balance amount, and resolve any material missing-currency Open Question.

| Action | Required prompt content | Do not execute without | Reversal or next-action record |
| --- | --- | --- | --- |
| Chargeable call or other chargeable path | Show the current API-returned balance amount, state the specific charge risk, and state any material missing-currency Open Question. | Explicit confirmation for this chargeable path, after all material currency uncertainty is resolved. | Record approval status. If absent/declined, leave the call pending and state that confirmation is the next action. |
| Number purchase | Show the selected number and cost returned by the available search result. | Explicit confirmation for this exact purchase. | Record approval and selected number/cost. If absent/declined, leave purchase pending. |
| Long-lived application or webhook configuration | Show the exact application identifier or planned application and the Answer/Event webhook values to be created or changed. | Explicit confirmation for this resource/configuration change. | Record approval and the intended values. If values change, ask again before the changed operation. |
| Temporary local MCP override | Show the active agent-client setting file, local entry point, planned replacement, current-demo limit, and removal action. | Explicit confirmation for this local configuration edit. | Record approval and the exact removal action. If absent/declined, keep the released package configuration active. |

A number purchase may be unnecessary for a target. Record that conclusion rather than requesting an irrelevant purchase confirmation. For the App-to-App Voice target, the in-app path does not require a purchased number; a Voice call can still be chargeable and therefore needs its own confirmation.

## Temporary local MCP server override

Use this exception only when the released `vonage-api` package lacks a required MCP tool before that package is published. It is a reversible, current-demo local agent-client change. It never changes `vonage-kiro-power/mcp.json`, the shipped Power configuration, another machine, or a committed project file.

1. **Check the local build prerequisite.** Verify that the local `vonage-mcp-server-api-bindings` build already succeeded and that its generated entry point exists at `build/index.js`. If it is absent, the override is blocked. Do not install Node, npm, dependencies, or any other tool as part of this procedure.
2. **Identify the active local setting.** Identify the active agent-client MCP configuration file before proposing an edit. For Kiro, this is normally `~/.kiro/settings/mcp.json`; another client uses its documented local MCP settings file. Record the actual setting location and save its released `vonage-api` entry for restoration.
3. **Show the exact proposed replacement.** Preserve the existing `type` and environment values. Outside the temporary local setting, retain the released entry:

   ```json
   {
     "command": "npx",
     "args": ["-y", "@vonage/vonage-mcp-server-api-bindings"]
   }
   ```

   For the confirmed current demonstration only, replace the local `vonage-api` launch command and arguments with:

   ```json
   {
     "command": "node",
     "args": ["/absolute/path/to/vonage-mcp-server-api-bindings/build/index.js"]
   }
   ```

4. **Obtain the override confirmation.** Ask for explicit confirmation after showing the setting location, local path, replacement, scope, and removal action. Do not edit the agent-client configuration unless the user confirms.
5. **Apply only for this demonstration and reload.** After confirmation, apply or ask the user to apply the approved local setting change, then restart or reload the MCP server. Do not propagate, commit, or retain it beyond this demonstration.
6. **Restore the released package entry.** At the end of the demonstration, remove the temporary local `vonage-api` override entry or restore `"command": "npx"` with `"args": ["-y", "@vonage/vonage-mcp-server-api-bindings"]`, then restart or reload the MCP server. Record whether removal completed; if not, make this exact restoration the report's next action.

## Evidence handoff

For every automated action and every claimed end-to-end outcome, record a safe, time-bound evidence item before handing off to troubleshooting or the execution report:

| Evidence field | Record |
| --- | --- |
| Claim or outcome | The exact setup result or end-to-end behavior being assessed. |
| Source | MCP result, local-server output, tunnel request/result, or available records report. |
| Timestamp and correlation | Observation time and a safe request/call correlation value when available. |
| Observed fact | The relevant response, route, identifier, or status, excluding sensitive values. |
| Classification | `proven`, `unproven`, or `blocked`. |
| Missing evidence or next action | What must happen or be collected to change the classification. |

A successful setup call proves only that setup call. It does not prove a client-to-platform path. If an outcome needs more than one source, record all required sources and mark the outcome unproven until they agree. On a demo-scoped failure, hand off the local result, tunnel result, MCP result, available records-report result, blocked prerequisite, and proposed next action without widening the change beyond the current sample, current tunnel integration, or directly associated application configuration.
