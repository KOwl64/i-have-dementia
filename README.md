# i-have-dementia

An agent skill that shapes responses for a person living with dementia, or their carer: one idea at a time, lead with the answer, restate context every turn, never quiz memory, never argue a belief, at most two choices, plain calm language, and one small next step.

It mixes the output discipline of [`i-have-adhd`](https://github.com/ayghri/i-have-adhd) with dementia-specific guidance (symptoms, conditions, safety, communication). It activates on install and stays on until the reader says "stop dementia mode" or "normal mode".

## Credit

This skill adapts the structure and output rules of [`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd) by [Ayoub Ghriss](https://github.com/ayghri), used under the MIT License. The dementia-specific content and rules were added by Paul Gooch. The original copyright notice is kept in [`LICENSE`](LICENSE).

The companion knowledge skill `alzheimers_dementia` (full facts on types, stages, medicines, UK law, benefits and helplines) is a separate skill in Paul's custom skills library and is not included in this repository. Facts were checked 24 December 2026; re-check drug, NICE and benefit facts before relying on them.

This skill is general information and communication guidance, not medical advice. For sudden confusion, a fall or an immediate safety concern, contact a GP, NHS 111, A&E or 999 as appropriate.

## Install

Copy `SKILL.md` into your agent's skills directory (for example `~/.agents/skills/i-have-dementia/SKILL.md`) and link it for your tool, or use the install command for your agent's plugin system.

## Licence

MIT — see [`LICENSE`](LICENSE).
