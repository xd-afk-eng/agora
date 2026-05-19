"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { figureView, type Figure } from "@/data/roster";
import { DOMAIN_META } from "@/lib/ui";
import { t, type Lang } from "@/lib/i18n";
import Portrait from "@/components/Portrait";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export default function ChatRoom({
  figure,
  portrait,
  lang = "zh",
}: {
  figure: Figure;
  portrait: string | null;
  lang?: Lang;
}) {
  const meta = DOMAIN_META[figure.domain];
  const s = t(lang);
  const v = figureView(figure, lang);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const storeKey = `agora:chat:${figure.id}:${lang}`;

  // 载入本地历史（按 人物+语言 隔离）；丢掉末尾未完成的空助手气泡。
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storeKey);
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) {
        const cleaned = parsed.filter(
          (m: Msg, i: number) =>
            !(
              i === parsed.length - 1 &&
              m.role === "assistant" &&
              !m.content.trim()
            ),
        );
        setMessages(cleaned);
      } else {
        setMessages([]);
      }
    } catch {
      setMessages([]);
    }
  }, [storeKey]);

  // 仅在非空时写入（空态不覆盖已存历史；清空走 removeItem，规避初始竞态）。
  useEffect(() => {
    if (messages.length === 0) return;
    try {
      window.localStorage.setItem(storeKey, JSON.stringify(messages));
    } catch {
      /* 配额/隐私模式：忽略 */
    }
  }, [messages, storeKey]);

  function scrollDown() {
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  function clearChat() {
    try {
      window.localStorage.removeItem(storeKey);
    } catch {
      /* ignore */
    }
    setMessages([]);
    setError(null);
  }

  async function send(forced?: string) {
    const text = (forced ?? input).trim();
    if (!text || busy) return;
    setError(null);
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages([...next, { role: "assistant", content: "" }]);
    if (!forced) setInput("");
    setBusy(true);
    scrollDown();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ figureId: figure.id, messages: next, lang }),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `服务返回 ${res.status}`);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() || "";
        for (const line of lines) {
          const sl = line.trim();
          if (!sl.startsWith("data:")) continue;
          const payload = sl.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const j = JSON.parse(payload);
            if (j.error) throw new Error(j.error);
            if (j.delta) {
              acc += j.delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: acc };
                return copy;
              });
              scrollDown();
            }
          } catch (e) {
            if (e instanceof Error && e.message && !e.message.includes("JSON")) {
              throw e;
            }
          }
        }
      }
      if (!acc) {
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = {
            role: "assistant",
            content: s.chatNoReply,
          };
          return copy;
        });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      setMessages((m) => m.slice(0, -1));
    } finally {
      setBusy(false);
      scrollDown();
    }
  }

  const streaming =
    busy &&
    messages.length > 0 &&
    messages[messages.length - 1].role === "assistant" &&
    messages[messages.length - 1].content === "";

  const starters = s.chatStarters[figure.domain];

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col py-6">
      {/* 头部 */}
      <div className="mb-5 flex items-center justify-between border-b border-black/10 pb-5">
        <div className="flex items-center gap-4">
          <Portrait
            name={figure.zh}
            src={portrait}
            domain={figure.domain}
            rounded="rounded-2xl"
            className="h-14 w-14 shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl text-parchment">{v.name}</h1>
              <span className="text-sm text-muted">{v.sub}</span>
            </div>
            <p className="mt-0.5 text-sm text-muted">
              {v.era} · {v.oneLine}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              className="rounded-full border border-black/10 px-4 py-1.5 text-sm text-muted transition hover:text-parchment"
            >
              {s.chatClear}
            </button>
          )}
          <Link
            href={`/agents/${figure.id}`}
            className="rounded-full border border-black/10 px-4 py-1.5 text-sm text-muted transition hover:text-parchment"
          >
            {s.chatDossier}
          </Link>
        </div>
      </div>

      {/* 消息区 */}
      <div ref={scrollRef} className="flex-1 space-y-6 overflow-y-auto pr-2">
        {messages.length === 0 && (
          <div className="mt-12 flex flex-col items-center text-center">
            <Portrait
              name={v.name}
              src={portrait}
              domain={figure.domain}
              className="h-24 w-24"
            />
            <p className="mt-6 max-w-md font-serif text-xl leading-relaxed text-gold-lt">
              {lang === "en" ? `"${v.signature}"` : `「${v.signature}」`}
            </p>
            <p className="mt-4 text-sm text-muted">{s.chatEmptyHint(v.name)}</p>
            <p className="mt-1 text-xs text-muted/60">{s.chatDisclaimer}</p>

            <p className="mt-8 text-xs tracking-widest text-muted/70">
              {s.chatStartersLabel}
            </p>
            <div className="mt-3 flex max-w-xl flex-col gap-2">
              {starters.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  disabled={busy}
                  className="rounded-2xl border border-black/10 bg-haze/60 px-4 py-2.5 text-sm text-parchment/85 transition hover:border-gold/40 hover:text-parchment disabled:opacity-40"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[78%] rounded-2xl rounded-br-sm bg-gold/15 px-4 py-3 text-[15px] leading-relaxed text-parchment">
                <div className="prose-chat whitespace-pre-wrap">{m.content}</div>
              </div>
            </div>
          ) : (
            <div key={i} className="flex items-start gap-3">
              <Portrait
                name={figure.zh}
                src={portrait}
                domain={figure.domain}
                rounded="rounded-xl"
                className="mt-0.5 h-9 w-9 shrink-0"
              />
              <div
                className={`max-w-[80%] rounded-2xl rounded-tl-sm ${meta.bg} px-4 py-3 text-[15px] leading-relaxed text-parchment ring-1 ring-inset ${meta.ring}`}
              >
                {m.content ? (
                  <div className="prose-chat whitespace-pre-wrap">
                    {m.content}
                  </div>
                ) : (
                  <div className="flex gap-1.5 py-1">
                    <span className="h-2 w-2 animate-pulse-dot rounded-full bg-muted" />
                    <span
                      className="h-2 w-2 animate-pulse-dot rounded-full bg-muted"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="h-2 w-2 animate-pulse-dot rounded-full bg-muted"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                )}
              </div>
            </div>
          ),
        )}
      </div>

      {error && (
        <div className="mt-3 rounded-lg border border-politics/40 bg-politics/10 px-4 py-2 text-sm text-parchment">
          {s.chatErrorPrefix}
          {error}
        </div>
      )}

      {/* 输入区 */}
      <div className="mt-5 flex items-end gap-3 border-t border-black/10 pt-5">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={2}
          placeholder={
            lang === "en"
              ? `Ask ${v.name}… (Enter to send, Shift+Enter for a new line)`
              : `向 ${v.name} 提问…（Enter 发送，Shift+Enter 换行）`
          }
          className="flex-1 resize-none rounded-2xl border border-black/10 bg-haze/70 px-4 py-3 text-parchment outline-none backdrop-blur-sm transition placeholder:text-muted/50 focus:border-gold/40"
        />
        <button
          onClick={() => send()}
          disabled={busy || !input.trim()}
          className="rounded-2xl bg-gold px-6 py-3.5 font-medium text-white transition hover:bg-gold-lt disabled:opacity-40"
        >
          {streaming
            ? lang === "en"
              ? "Thinking"
              : "思考中"
            : busy
              ? lang === "en"
                ? "Generating"
                : "生成中"
              : s.chatSend}
        </button>
      </div>
    </div>
  );
}
