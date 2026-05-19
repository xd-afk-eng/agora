"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ROSTER, DOMAINS, getFigure, figureView } from "@/data/roster";
import { DOMAIN_META } from "@/lib/ui";
import { t as tr, type Lang } from "@/lib/i18n";
import Portrait from "@/components/Portrait";

function nameOf(id: string, fallback: string, lang: Lang): string {
  const f = getFigure(id);
  return f ? figureView(f, lang).name : fallback;
}

interface Turn {
  id: string;
  zh: string;
  content: string;
}
type Phase = "setup" | "running" | "idle";

// 模块级稳定组件：组件标识跨渲染不变，流式更新只改文字、不重挂载。
// 直播块(live)用纯 div 不上入场动画 → 逐字流出零闪屏；已完成发言只入场一次。
function SpeakerBlock({
  t,
  livePulse,
  live,
  portraits,
  lang,
}: {
  t: Turn;
  livePulse?: boolean;
  live?: boolean;
  portraits: Record<string, string>;
  lang: Lang;
}) {
  const f = getFigure(t.id);
  const meta = f ? DOMAIN_META[f.domain] : null;
  const displayName = nameOf(t.id, t.zh, lang);
  const inner = (
    <>
      <Portrait
        name={displayName}
        src={portraits[t.id]}
        domain={f ? f.domain : "culture"}
        rounded="rounded-xl"
        className="mt-0.5 h-10 w-10 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="font-serif text-parchment">{displayName}</span>
          {livePulse && (
            <span className="flex items-center gap-1 text-xs text-gold">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-gold" />
              {tr(lang).rtSpeaking}
            </span>
          )}
        </div>
        <p
          className={`whitespace-pre-wrap rounded-2xl rounded-tl-sm ${
            meta ? meta.bg : "bg-haze"
          } px-4 py-3 text-[15px] leading-relaxed text-parchment/90`}
        >
          {t.content}
        </p>
      </div>
    </>
  );
  if (live) {
    return <div className="flex items-start gap-3">{inner}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-start gap-3"
    >
      {inner}
    </motion.div>
  );
}

