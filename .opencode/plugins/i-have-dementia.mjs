// i-have-dementia OpenCode plugin.
// Adapted from the OpenCode plugin in ayghri/i-have-adhd by Ayoub Ghriss (MIT);
// rewritten for the dementia skill and companion knowledge skill.
// OpenCode V1 (1.18.29+) uses server(); V2 uses setup().
// Both register the skills, slash command, and opt-in always-on hook.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.resolve(__dirname, '../../skills');
const primarySkillPath = path.join(skillsDir, 'i-have-dementia', 'SKILL.md');
const knowledgeSkillPath = path.join(skillsDir, 'alzheimers-dementia', 'SKILL.md');
const commandPath = path.join(__dirname, '..', 'command', 'i-have-dementia.md');

const SKILL_ID = 'i-have-dementia';
const SKILLS = [
  {
    id: 'i-have-dementia',
    description:
      'Shape output for a reader living with dementia or caring for someone who is: lead with the answer, one idea at a time, restate context, never quiz memory, calm plain language.',
    path: primarySkillPath,
  },
  {
    id: 'alzheimers-dementia',
    description:
      "Understand Alzheimer's disease and other dementias: types, stages, diagnosis, treatments, communication, red flags, UK law, benefits and carer support.",
    path: knowledgeSkillPath,
  },
];

async function commandDefinition() {
  const raw = await fs.promises.readFile(commandPath, 'utf8');
  const match = raw.match(/^---[^\S\r\n]*\r?\n([\s\S]*?)\r?\n---[^\S\r\n]*(?:\r?\n|$)([\s\S]*)$/);
  if (!match) throw new Error('Missing command frontmatter');
  return { ...JSON.parse(match[1]), template: match[2].trim() };
}

const flagPath = path.join(
  process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'),
  'opencode',
  '.i-have-dementia-always',
);

function stripFrontmatter(raw) {
  return raw
    .replace(/^---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*(?:\r?\n|$)/, '')
    .replace(/(?:\r?\n)+$/, '');
}

function rulesetBody() {
  return stripFrontmatter(fs.readFileSync(primarySkillPath, 'utf8'));
}

function alwaysOnInjection() {
  try {
    if (!fs.existsSync(flagPath)) return null;
    const header =
      'DEMENTIA MODE ACTIVE (always-on). The ruleset below applies to every ' +
      'response. "stop dementia mode" or "normal mode" turns it off for this ' +
      'session; delete ' + flagPath + ' to turn always-on off for good.';
    return header + '\n\n' + rulesetBody();
  } catch {
    return null;
  }
}

async function registerSkills(ctx) {
  for (const skill of SKILLS) {
    try {
      const content = stripFrontmatter(fs.readFileSync(skill.path, 'utf8'));
      await ctx.skill.transform((editor) => {
        if (editor.get(skill.id)) return;
        editor.add({
          id: skill.id,
          name: skill.id,
          description: skill.description,
          path: skill.path,
          content,
        });
      });
    } catch {
      // Keep the rest of the plugin available if one skill fails to register.
    }
  }
}

export default {
  id: SKILL_ID,

  async setup(ctx) {
    await registerSkills(ctx);

    try {
      const command = await commandDefinition();
      await ctx.command.transform((editor) => {
        editor.add({
          name: SKILL_ID,
          description: command.description,
          execute: ({ sessionID, prompt, delivery }) =>
            ctx.session.prompt({
              ...prompt,
              sessionID,
              text: prompt.text ? `${command.template}\n\n${prompt.text}` : command.template,
              delivery,
            }),
        });
      });
    } catch {
      // Keep skill discovery available if command registration fails.
    }

    try {
      await ctx.session.hook('context', (event) => {
        const injected = alwaysOnInjection();
        if (!injected) return;
        event.system.push({ type: 'text', text: injected });
      });
    } catch {
      // Optional hook failures must not block plugin loading.
    }
  },

  async server() {
    return {
      config: async (config) => {
        config.skills = config.skills || {};
        config.skills.paths = config.skills.paths || [];
        if (!config.skills.paths.includes(skillsDir)) config.skills.paths.push(skillsDir);

        try {
          config.command = config.command || {};
          if (!config.command[SKILL_ID]) {
            config.command[SKILL_ID] = await commandDefinition();
          }
        } catch {
          // Keep skill discovery available if command registration fails.
        }
      },

      'experimental.chat.system.transform': async (_input, output) => {
        const injected = alwaysOnInjection();
        if (!injected) return;

        if (output.system.length > 0) {
          output.system[output.system.length - 1] += '\n\n' + injected;
        } else {
          output.system.push(injected);
        }
      },
    };
  },
};
