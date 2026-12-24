<p align="center">
  <img src="../../logo.png" alt="i-have-dementia" width="220" />
</p>
<p align="center">
  <a href="../../README.md">🇬🇧 English</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a> · <a href="README.es.md">🇪🇸 Español</a> · <a href="README.ar.md">🇸🇦 العربية</a> · <a href="README.fr.md">🇫🇷 Français</a> · <a href="README.pt-BR.md">🇧🇷 Português (Brasil)</a> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a> · <a href="README.de.md">🇩🇪 Deutsch</a> · <a href="README.ja.md">🇯🇵 日本語</a> · <a href="README.fa.md">🇮🇷 فارسی</a> · <a href="README.tr.md">🇹🇷 Türkçe</a> · <a href="README.vi.md">🇻🇳 Tiếng Việt</a> · <strong>🇰🇷 한국어</strong> · <a href="README.th.md">🇹🇭 ภาษาไทย</a> · <a href="README.my.md">🇲🇲 မြန်မာ</a>
</p>

# i-have-dementia

치매가 있는 사람과 그 돌봄자를 위한 대화용 에이전트 스킬 두 가지입니다.

- **`skills/i-have-dementia/`** — 출력 스타일: 답이나 한 가지 행동으로 시작합니다. 문장마다 한 가지 생각만 담습니다. 매 턴 맥락을 다시 말합니다. 기억을 시험하지 않습니다. 잘못된 믿음과 다투지 않습니다. 선택지는 최대 두 개만 줍니다. 쉽고 차분한 말을 씁니다. 작은 다음 행동 하나로 끝냅니다. 독자가 “stop dementia mode” 또는 “normal mode”라고 말할 때까지 유지됩니다.
- **`skills/alzheimers-dementia/`** — 지식 스킬: 알츠하이머병과 다른 치매, 단계, 진단, 치료, 의사소통, 위험 신호, 안전, 운전, 영국 법률, 복지와 돌봄자 지원. 정보와 소통 지침을 제공하며 진단하지는 않습니다.

> 일반 정보와 소통 지침일 뿐 의학적 조언이 아닙니다. 갑작스러운 혼란, 낙상, 즉각적인 위험이 있으면 상황에 따라 주치의, NHS 111, 응급실 또는 999에 연락하세요.

## 설치

[`INSTALL.md`](../../INSTALL.md)를 참고하세요. Claude Code, Codex, OpenCode, GitHub Copilot, Devin을 지원합니다. 다른 도구는 두 `SKILL.md` 파일을 스킬 폴더에 복사하세요.

## 규칙

1. 답이나 하나의 행동으로 시작합니다.
2. 한 번에 한 가지 생각, 단계가 있으면 번호를 붙입니다.
3. 매 턴 맥락을 다시 말합니다.
4. 기억을 시험하지 않습니다.
5. 사실을 다투지 말고 감정에 응답합니다.
6. 선택지는 최대 두 개.
7. 쉬운 단어, 짧은 문장, 관용구 없이.
8. 문제는 차분하고 담백하게 말합니다.
9. 진행된 일을 부드럽게 보여 줍니다.
10. 작은 다음 행동 하나로 끝내거나 깔끔하게 멈춥니다.

## 크레딧

`i-have-dementia` 스킬은 [Ayoub Ghriss](https://github.com/ayghri)의 [`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd)(MIT 라이선스)의 규칙과 구조를 각색했습니다. 치매 관련 내용과 `alzheimers-dementia` 스킬은 Paul Gooch가 작성했습니다. 원래 저작권 고지는 [`LICENSE`](../../LICENSE)에 유지되어 있습니다.

의학 정보, 약물, NICE 결정, 복지 제도는 2026년 12월 24일에 확인했습니다. 결정하기 전에 최신 지침을 다시 확인하세요.

## 라이선스

MIT — [`LICENSE`](../../LICENSE) 참고.
