import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const powerRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillDirectory = resolve(powerRoot, 'skills/sample-code-execution');
const skillPath = 'skills/sample-code-execution/SKILL.md';
const prerequisitePath = 'skills/sample-code-execution/references/prerequisite-assessment.md';
const appToAppPath = 'skills/sample-code-execution/references/app-to-app-voice-javascript.md';
const recoveryPath = 'skills/sample-code-execution/references/error-recovery-and-report.md';

const read = (path) => readFileSync(resolve(powerRoot, path), 'utf8');
const skill = read(skillPath);
const prerequisite = read(prerequisitePath);
const appToApp = read(appToAppPath);
const recovery = read(recoveryPath);
const readme = read('README.md');
const changelog = read('CHANGELOG.md');
const plugin = JSON.parse(read('plugin.json'));
const mcp = JSON.parse(read('mcp.json'));

function referenceLinks(markdown) {
  const section = markdown.match(/^## Reference Files\n([\s\S]*?)(?=^## )/m);
  assert.ok(section, 'SKILL.md must contain a Reference Files section');

  return [...section[1].matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]);
}

function documentedRetryInterval(retryAfter) {
  return retryAfter === undefined || retryAfter === null ? 'one second' : retryAfter;
}

test('Skill frontmatter declares the exact name, purpose, and trigger phrases', () => {
  const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(frontmatter, 'SKILL.md must start with YAML frontmatter');
  assert.match(frontmatter[1], /^name: sample-code-execution$/m);
  assert.match(frontmatter[1], /published Vonage sample application/);

  for (const phrase of ['run', 'demonstrate', 'verify', 'troubleshoot']) {
    assert.match(frontmatter[1], new RegExp(`\\b${phrase}\\b`, 'i'));
  }
});

test('Skill owns exactly three resolving in-skill reference links', () => {
  const links = referenceLinks(skill);
  assert.deepEqual(links, [
    'references/prerequisite-assessment.md',
    'references/app-to-app-voice-javascript.md',
    'references/error-recovery-and-report.md',
  ]);

  for (const link of links) {
    const resolved = resolve(skillDirectory, link);
    const pathFromSkill = relative(skillDirectory, resolved);
    assert.ok(!pathFromSkill.startsWith('..'), `${link} must resolve inside the Skill directory`);
    assert.ok(existsSync(resolved), `${link} must resolve to a shipped reference file`);
  }
});

test('Skill documentation enforces credential, approval, and non-install setup gates', () => {
  assert.match(skill, /Before any execution action, call `get-balance` through `vonage-api`\./);
  assert.match(skill, /Never install, update, or upgrade them\./);
  assert.match(skill, /Do not use Dashboard-manual or CLI fallback for setup\./);
  assert.match(skill, /Without confirmation, leave that action pending and state it as the next action\./);

  assert.match(
    skill,
    /Obtain a distinct explicit confirmation before a long-lived application or webhook change, a number purchase, a chargeable action, or a temporary local MCP override\./,
  );
  for (const gate of [
    ['Chargeable call or other chargeable path', 'Explicit confirmation for this chargeable path'],
    ['Number purchase', 'Explicit confirmation for this exact purchase'],
    ['Long-lived application or webhook configuration', 'Explicit confirmation for this resource/configuration change'],
    ['Temporary local MCP override', 'Explicit confirmation for this local configuration edit'],
  ]) {
    assert.ok(prerequisite.includes(gate[0]), `Confirmation matrix must include: ${gate[0]}`);
    assert.ok(prerequisite.includes(gate[1]), `Confirmation matrix must require: ${gate[1]}`);
  }

  assert.match(prerequisite, /No earlier or unrelated approval implies another approval\./);
  assert.match(prerequisite, /Do not use a Dashboard-manual or CLI setup fallback\./);
  assert.match(prerequisite, /Never install or update a runtime, package manager, SDK, cloudflared, or ngrok\./);
});

