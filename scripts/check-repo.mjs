// Basic repository sanity check: manifests parse, skills exist with
// frontmatter, and the OpenCode plugin loads without syntax errors.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];

const manifests = [
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json',
  '.devin-plugin/plugin.json',
  '.agents/plugins/marketplace.json',
  'com.github.copilot/hooks/hooks.json',
  'hooks/hooks.json',
  'package.json',
];

for (const rel of manifests) {
  try {
    JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  } catch (err) {
    failures.push(`${rel}: ${err.message}`);
  }
}

const skills = [
  ['skills/i-have-dementia/SKILL.md', 'i-have-dementia'],
  ['skills/alzheimers-dementia/SKILL.md', 'alzheimers-dementia'],
];

for (const [rel, name] of skills) {
  try {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    if (!text.startsWith('---\n')) failures.push(`${rel}: missing frontmatter`);
    if (!new RegExp(`^name:\\s*${name}$`, 'm').test(text)) {
      failures.push(`${rel}: frontmatter name is not ${name}`);
    }
    if (!/^description:/m.test(text)) failures.push(`${rel}: frontmatter missing description`);
    if (text.split('\n').length < 20) failures.push(`${rel}: unexpectedly short`);
  } catch (err) {
    failures.push(`${rel}: ${err.message}`);
  }
}

try {
  const plugin = await import(pathToFileURL(path.join(root, '.opencode/plugins/i-have-dementia.mjs')).href);
  if (plugin.default?.id !== 'i-have-dementia') failures.push('OpenCode plugin: default export missing id');
} catch (err) {
  failures.push(`OpenCode plugin: ${err.message}`);
}

if (failures.length) {
  console.error('Repository check failed:');
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log(`Repository check passed (${manifests.length} manifests, ${skills.length} skills).`);
