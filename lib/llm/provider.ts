// 统一 LLM Provider 抽象层。
// 所有 provider 都走 OpenAI 兼容 /chat/completions，因此一套实现即可。
// 切换服务只需改 env LLM_PROVIDER + 对应 KEY，业务代码（chat / roundtable）零改动。

export type ChatRole = "system" | "user" | "assistant";
export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export type ProviderName = "custom" | "deepseek" | "moonshot" | "openai";

interface ProviderConfig {
  name: ProviderName;
  baseUrl: string;
  apiKey: string;
  model: string;
}

function pick(name: ProviderName): ProviderConfig {
  switch (name) {
    case "deepseek":
      return {
        name,
        baseUrl: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com/v1",
        apiKey: process.env.DEEPSEEK_API_KEY || "",
        model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
      };
    case "moonshot":
      return {
        name,
        baseUrl: process.env.MOONSHOT_BASE_URL || "https://api.moonshot.cn/v1",
        apiKey: process.env.MOONSHOT_API_KEY || "",
        model: process.env.MOONSHOT_MODEL || "moonshot-v1-8k",
      };
    case "openai":
      return {
        name,
        baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
        apiKey: process.env.OPENAI_API_KEY || "",
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      };
    case "custom":
    default:
      // 自带任意 OpenAI 兼容服务：只需配 LLM_BASE_URL / LLM_API_KEY / LLM_MODEL。
      return {
        name: "custom",
        baseUrl: process.env.LLM_BASE_URL || "https://api.openai.com/v1",
        apiKey: process.env.LLM_API_KEY || "",
        model: process.env.LLM_MODEL || "gpt-4o-mini",
      };
  }
}

export function activeProvider(): ProviderConfig {
  const raw = (process.env.LLM_PROVIDER || "custom").toLowerCase();
  const name: ProviderName = (
    ["custom", "deepseek", "moonshot", "openai"].includes(raw) ? raw : "custom"
  ) as ProviderName;
  return pick(name);
}

export interface StreamOptions {
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  modelOverride?: string;
  signal?: AbortSignal;
}

/**
 * 以 async generator 形式逐段产出文本增量。
 * 上层负责把它包装成 SSE / ReadableStream 给前端。
 */
export async function* streamChat(
  opts: StreamOptions,
): AsyncGenerator<string, void, unknown> {
  const cfg = activeProvider();
  if (!cfg.apiKey) {
    throw new Error(
      `未配置 ${cfg.name.toUpperCase()} 的 API Key —— 请在 .env.local 填入对应 KEY，` +
        `或把 LLM_PROVIDER 切到已配置的 provider。`,
    );
  }

  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify({
      model: opts.modelOverride || cfg.model,
      messages: opts.messages,
      temperature: opts.temperature ?? 0.85,
      max_tokens: opts.maxTokens ?? 1400,
      stream: true,
    }),
    signal: opts.signal,
  });

  if (!res.ok || !res.body) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Provider ${cfg.name} 返回 ${res.status}：${detail.slice(0, 400)}`,
    );
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith("data:")) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === "[DONE]") return;
      try {
        const json = JSON.parse(payload);
        const delta: string | undefined = json?.choices?.[0]?.delta?.content;
        if (delta) yield delta;
      } catch {
        // 跨 chunk 截断的 JSON 行，留到下个 buffer 再拼。
      }
    }
  }
}

/** 非流式聚合，供 roundtable 串行编排时取整段发言。 */
export async function completeChat(opts: StreamOptions): Promise<string> {
  let out = "";
  for await (const delta of streamChat(opts)) out += delta;
  return out.trim();
}

/** 把 async generator 包成可直接 return 的 SSE Response。 */
export function sseFromGenerator(
  gen: AsyncGenerator<string, void, unknown>,
): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of gen) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ delta: chunk })}\n\n`),
          );
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: msg })}\n\n`),
        );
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
