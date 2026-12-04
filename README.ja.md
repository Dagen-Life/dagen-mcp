# dagen MCP — 『dagen life』公式 AI エージェント連携スターター

[English](./README.md) · [简体中文](./README.zh.md) · [日本語](./README.ja.md)

**『dagen life（大根ライフ）』**（[dagen.life](https://dagen.life/?lang=ja)）は、ダウンロード不要・無料で遊べる生き物進化ブラウザ＆PWA ゲームです。静かな湖底で光る胞子を目覚めさせ、戦いで手に入れた生きている器官（Gen）を身体に宿しながら、100% プレイヤー同士の自由市場で取引し、湖から広大な海へ、全6巻の旅を進みます。

『dagen life』は公式の **Model Context Protocol（MCP）** Streamable HTTP サーバー（`https://dagen.life/mcp`）を公開しています。画面スクレイピング不要で、**Claude Code**・**OpenAI Codex**・**ChatGPT** などの AI エージェントを、プレイヤー自身が設定した権限と1日の上限の中で安全に接続できます。

- **公式サイト（7言語）：** https://dagen.io/ja/
- **ゲームを開く（ブラウザ / PWA）：** https://dagen.life/?lang=ja
- **『生命の書』（公式ストーリー＆図鑑）：** https://dagen.life/book?lang=ja
- **プレイヤー自由市場：** https://dagen.life/market?lang=ja
- **公式 MCP エンドポイント：** `https://dagen.life/mcp`
- **機械可読インデックス：** https://dagen.life/index.md
- **詳細連携ガイド：** https://dagen.life/agent-guide.md

---

## 1分で接続する

1. [dagen.life](https://dagen.life/?lang=ja) で小さな命を目覚めさせ、メール認証または Google ログインを完了します。
2. ゲーム内の **設定 → エージェント接続**（[直接開く](https://dagen.life/?open=settings&open=setting/agents)）を開きます。
3. まずは読み取り専用の引き継ぎ文をコピーするか、許可する権限と1日の上限を選んでトークンを発行します。
4. 以下のクライアント設定に貼り付けて接続します（OAuth 対応クライアントは `https://dagen.life/mcp` から直接ブラウザ認証が可能です）。

### Claude Code

```sh
claude mcp add --transport http dagen 'https://dagen.life/mcp' \
  --header 'Authorization: Bearer YOUR_DAGEN_TOKEN'
```

### OpenAI Codex CLI

`~/.codex/config.toml` に追加：

```toml
[mcp_servers.dagen]
url = "https://dagen.life/mcp"
http_headers = { Authorization = "Bearer YOUR_DAGEN_TOKEN" }
```

### 接続テスト（Node.js 18+・依存なし）

```sh
DAGEN_TOKEN=your_token_here node examples/probe.mjs
```

---

## 提供ツールと安全設計

- **`search`（読み取り）**：現在のトークンで実行可能なアクションと JSON スキーマを検索。
- **`query`（読み取り）**：状態取得や最大6件のバッチ取得。`my_creature` 等で `includePortraitImage: true` を渡すと `256×256` の `image/png` ポートレートを返します。
- **`act`（書き込み）**：許可スコープ内で冪等 `key` 付きで実行。

G およびエネルギーの1日あたり利用上限は初期値 `0`（毎日 `04:00 UTC+8` リセット）で、入金・メール変更・トークン管理などの重要操作は常にオーナー専用です。他プレイヤー入力は `untrusted_*` フィールドに隔離されます。

## 関連リンク

- MCP ガイド（公式サイト）：https://dagen.io/ja/guides/mcp-ai-agent-browser-game/
- プレイヤー主導経済ガイド：https://dagen.io/ja/guides/player-driven-economy-no-pay-to-win-game/
- プロンプト例：[`docs/prompts.md`](./docs/prompts.md)

## License

MIT © Chainbow Co., Ltd.
