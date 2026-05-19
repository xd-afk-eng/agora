# 百家 Agora · Baijia Agora

> 与影响过世界的人，同堂论道。
> Sit in counsel with the people who shaped the world.

一个**跨领域人物「智识分身」**的集合：金融、文化、教育、政治、科技各域有影响力者，可单独对谈，也可邀多位同席圆桌、彼此交锋。完全开源 — 想法、理念与实现。

An open collection of **intellectual avatars** of influential figures across finance, culture, education, politics and technology. Talk one‑on‑one, or convene 2–5 of them at one table and watch them argue it out.

---

## 理念 · Philosophy

这不是「复活名人」，也不是模仿秀。它是**风格化致敬 + 一套诚实约束**：

- **人格档案即数据库**。每个人物背后是一份「思想人格档案」（七段范式：时代坐标 / 世界观与价值排序 / 思维框架 / 语言风格 / 标志性母题 / 对话姿态 / 边界与诚实声明），注入对话以稳定人格。这是底层「数据库」，不是检索全网。
- **诚实优先**。不杜撰史实、不编造「原话」；对其身后之事一律以「依其一贯思想推演」呈现并明示；高风险话题只给思维视角、不给确定性结论。每份档案自带诚实声明。
- **像真人说话**。强制当代口语、**不文言不古英语**；默认 1–2 句、最多 3 句，是聊天不是演讲。
- **双语对等**。整站与全部人物档案中／英两套；站点语言锁定对话语言。
- **不锁供应商**。LLM 走 provider 抽象，任意 OpenAI 兼容服务一行配置切换。
- **优雅降级**。无肖像图时自动渲染字形头像，站点照常好看。

> Stylized homage, not the real person. No fabricated history; anything after a figure's lifetime is framed as inference from their consistent thought. Plain modern speech, short answers, bilingual, vendor‑neutral.

---

## 如何实现 · How it works

- **Next.js (App Router) + TypeScript + Tailwind**。
- `data/roster.ts` / `data/roster.en.ts` — 人物名册与双语元数据。
- `data/personas/<id>.md` + `data/personas/en/<id>.md` — 每人七段范式深度档案（中／英）。
- `lib/personas.ts` — 把「档案 + 全局准则（GUARDRAILS：语言锁定、大白话、极简短、不杜撰）」合成单聊／圆桌系统 prompt。**准则凌驾档案**，是稳定行为的关键。
- `lib/i18n.ts` + `lib/lang-server.ts` — cookie 驱动的全站双语；语言开关。
- `lib/llm/provider.ts` — OpenAI 兼容 provider 抽象（`custom` / `deepseek` / `moonshot` / `openai`）。
- `app/api/chat`、`app/api/roundtable` — SSE 流式单聊 / 多人轮流发言。
- 肖像「丢图即生效」：`public/portraits/<id>.{png,jpg,webp}`，无则字形回退。

---

## 运行 · Run

```bash
npm install
cp .env.example .env.local      # 填入任意 OpenAI 兼容服务的 endpoint / key / model
npm run dev                     # http://localhost:3000
```

人物肖像不随仓库分发（大体积、版权各异）。把你自己的图按 `<id>.png` 丢进 `public/portraits/` 即生效；不放也能正常用（字形头像）。

Portraits are not shipped with the repo. Drop your own as `public/portraits/<id>.png`; without them the site renders typographic avatars and works fine.

---

## 免责声明 · Disclaimer

所有人物均为**风格化智识分身**，非本人言论；不代表任何个人或机构观点；投资、医疗、法律等高风险话题仅供思维参考，不构成任何确定性建议。

All figures are stylized intellectual avatars, not the real persons; outputs represent no individual or institution; high‑stakes topics are for perspective only and constitute no definitive advice.

---

百家 · AGORA — 王多鱼 AI 作品 / a Wang Duoyu AI work.
