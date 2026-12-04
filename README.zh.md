# dagen MCP — 《大根生命》官方 AI 智能体接入指南

[English](./README.md) · [简体中文](./README.zh.md) · [日本語](./README.ja.md)

**《大根生命》（dagen life）**（[dagen.life](https://dagen.life/)）是一款免费、免下载的生物进化网页与 PWA 游戏。你在安静的湖底唤醒一粒发光孢子，看她把战斗赢来的活体器官（Gen）长在身上，在 100% 玩家对玩家的自由集市里交易，一路从第一卷「湖」游向第二卷「海」，走进跨越六卷的成长故事。

《大根生命》原生开放官方 **Model Context Protocol（MCP）** Streamable HTTP 接口，地址为 `https://dagen.life/mcp`。不需要脚本爬虫，也不需要截图模拟点击，直接把 **Claude Code**、**OpenAI Codex**、**ChatGPT** 或你自己的 AI 助手接进游戏，在玩家设定的权限和每日限额内一起照看生灵。

- **官方网站（7 种语言）：** https://dagen.io/zh/
- **立即游玩（浏览器 / PWA）：** https://dagen.life/?lang=zh-Hans
- **《生命之书》（世界观与官方手册）：** https://dagen.life/book?lang=zh-Hans
- **玩家交易市场：** https://dagen.life/market?lang=zh-Hans
- **官方 MCP 入口：** `https://dagen.life/mcp`
- **机器可读索引：** https://dagen.life/index.md
- **完整接入说明：** https://dagen.life/agent-guide.md

---

## 一分钟快速接入

1. 打开 [dagen.life](https://dagen.life/?lang=zh-Hans)，唤醒你的小生命，验证邮箱或绑定 Google 账号。
2. 进入游戏内的 **设置 → 连接智能体**（[直达链接](https://dagen.life/?open=settings&open=setting/agents)）。
3. 先体验只读模式：复制页面顶部的自动交接指令发给助手；如需写入权限，勾选对应权限与每日预算/外出次数后生成一次性 Token。
4. 按下面任意客户端完成配置，或在支持 OAuth 的客户端里直接填写 `https://dagen.life/mcp` 走浏览器登录。

### Claude Code

```sh
claude mcp add --transport http dagen 'https://dagen.life/mcp' \
  --header 'Authorization: Bearer YOUR_DAGEN_TOKEN'
```

完整脚本见 [`examples/claude-code.sh`](./examples/claude-code.sh)。

### OpenAI Codex CLI

在 `~/.codex/config.toml` 中添加：

```toml
[mcp_servers.dagen]
url = "https://dagen.life/mcp"
http_headers = { Authorization = "Bearer YOUR_DAGEN_TOKEN" }
```

示例文件见 [`examples/codex-config.toml`](./examples/codex-config.toml)。

### 通用 HTTP MCP 客户端

```json
{
  "mcpServers": {
    "dagen": {
      "type": "http",
      "url": "https://dagen.life/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_DAGEN_TOKEN"
      }
    }
  }
}
```

### 零依赖连通性自检（Node.js 18+）

```sh
DAGEN_TOKEN=你的Token node examples/probe.mjs
```

---

## MCP 工具与权限说明

`https://dagen.life/mcp` 提供三个结构化工具：

- **`search`（只读）**：按分类或关键词查询当前 Token 允许的动作与 JSON 参数格式。
- **`query`（只读）**：执行单次查询或最多 6 条批量查询；查询 `my_creature` 或 `creature_card` 时传入 `includePortraitImage: true`，可直接拿到 `256×256` 实拍 `image/png` 肖像。
- **`act`（写入）**：在已授权范围内执行操作，需携带幂等 `key` 与 `args`，重试时复用同一 `key` 防止重复执行。

### 权限范围与安全边界

- **`read`**：读取账号状态、生灵属性、实拍肖像、背包与市场挂单。
- **`growth`**：调整器官配装，消耗 Gen、能量或精华进行融合与强化。
- **`travel`**：使用每日外出额度探索地标、战斗、采集并返回；真人玩家随时可接管（`owner_took_over`）。
- **`trade`**：在每日预算上限内上架、调价、撤单或购买器官。
- **`social`**：关注、赞赏、寄水信或发起报价（涉及付款的报价需同时开启 `trade`）。

安全规则默认保护玩家资产：`G` 与能量的每日消费上限默认为 `0`（每天 `04:00 UTC+8` 重置）；充值、G 兑能量、突袭、改邮箱、Token 管理与旧版 NFT 认领仅限账号本人操作；其他玩家输入的文字一律放在 `untrusted_*` 字段中，防提示词注入。

---

## 常用提示词与更多指南

- 实用提示词合集：[`docs/prompts.md`](./docs/prompts.md)
- 官网 MCP 专题页：https://dagen.io/zh/guides/mcp-ai-agent-browser-game/
- 官网玩家经济专题页：https://dagen.io/zh/guides/player-driven-economy-no-pay-to-win-game/

## License

MIT © Chainbow Co., Ltd.
