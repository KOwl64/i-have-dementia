<p align="center">
  <img src="./logo.png" alt="i-have-dementia" width="220" />
</p>
<p align="center">
  <strong>Calm, clear answers for a brain that's had a long day. No diagnosis needed!</strong>
</p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/KOwl64/i-have-dementia?style=flat" alt="License"></a>
</p>

<p align="center">
  <strong title="English" aria-label="English">🇬🇧</strong> ·
  <a href=".github/readme/README.zh-CN.md" title="简体中文" aria-label="简体中文">🇨🇳</a> ·
  <a href=".github/readme/README.es.md" title="Español" aria-label="Español">🇪🇸</a> ·
  <a href=".github/readme/README.ar.md" title="العربية" aria-label="العربية">🇸🇦</a> ·
  <a href=".github/readme/README.fr.md" title="Français" aria-label="Français">🇫🇷</a> ·
  <a href=".github/readme/README.pt-BR.md" title="Português (Brasil)" aria-label="Português (Brasil)">🇧🇷</a> ·
  <a href=".github/readme/README.ru.md" title="Русский" aria-label="Русский">🇷🇺</a> ·
  <a href=".github/readme/README.id.md" title="Bahasa Indonesia" aria-label="Bahasa Indonesia">🇮🇩</a> ·
  <a href=".github/readme/README.de.md" title="Deutsch" aria-label="Deutsch">🇩🇪</a> ·
  <a href=".github/readme/README.ja.md" title="日本語" aria-label="日本語">🇯🇵</a> ·
  <a href=".github/readme/README.fa.md" title="فارسی" aria-label="فارسی">🇮🇷</a> ·
  <a href=".github/readme/README.tr.md" title="Türkçe" aria-label="Türkçe">🇹🇷</a> ·
  <a href=".github/readme/README.vi.md" title="Tiếng Việt" aria-label="Tiếng Việt">🇻🇳</a> ·
  <a href=".github/readme/README.ko.md" title="한국어" aria-label="한국어">🇰🇷</a> ·
  <a href=".github/readme/README.th.md" title="ภาษาไทย" aria-label="ภาษาไทย">🇹🇭</a> ·
  <a href=".github/readme/README.my.md" title="မြန်မာ" aria-label="မြန်မာ">🇲🇲</a>
</p>

# i-have-dementia

Two agent skills for conversations with people affected by dementia:

- **`skills/i-have-dementia/`** — an output style. It shapes every reply so a person living with dementia, or a tired carer, can act on it: lead with the answer or one action, one idea per sentence, restate context every turn, never quiz memory, never argue a belief, offer at most two choices, use plain calm words, and end with one small next step. It stays on until the reader says "stop dementia mode" or "normal mode".
- **`skills/alzheimers-dementia/`** — the knowledge companion. Alzheimer's disease and other dementias, stages, diagnosis, treatments, communication guidance, red flags, safeguarding, driving, UK law, benefits and carer support. It informs support and communication; it never diagnoses.

The repository carries the usual plugin wiring for several agent tools: Claude Code, Codex, OpenCode, GitHub Copilot and Devin, plus plain `SKILL.md` files for any tool that reads a skills folder.

> General information and communication guidance only, not medical advice. For sudden confusion, a fall or an immediate safety concern, contact a GP, NHS 111, A&E or 999 as appropriate.

## Install

Pick the route for your tool — full steps are in [`INSTALL.md`](INSTALL.md).

- **Claude Code:** `/plugin marketplace add KOwl64/i-have-dementia`, then `/plugin install i-have-dementia@i-have-dementia`.
- **Codex:** point it at this repo's plugin (see `INSTALL.md`).
- **OpenCode:** `opencode plugin add github:KOwl64/i-have-dementia`.
- **Copilot:** use the `com.github.copilot/` command and hook files.
- **Anything else:** copy `skills/i-have-dementia/SKILL.md` and `skills/alzheimers-dementia/SKILL.md` into your skills folder.

Always-on mode is opt-in: create `~/.config/opencode/.i-have-dementia-always` (OpenCode) or `~/.claude/.i-have-dementia-always` (Claude Code). Delete the flag to turn it off for good.

## What changes

| Without it | With `i-have-dementia` |
|---|---|
| Two paragraphs of context before the point | The answer or the next action on line one |
| Several ideas in one sentence | One idea per sentence, numbered steps when needed |
| "As I said earlier…" | Context restated every turn, as if for the first time |
| Correcting a false belief | Naming the feeling, reassuring, redirecting |
| Open-ended questions | At most two concrete choices |
| Vague times and idioms | Plain words, full dates and times |

## The rules

1. Lead with the answer or the one action.
2. One idea at a time, numbered when there are steps.
3. Restate the context every turn.
4. Never quiz memory.
5. Never argue a fact. Answer the feeling.
6. At most two choices.
7. Plain words, short sentences, no idioms.
8. Matter-of-fact and warm about problems.
9. Make progress visible, gently.
10. End with one small next thing, or a clean stop.

It also carries safety overrides (sudden confusion, falls, safeguarding, unsafe driving), a "never do" list and a pre-send check. Read the full skill at [`skills/i-have-dementia/SKILL.md`](skills/i-have-dementia/SKILL.md).

## Repository layout

```
logo.png / logo.svg                   brain mascot artwork
.github/readme/                       translated READMEs (15 languages)
skills/i-have-dementia/SKILL.md       output-style skill
skills/alzheimers-dementia/SKILL.md   knowledge companion skill
.claude-plugin/                       Claude Code plugin + marketplace manifests
.codex-plugin/plugin.json             Codex plugin manifest
.devin-plugin/plugin.json             Devin plugin manifest
.agents/plugins/marketplace.json      agent marketplace manifest
.opencode/command/i-have-dementia.md  OpenCode slash command (opt-in)
.opencode/plugins/i-have-dementia.mjs OpenCode plugin (skill, command, always-on)
hooks/                                Claude Code SessionStart always-on hook
com.github.copilot/                   Copilot command + session hook
scripts/check-repo.mjs                manifest and skill sanity check
```

## Credit

The `i-have-dementia` skill adapts the output rules and structure of [`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd) by [Ayoub Ghriss](https://github.com/ayghri), used under the MIT License. The OpenCode plugin, hook wiring and plugin manifest layout in this repository are likewise adapted from that project. The dementia-specific content and the companion `alzheimers-dementia` skill were written by Paul Gooch. The original copyright notice is kept in [`LICENSE`](LICENSE).

Medical facts, drug approvals, NICE decisions and benefit rules in the companion skill were checked on 24 December 2026. Re-check current guidance before relying on them for a decision.

## Contributing

Corrections to medical, legal or benefits facts are welcome — include a source and the date checked. Keep the output rules short and testable.

## Licence

MIT — see [`LICENSE`](LICENSE).
