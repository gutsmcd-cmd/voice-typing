# 音声入力 / Voice Typing

**Offline AI: 209 MB one-time download / オフラインAI：初回のみ 209 MB ダウンロード**

話すだけで文字に。Offline voice typing: speak and it turns into text. Speech recognition runs **on your device**, so after the first download it works with no signal.

- 🎤 Hold to talk, or tap once to start and tap again to stop (up to 5 minutes). Or pick an audio file.
- Japanese or English (日本語 / English switch).
- Optional rule-based tidy-up (no AI, instant): removes fillers (えー, えっと, あの, うーん, um, uh…), fixes punctuation and spacing, and turns spoken commands into line breaks: 「改行」/ "new line", 「新しい段落」/ "new paragraph".
- Edit the text, then Copy or Share. History is kept only on your device (IndexedDB).
- English by default with a 日本語 switch (the spoken language is English first, with Japanese as an option and remembered), and a 大きい文字 / Large text switch.

How it works: OpenAI Whisper base (multilingual; full-precision encoder + 4-bit decoder, 209 MB; the old 8-bit files produced garbage) via [transformers.js](https://github.com/huggingface/transformers.js), downloaded once from this site, then offline.
It's a small recogniser: it mishears sometimes, especially names and quiet or noisy audio. Read important text back.

Free. No ads. No login. Your voice never leaves your device. Part of the [free app family](https://gutsmcd-cmd.github.io/free-apps/).

Tests: `npm test` (tidy-up rules). Browser tests feed audio through `window.__dictate(blob)`.

MIT licence.

## Offline AI download / オフラインAIのダウンロード

Tap **Download offline AI** once (Wi-Fi recommended). The model files come from this same site, in small parts that are each checked (SHA-256). If the connection drops it retries by itself and continues where it left off, even after closing the app. When the card says **Ready**, the AI works with no internet, in the browser, the installed app (PWA) and the Android app alike.

「オフラインAIをダウンロード」を一度押すだけ（Wi-Fi推奨）。モデルはこのサイトから小分けで届き、1つずつ検査（SHA-256）します。途中で切れても自動で再試行し、アプリを閉じても続きから再開。「準備完了」と出たら、ブラウザ・ホーム画面アプリ・Androidアプリのどれでもネットなしで使えます。
