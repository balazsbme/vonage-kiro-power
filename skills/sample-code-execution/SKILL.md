---
name: sample-code-execution
description: 'Assess, prepare, run, demonstrate, verify, and troubleshoot a published Vonage sample application with approval gates and evidence-based reporting. Use when the user asks to run, demonstrate, verify, or troubleshoot a Vonage sample application.'
---

# Execute a Vonage Sample

Guide a safe, evidence-based run of a published Vonage or Vonage Community sample. Start with a generic published-sample assessment. Use the App-to-App Voice JavaScript profile as the initial target when no other target is selected. The default for that profile is `user-performs-actions/agent-verifies`.

## Reference Files

- [Prerequisite assessment and approval gates](references/prerequisite-assessment.md)
- [App-to-App Voice JavaScript procedure](references/app-to-app-voice-javascript.md)
- [Demo-scoped recovery and execution report](references/error-recovery-and-report.md)

The references own the detailed assessment, target procedure, recovery outcomes, and report template. Do not repeat generic onboarding workflow content here.

## Ordered workflow

Advance only when the current gate is complete. A stop blocks its dependent action and is recorded for the final report; it does not justify bypassing a gate.

1. **Credential gate.** Before any execution action, call `get-balance` through `vonage-api`. Record and display only the returned balance amount and observation time. Do not infer or display a currency. If the call fails, display the credential-gate recovery message from the prerequisite reference exactly and halt all execution actions until a new `get-balance` call succeeds. If absent currency materially leaves a prerequisite or charge-risk decision uncertain, record an Open Question and resolve it before the dependent action.
2. **Assess the selected published sample.** Record its repository and documentation locations, server and client components, runtime/toolchain and SDK requirements, available MCP setup actions, public-HTTPS need, autonomous proof boundaries, required user actions, account risks, and reversal needs. For the initial App-to-App target, use the target reference: Express on port 3000, Vonage Client SDK, separate Alice and Bob users and JWTs, and the in-app Voice path that does not require a purchased number.
3. **Check prerequisites without changing the machine.** Check required runtimes, package manager, SDK tooling, `cloudflared`, and `ngrok` before their dependent actions. Never install, update, or upgrade them. If one is missing, identify the blocked action, ask the user to install it, and retain assessment, documentation, approval, and other non-dependent work.
4. **Resolve only blocking Open Questions.** Ask for information or a tunnel-provider choice only when it is unavailable from the sample, documentation, account, or local checks and blocks a dependent action. Ask the user to choose `full automation where feasible and approved` or `user-performs-actions/agent-verifies` only when the automation level remains an Open Question. Do not collect preferences when no Open Question exists.
5. **Select and prepare the feasible path.** Select the preferred available tunnel provider, or the sole compatible provider, and obtain its HTTPS tunnel URL before proposing webhook configuration. Create/select applications and Client SDK users through `vonage-api`, start local components only after their prerequisites are available, and record safe results for automated setup actions. Do not use Dashboard-manual or CLI fallback for setup. A temporary local MCP override is permitted only when the released package lacks a required tool, its local build exists, and the user explicitly confirms the documented current-demo local setting change. Never edit the Power's shipped `mcp.json`.
6. **Stop for each applicable confirmation.** Obtain a distinct explicit confirmation before a long-lived application or webhook change, a number purchase, a chargeable action, or a temporary local MCP override. Before a chargeable action, refresh `get-balance`, show the amount-only observation and charge risk, and resolve any material missing-currency Open Question. Do not infer a confirmation from an earlier approval. Without confirmation, leave that action pending and state it as the next action. The App-to-App call can be chargeable even though it needs no number purchase.
7. **Demonstrate and verify.** Automate an action only when it is feasible, approved, and has an identified autonomous proof path. Record the safe MCP result, local observation, tunnel result, or records-report result. For every required manual action, give the user numbered instructions and the exact evidence the agent will inspect. For App-to-App, the user opens and authenticates Alice and Bob, Alice calls Bob, and Bob answers; the agent verifies the specified Answer/Event tunnel and local-server evidence, then queries `get-records-report` for available in-app Voice evidence.
8. **Troubleshoot and report.** On a demo-scoped failure, first collect applicable local-server output, tunnel result or limitation, MCP result, and records-report result. Limit every remedy to the target sample, current local demonstration, current tunnel integration, or directly associated application configuration. Follow the recovery reference for HTTP outcomes and Docs MCP lookup. End every execution, blocked run, or user stop with the mandatory evidence-based execution report. It must distinguish proven, unproven, and blocked paths; name missing evidence and next actions; record confirmations, amount-only balance observation, and resources used; and include the exact removal action for any local override.

## MCP tool mapping

Use `vonage-api` tools for account and resource operations. Use no Dashboard-manual or CLI alternative when a required MCP tool is unavailable; record the action as blocked instead.

| Need | MCP tool and rule |
| --- | --- |
| Credential and charge-risk gate | `get-balance` before every execution action and refreshed immediately before a chargeable action. |
| Voice application setup | `create-application` for a new Voice-capable application, or `update-application-voice-webhooks` after a tunnel URL exists and the associated long-lived configuration change is explicitly confirmed. |
| Client SDK identities | `create-client-sdk-user`, `list-client-sdk-users`, and `delete-client-sdk-user` only as required by the selected sample. |
| Client SDK authentication | `generate-client-sdk-user-jwt` for each selected managed user. Keep JWT values out of logs, assessment, evidence, and report. |
| Available activity evidence | `get-records-report` after the relevant demonstration action. A report result is evidence only for the outcome it observes. |
| Vonage concepts needed for setup or recovery | Query `vonage-docs`, then include the returned official documentation link in user-facing guidance. |

## Evidence rule

A successful setup result, local-server startup, tunnel URL, browser report, or webhook configuration alone does not prove an end-to-end path. Claim an outcome as proven only when its assessment-defined, safe, time-bound evidence is recorded. When the path requires multiple sources, all required sources must agree. Otherwise classify it as unproven or blocked and identify the missing evidence or next action.
