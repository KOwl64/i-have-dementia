<p align="center">
  <img src="../../logo.png" alt="i-have-dementia" width="220" />
</p>
<p align="center">
  <a href="../../README.md">🇬🇧 English</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a> · <a href="README.es.md">🇪🇸 Español</a> · <a href="README.ar.md">🇸🇦 العربية</a> · <a href="README.fr.md">🇫🇷 Français</a> · <a href="README.pt-BR.md">🇧🇷 Português (Brasil)</a> · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a> · <a href="README.de.md">🇩🇪 Deutsch</a> · <strong>🇯🇵 日本語</strong> · <a href="README.fa.md">🇮🇷 فارسی</a> · <a href="README.tr.md">🇹🇷 Türkçe</a> · <a href="README.vi.md">🇻🇳 Tiếng Việt</a> · <a href="README.ko.md">🇰🇷 한국어</a> · <a href="README.th.md">🇹🇭 ภาษาไทย</a> · <a href="README.my.md">🇲🇲 မြန်မာ</a>
</p>

# i-have-dementia

認知症の人やその介護者との会話のための 2 つのエージェントスキルです。

- **`skills/i-have-dementia/`** — 出力スタイル：最初に答えか 1 つの行動を示す。1 文に 1 つの考え。毎ターン状況を繰り返す。記憶を試さない。誤った思い込みを論破しない。選択肢は最大 2 つ。平易で穏やかな言葉。最後に小さな次の一歩を 1 つ。読者が「stop dementia mode」または「normal mode」と言うまで有効です。
- **`skills/alzheimers-dementia/`** — 知識スキル：アルツハイマー病と他の認知症、段階、診断、治療、コミュニケーション、危険サイン、安全、運転、イギリスの法律、給付、介護者支援。情報とコミュニケーションの助言を提供し、診断は決してしません。

> 一般的な情報とコミュニケーションの助言であり、医療アドバイスではありません。急な意識混濁、転倒、緊急の危険がある場合は、状況に応じてかかりつけ医、NHS 111、救急、999 に連絡してください。

## インストール

[`INSTALL.md`](../../INSTALL.md) を参照してください。Claude Code、Codex、OpenCode、GitHub Copilot、Devin に対応しています。その他のツールでは 2 つの `SKILL.md` をスキルフォルダーにコピーします。

## ルール

1. 答えか 1 つの行動から始める。
2. 一度に 1 つの考え。手順は番号を付ける。
3. 毎ターン状況を繰り返す。
4. 記憶を試さない。
5. 事実を論争しない。感情に寄り添う。
6. 選択肢は最大 2 つ。
7. やさしい言葉、短い文、慣用句なし。
8. 問題は穏やかに、率直に伝える。
9. 進んだことをやわらかく示す。
10. 小さな次の一歩を示すか、きっぱり終える。

## クレジット

`i-have-dementia` は [Ayoub Ghriss](https://github.com/ayghri) による [`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd)（MIT ライセンス）のルールと構成を改変したものです。認知症に関する内容と `alzheimers-dementia` スキルは Paul Gooch が作成しました。元の著作権表示は [`LICENSE`](../../LICENSE) に保持しています。

医療情報、薬、NICE の判断、給付は 2026 年 12 月 24 日時点で確認しています。判断の前に最新のガイドラインを再確認してください。

## ライセンス

MIT — [`LICENSE`](../../LICENSE) を参照。
