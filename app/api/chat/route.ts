import { buildSystemPrompt } from "@/lib/personas";
import { normalizeLang } from "@/lib/i18n";
import { sseFromGenerator, streamChat, type ChatMessage } from "@/lib/llm/provider";

// 需要 node 运行时：人格档案是运行时 fs 读取仓库内 markdown。
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface Body {
  figureId?: string;
  messages?: ChatMessage[];
  lang?: string;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return Response.json({ error: "请求体不是合法 JSON" }, { status: 400 });
  }

  const figureId = (body.figureId || "").trim();
  const history = Array.isArray(body.messages) ? body.messages : [];
  const lang = normalizeLang(body.lang);

  const system = buildSystemPrompt(figureId, lang);
  if (!system) {
    return Response.json({ error: `未知人物：${figureId}` }, { status: 404 });
  }

  const clean: ChatMessage[] = history
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-16);

  if (clean.length === 0) {
    return Response.json({ error: "请至少发送一条消息" }, { status: 400 });
  }

  const messages: ChatMessage[] = [
    { role: "system", content: system },
    ...clean,
  ];

  try {
    return sseFromGenerator(
      streamChat({ messages, temperature: 0.85, maxTokens: 200 }),
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return Response.json({ error: msg }, { status: 500 });
  }
}
