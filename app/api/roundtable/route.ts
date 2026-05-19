import { buildRoundtablePrompt } from "@/lib/personas";
import { getFigure } from "@/data/roster";
import { normalizeLang, type Lang } from "@/lib/i18n";
import { streamChat, type ChatMessage } from "@/lib/llm/provider";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface TranscriptTurn {
  id: string;
  zh: string;
  content: string;
}
interface Body {
  figureIds?: string[];
  topic?: string;
  transcript?: TranscriptTurn[];
  userInput?: string;
  lang?: string;
}

function renderTranscript(
  topic: string,
  t: TranscriptTurn[],
  lang: Lang,
  userInput?: string,
): string {
  if (lang === "en") {
    const lines: string[] = [`Roundtable topic: "${topic}".`];
    if (t.length === 0) {
      lines.push("(This is the first round; no one has spoken yet.)");
    } else {
      lines.push("", "Transcript so far:");
      for (const turn of t) lines.push(`[${turn.zh}] ${turn.content}`);
    }
    if (userInput && userInput.trim()) {
      lines.push("", `The moderator/audience just asked: "${userInput.trim()}"`);
    }
    return lines.join("\n");
  }
  const lines: string[] = [`本场圆桌议题：「${topic}」。`];
  if (t.length === 0) {
    lines.push("（这是第一轮，尚无人发言。）");
  } else {
    lines.push("", "已有发言记录：");
    for (const turn of t) lines.push(`【${turn.zh}】${turn.content}`);
  }
  if (userInput && userInput.trim()) {
    lines.push("", `主持人/听众刚刚提出：「${userInput.trim()}」`);
  }
  return lines.join("\n");
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return Response.json({ error: "请求体不是合法 JSON" }, { status: 400 });
  }

  const ids = (body.figureIds || []).filter((x) => typeof x === "string");
  const topic = (body.topic || "").trim();
  const prior = Array.isArray(body.transcript) ? body.transcript : [];
  const userInput = body.userInput;
  const lang = normalizeLang(body.lang);

  if (ids.length < 2) {
    return Response.json({ error: "圆桌至少需要 2 位在场者" }, { status: 400 });
  }
  if (ids.length > 5) {
    return Response.json({ error: "一场圆桌最多 5 位，以保证讨论质量" }, { status: 400 });
  }
  if (!topic) {
    return Response.json({ error: "请先给出议题" }, { status: 400 });
  }

  const participants = ids
    .map((id) => getFigure(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f))
    .map((f) => ({ id: f.id, zh: f.zh }));

  if (participants.length < 2) {
    return Response.json({ error: "在场者中存在未知人物" }, { status: 400 });
  }

  const encoder = new TextEncoder();
  const running: TranscriptTurn[] = [...prior];

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        for (const p of participants) {
          const system = buildRoundtablePrompt(p.id, participants, topic, lang);
          if (!system) continue;

          const context = renderTranscript(topic, running, lang, userInput);
          const nudge =
            lang === "en"
              ? `\n\nNow it is your turn (${p.zh}) to speak. Pick up the thread and state your position; ` +
                `you may name, agree with or rebut others — be brief and pointed, do not ghost-write for anyone, do not summarize the whole session.`
              : `\n\n现在轮到你（${p.zh}）发言。请承接上文、表达你的立场，` +
                `可点名赞同或反驳他人，简短有锋芒，不要替别人代笔，不要做全场总结。`;
          const messages: ChatMessage[] = [
            { role: "system", content: system },
            { role: "user", content: context + nudge },
          ];

          send({ type: "speaker_start", id: p.id, zh: p.zh });
          let full = "";
          for await (const delta of streamChat({
            messages,
            temperature: 0.9,
            maxTokens: 170,
          })) {
            full += delta;
            send({ type: "delta", id: p.id, text: delta });
          }
          send({ type: "speaker_end", id: p.id });
          running.push({ id: p.id, zh: p.zh, content: full.trim() });
        }
        send({ type: "round_end" });
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        send({ type: "error", error: msg });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
