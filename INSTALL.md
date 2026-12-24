# How to install

Two skills live in this repository:

- `i-have-dementia` — the output-style skill and slash command.
- `alzheimers-dementia` — the knowledge companion skill.

Anything that reads a `skills/` folder can use them directly. The sections below cover the packaged routes.

## Claude Code

1. Add the marketplace: `/plugin marketplace add KOwl64/i-have-dementia`
2. Install the plugin: `/plugin install i-have-dementia@i-have-dementia`
3. Use `/i-have-dementia` to switch it on for the session, or say "stop dementia mode" / "normal mode" to switch it off.

Always-on: `touch ~/.claude/.i-have-dementia-always` and start a new session. Remove the file to turn it off for good.

## Codex

Install this repository as a plugin (its `.codex-plugin/plugin.json` points Codex at `skills/`). The two skills then load from `skills/i-have-dementia` and `skills/alzheimers-dementia`.

## OpenCode

Add the plugin with `opencode plugin add github:KOwl64/i-have-dementia`, or copy `.opencode/plugins/i-have-dementia.mjs` and `.opencode/command/i-have-dementia.md` into your OpenCode config. The plugin registers both skills and the `/i-have-dementia` command.

Always-on: `touch ~/.config/opencode/.i-have-dementia-always`. Remove the file to turn it off for good.

## GitHub Copilot

Copy `com.github.copilot/commands/i-have-dementia.md` into your Copilot commands folder and `com.github.copilot/hooks/` into your Copilot plugin root if your Copilot setup supports hooks.

## Devin and other tools

Point the tool at this repository (`.devin-plugin/plugin.json`), or copy the two `SKILL.md` files into your skills folder:

```
skills/i-have-dementia/SKILL.md
skills/alzheimers-dementia/SKILL.md
```

## Check the files

Run `node scripts/check-repo.mjs` to confirm every manifest parses and both skill files exist with valid frontmatter.

## Uninstall

Remove the plugin or command from your tool, and delete the two skill folders if you copied them manually. Delete any `.i-have-dementia-always` flag file.