export default function Roundtable({
  initialPick,
  portraits,
  lang = "zh",
}: {
  initialPick: string[];
  portraits: Record<string, string>;
  lang?: Lang;
}) {
  const s = tr(lang);
  const [selected, setSelected] = useState<string[]>(initialPick);
  const [topic, setTopic] = useState("");
  const [transcript, setTranscript] = useState<Turn[]>([]);
  const [live, setLive] = useState<Turn | null>(null);
  const [phase, setPhase] = useState<Phase>("setup");
  const [error, setError] = useState<string | null>(null);
  const [inject, setInject] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  function toggle(id: string) {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : s.length >= 5 ? s : [...s, id],
    );
  }
  function scrollDown() {
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  async function runRound(userInject?: string) {
    setError(null);
    setPhase("running");
    const liveRef: { cur: Turn | null } = { cur: null };
    try {
      const res = await fetch("/api/roundtable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          figureIds: selected,
          topic: topic.trim(),
          transcript,
          userInput: userInject || undefined,
          lang,
        }),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        throw new Error(
          j.error ||
            (lang === "en"
              ? `Server returned ${res.status}`
              : `服务返回 ${res.status}`),
        );
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() || "";
        for (const line of lines) {
          const s = line.trim();
          if (!s.startsWith("data:")) continue;
          const payload = s.slice(5).trim();
          if (payload === "[DONE]") continue;
          let j: Record<string, unknown>;
          try {
            j = JSON.parse(payload);
          } catch {
            continue;
          }
          if (j.type === "speaker_start") {
            liveRef.cur = { id: String(j.id), zh: String(j.zh), content: "" };
            setLive({ ...liveRef.cur });
          } else if (j.type === "delta" && liveRef.cur) {
            liveRef.cur = {
              ...liveRef.cur,
              content: liveRef.cur.content + String(j.text || ""),
            };
            setLive({ ...liveRef.cur });
            scrollDown();
          } else if (j.type === "speaker_end" && liveRef.cur) {
            const finished = liveRef.cur;
            setTranscript((t) => [...t, finished]);
            liveRef.cur = null;
            setLive(null);
          } else if (j.type === "error") {
            throw new Error(String(j.error));
          }
        }
      }
      setPhase("idle");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setPhase(transcript.length ? "idle" : "setup");
    } finally {
      setLive(null);
      scrollDown();
    }
  }

  function start() {
    if (selected.length < 2 || !topic.trim()) return;
    setTranscript([]);
    runRound();
  }
  function reset() {
    setPhase("setup");
    setTranscript([]);
    setLive(null);
    setError(null);
  }

  const selectedFigures = selected
    .map((id) => getFigure(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getFigure>>[];

  return (
    <div className="py-14">
      <p className="text-xs tracking-widest2 text-gold">{s.rtKicker}</p>
      <h1 className="mt-2 font-serif text-4xl text-parchment">{s.rtTitle}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        {s.rtIntro}
      </p>

      {phase === "setup" && (
        <div className="mt-9">
          <div className="glass rounded-2xl p-6">
            <label className="text-xs tracking-widest text-muted">
              {s.rtTopicLabel}
            </label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={2}
              placeholder={s.rtTopicPlaceholder}
              className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-ink/60 px-4 py-3 text-parchment outline-none transition placeholder:text-muted/50 focus:border-gold/40"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">
              {s.rtSelected(selected.length)}
            </span>
            <AnimatePresence>
              {selectedFigures.map((f) => (
                <motion.button
                  key={f.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => toggle(f.id)}
                  className="flex items-center gap-2 rounded-full bg-gold/15 py-1 pl-1 pr-3 text-sm text-parchment transition hover:bg-politics/20"
                >
                  <Portrait
                    name={figureView(f, lang).name}
                    src={portraits[f.id]}
                    domain={f.domain}
                    rounded="rounded-full"
                    className="h-6 w-6"
                  />
                  {figureView(f, lang).name} ✕
                </motion.button>
              ))}
            </AnimatePresence>
            {selected.length === 0 && (
              <span className="text-sm text-muted/60">{s.rtPickHint}</span>
            )}
          </div>

          {DOMAINS.map((d) => {
            const meta = DOMAIN_META[d.key];
            return (
              <div key={d.key} className="mt-7">
                <h3 className={`mb-3 text-sm tracking-wide ${meta.text}`}>
                  {s.domainLabel[d.key]}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ROSTER.filter((f) => f.domain === d.key).map((f) => {
                    const on = selected.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        onClick={() => toggle(f.id)}
                        title={figureView(f, lang).oneLine}
                        className={
                          on
                            ? "flex items-center gap-2 rounded-full bg-gold py-1 pl-1 pr-4 text-sm text-white"
                            : "flex items-center gap-2 rounded-full border border-black/10 py-1 pl-1 pr-4 text-sm text-muted transition hover:border-black/25 hover:text-parchment"
                        }
                      >
                        <Portrait
                          name={figureView(f, lang).name}
                          src={portraits[f.id]}
                          domain={f.domain}
                          rounded="rounded-full"
                          className="h-7 w-7"
                        />
                        {figureView(f, lang).name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="mt-9 flex items-center gap-3">
            <button
              onClick={start}
              disabled={selected.length < 2 || !topic.trim()}
              className="rounded-full bg-gold px-8 py-3.5 font-medium text-white transition hover:bg-gold-lt disabled:opacity-40"
            >
              {s.rtStart}
            </button>
            {(selected.length < 2 || !topic.trim()) &&
              (() => {
                const need = 2 - selected.length;
                const noTopic = !topic.trim();
                const few = selected.length < 2;
                const msg =
                  lang === "en"
                    ? noTopic && few
                      ? `Enter a topic above and pick ${need} more figure${need > 1 ? "s" : ""} (need at least 2)`
                      : noTopic
                        ? "Enter a topic in the box above first"
                        : `Pick ${need} more figure${need > 1 ? "s" : ""} (need at least 2)`
                    : noTopic && few
                      ? `请先在上方填写议题，并再选 ${need} 位（至少 2 位）`
                      : noTopic
                        ? "请先在上方「议题」框填写议题"
                        : `还需再选 ${need} 位（圆桌至少 2 位）`;
                return (
                  <span className="text-sm text-gold">{msg}</span>
                );
              })()}
          </div>
        </div>
      )}

      {phase !== "setup" && (
        <div className="mt-9">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-muted">
              {s.rtTopicLabel}
              {lang === "en" ? ": " : "："}
              <span className="text-parchment">{topic}</span>
            </p>
            <button
              onClick={reset}
              className="text-sm text-muted transition hover:text-parchment"
            >
              {s.rtRestart}
            </button>
          </div>

          <div
            ref={scrollRef}
            className="max-h-[58vh] space-y-6 overflow-y-auto rounded-2xl border border-black/10 bg-haze/30 p-6"
          >
            {transcript.map((turn, i) => (
              <SpeakerBlock
                key={i}
                t={turn}
                portraits={portraits}
                lang={lang}
              />
            ))}
            {live && (
              <SpeakerBlock
                t={live}
                livePulse
                live
                portraits={portraits}
                lang={lang}
              />
            )}
            {transcript.length === 0 && !live && phase === "running" && (
              <p className="py-8 text-center text-muted">{s.rtGathering}</p>
            )}
          </div>

          {error && (
            <div className="mt-3 rounded-lg border border-politics/40 bg-politics/10 px-4 py-2 text-sm text-parchment">
              {s.rtErrorPrefix}
              {error}
            </div>
          )}

          {phase === "idle" && (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => runRound()}
                className="rounded-full bg-gold px-6 py-3 font-medium text-white transition hover:bg-gold-lt"
              >
                {s.rtNextRound}
              </button>
              <div className="flex flex-1 gap-2">
                <input
                  value={inject}
                  onChange={(e) => setInject(e.target.value)}
                  placeholder={s.rtInjectPlaceholder}
                  className="flex-1 rounded-full border border-black/10 bg-haze/70 px-4 py-3 text-sm text-parchment outline-none transition placeholder:text-muted/50 focus:border-gold/40"
                />
                <button
                  onClick={() => {
                    const v = inject.trim();
                    if (!v) return;
                    setInject("");
                    runRound(v);
                  }}
                  disabled={!inject.trim()}
                  className="rounded-full border border-black/15 px-5 py-3 text-sm text-parchment transition hover:border-gold/50 disabled:opacity-40"
                >
                  {s.rtInjectSend}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