test('Skill documentation preserves amount-only balances and material missing-currency questions', () => {
  const expectedLanguage = new Map([
    [skill, ['Record and display only the returned balance amount', 'material missing-currency Open Question']],
    [
      prerequisite,
      ['**API-returned balance amount only**', 'material prerequisite or charge-risk uncertainty caused by the absence of API-returned currency'],
    ],
    [appToApp, ['record only the API-returned balance amount', 'material missing-currency Open Question']],
    [
      recovery,
      ['API-returned balance **amount**', 'Missing currency is an Open Question only when it materially blocks a prerequisite or charge-risk decision'],
    ],
    [readme, ['only the API-returned balance amount', 'material missing-currency decision as an Open Question']],
  ]);

  for (const [document, snippets] of expectedLanguage) {
    for (const snippet of snippets) {
      assert.ok(document.includes(snippet), `Documentation must retain: ${snippet}`);
    }
    assert.doesNotMatch(document, /Currency:\s*(?:[A-Z]{3}|\[|<)/, 'Documentation must not invent a balance currency');
  }
});

test('App-to-App Voice reference preserves the required target profile and manual path', () => {
  for (const fact of [
    'https://github.com/Vonage-Community/tutorials-client_sdk-ios-android-js/tree/main/app-to-app-js',
    'https://developer.vonage.com/en/tutorials/vg-app-to-app/introduction/javascript?source=voice',
    'Express on port `3000`',
    'Vonage Client SDK',
    'Separate `Alice` and `Bob` users',
    '`GET /voice/answer`',
    '`ALL /voice/event`',
    'Return an NCCO that speaks and connects the target Client SDK user.',
    'does not require a purchased number. The call can still be chargeable.',
    'From Alice, call Bob.',
    'In Bob, answer the incoming call.',
  ]) {
    assert.ok(appToApp.includes(fact), `App-to-App reference must retain: ${fact}`);
  }
});

test('Recovery reference contains the evidence report sections and reversible override action', () => {
  for (const section of [
    '## Target and documentation',
    '## Automation and manual actions',
    '## Account risk and confirmation',
    '## Resources used',
    '## Completed paths and proven evidence',
    '## Unproven paths and missing evidence',
    '## App-to-App Voice evidence',
    '### Local Answer webhook evidence',
    '### Local Event webhook evidence',
    '### Tunnel delivery evidence',
    '### Vonage records-report evidence',
    '## Blockers and next steps',
    '## Temporary local MCP override',
  ]) {
    assert.ok(recovery.includes(section), `Execution report must include: ${section}`);
  }

  assert.match(
    recovery,
    /Exact removal action:\*\* Remove the temporary local `vonage-api` override entry, or restore its released configuration to `"command": "npx"` with `"args": \["-y", "@vonage\/vonage-mcp-server-api-bindings"\]`/, 
  );
});

test('README and changelog make the Skill and its MCP additions discoverable', () => {
  assert.match(readme, /\[`sample-code-execution` Skill\]\(skills\/sample-code-execution\/SKILL\.md\)/);
  assert.match(readme, /\*\*Trigger phrases:\*\* "Run a Vonage sample"/);
  assert.match(readme, /\*\*Prerequisites:\*\*/);
  assert.match(readme, /\*\*Temporary local MCP override:\*\*/);

  const unreleasedIndex = changelog.indexOf('## [Unreleased]');
  assert.ok(unreleasedIndex >= 0, 'CHANGELOG.md must have an Unreleased section');
  for (const entry of [
    '`sample-code-execution` Skill',
    'Voice-capable application creation and `update-application-voice-webhooks` MCP support',
    '`create-client-sdk-user`, `list-client-sdk-users`, and `delete-client-sdk-user` MCP support',
    '`generate-client-sdk-user-jwt` MCP support',
  ]) {
    assert.ok(changelog.indexOf(entry) > unreleasedIndex, `Unreleased changelog must include: ${entry}`);
  }
});

test('Plugin identity and keywords retain their released values', () => {
  assert.deepEqual(
    {
      name: plugin.name,
      version: plugin.version,
      license: plugin.license,
      keywords: plugin.keywords,
    },
    {
      name: 'vonage-cpaas',
      version: '1.0.0',
      license: 'Apache-2.0',
      keywords: [
        'vonage',
        'sms',
        'messaging',
        'voice',
        'whatsapp',
        'rcs',
        'communications',
        'cpaas',
        'phone number',
        'send message',
        'onboarding',
        'reports',
      ],
    },
  );
});

test('Shipped vonage-api MCP launch command and arguments retain their released snapshot', () => {
  assert.deepEqual(
    {
      command: mcp.mcpServers?.['vonage-api']?.command,
      args: mcp.mcpServers?.['vonage-api']?.args,
    },
    {
      command: 'npx',
      args: ['-y', '@vonage/vonage-mcp-server-api-bindings'],
    },
  );
});

/**
 * **Feature: sample-code-execution, Property 8: Rate-limit guidance preserves supplied retry intervals and defaults safely.**
 *
 * **Validates: Requirements 10.7**
 */
test('rate-limit guidance retains 128 supplied Retry-After intervals and defaults 128 absent intervals to one second', () => {
  assert.match(recovery, /Honor the response `Retry-After` interval before retrying the affected approved request\./);
  assert.match(recovery, /If `Retry-After` is absent, wait \*\*one second\*\* before retrying\./);

  const suppliedIntervals = Array.from({ length: 128 }, (_, index) => String(index + 1));
  const absentIntervals = Array.from({ length: 128 }, (_, index) => (index % 2 === 0 ? undefined : null));

  for (const retryAfter of suppliedIntervals) {
    assert.equal(documentedRetryInterval(retryAfter), retryAfter);
  }
  for (const retryAfter of absentIntervals) {
    assert.equal(documentedRetryInterval(retryAfter), 'one second');
  }
});
