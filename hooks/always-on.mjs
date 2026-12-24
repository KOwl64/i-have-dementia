// SessionStart hook: injects the i-have-dementia ruleset when the reader has
// opted in by creating a .i-have-dementia-always flag.
// Adapted from the i-have-adhd hook by Ayoub Ghriss (MIT).
// Looks in:
//   - COPILOT_HOME (or ~/.copilot) when I_HAVE_DEMENTIA_CLIENT=copilot
//   - CLAUDE_CONFIG_DIR (or ~/.claude) otherwise
// Never blocks session start: any failure exits 0.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FLAG_NAME = '.i-have-dementia-always';

function resolveFlagPath(defaultHome) {
  if (process.env.I_HAVE_DEMENTIA_CLIENT === 'copilot') {
    return path.join(process.env.COPILOT_HOME || path.join(os.homedir(), '.copilot'), FLAG_NAME);
  }
  if (process.env.CLAUDE_CONFIG_DIR) {
    return path.join(process.env.CLAUDE_CONFIG_DIR, FLAG_NAME);
  }
  return path.join(defaultHome, '.claude', FLAG_NAME);
}

try {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  // If the flag sits beside a cached copy of this plugin, honour that first.
  const marker = `${path.sep}plugins${path.sep}cache${path.sep}`;
  const cacheIndex = scriptDir.indexOf(marker);
  const cacheFlag =
    cacheIndex > 0 ? path.join(scriptDir.slice(0, cacheIndex), FLAG_NAME) : null;

  let flagPath = resolveFlagPath(os.homedir());
  if (cacheFlag && fs.existsSync(cacheFlag)) flagPath = cacheFlag;
  if (!fs.existsSync(flagPath)) process.exit(0);

  const skillPath = path.join(scriptDir, '..', 'skills', 'i-have-dementia', 'SKILL.md');
  if (!fs.existsSync(skillPath)) process.exit(0);

  const body = fs
    .readFileSync(skillPath, 'utf8')
    .replace(/^---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*(?:\r?\n|$)/, '')
    .replace(/(?:\r?\n)+$/, '');

  const text =
    'DEMENTIA MODE ACTIVE (always-on). The ruleset below applies to every response. ' +
    '"stop dementia mode" or "normal mode" turns it off for this session; delete ' +
    flagPath +
    ' to turn always-on off for good.\n\n' +
    body;

  // Copilot consumes JSON with additionalContext; Claude Code and Codex take plain text.
  process.stdout.write(
    process.env.I_HAVE_DEMENTIA_CLIENT === 'copilot'
      ? `${JSON.stringify({ additionalContext: text })}\n`
      : text,
  );
} catch {
  // Never block session start.
}
process.exit(0);
