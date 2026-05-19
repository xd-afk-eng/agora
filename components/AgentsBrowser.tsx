"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ROSTER, DOMAINS, figureView, type Domain } from "@/data/roster";
import { DOMAIN_META } from "@/lib/ui";
import { t, type Lang } from "@/lib/i18n";
import Portrait from "@/components/Portrait";

export default function AgentsBrowser({
  initialDomain,
  portraits,
  lang = "zh",
}: {
  initialDomain: Domain | "all";
  portraits: Record<string, string>;
  lang?: Lang;
}) {
  const [domain, setDomain] = useState<Domain | "all">(initialDomain);
  const [q, setQ] = useState("");
  const s = t(lang);

  const views = useMemo(
    () => ROSTER.map((f) => ({ f, v: figureView(f, lang) })),
    [lang],
  );

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return views.filter(({ f, v }) => {
      if (domain !== "all" && f.domain !== domain) return false;
      if (!kw) return true;
      return (
        v.name.toLowerCase().includes(kw) ||
        v.sub.toLowerCase().includes(kw) ||
        v.oneLine.toLowerCase().includes(kw) ||
        v.tags.some((tag) => tag.toLowerCase().includes(kw))
      );
    });
  }, [domain, q, views]);

  const tabs: { key: Domain | "all"; label: string }[] = [
    { key: "all", label: s.filterAll },
    ...DOMAINS.map((d) => ({ key: d.key, label: s.domainLabel[d.key] })),
  ];

  return (
    <div className="py-14">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs tracking-widest2 text-gold">
            {s.assemblyKicker}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-parchment">
            {s.assemblyTitle}
          </h1>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={s.searchPlaceholder}
          className="w-full rounded-full border border-black/10 bg-haze/70 px-5 py-3 text-sm text-parchment outline-none backdrop-blur-sm transition placeholder:text-muted/60 focus:border-gold/40 md:w-80"
        />
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setDomain(tab.key)}
            className={
              domain === tab.key
                ? "rounded-full bg-gold px-5 py-2 text-sm font-medium text-white"
                : "rounded-full border border-black/10 px-5 py-2 text-sm text-muted transition hover:border-black/25 hover:text-parchment"
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-muted">{s.countLabel(list.length)}</p>

      <motion.div
        layout
        className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {list.map(({ f, v }) => {
            const meta = DOMAIN_META[f.domain];
            return (
              <motion.div
                key={f.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/agents/${f.id}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-black/10 bg-haze/40 transition duration-300 hover:-translate-y-1.5 hover:border-gold/30"
                >
                  <div className="relative">
                    <Portrait
                      name={v.name}
                      src={portraits[f.id]}
                      domain={f.domain}
                      rounded="rounded-none"
                      className="aspect-[4/5] w-full transition duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full ${meta.bg} px-2.5 py-0.5 text-xs ${meta.text} backdrop-blur-sm`}
                    >
                      {s.domainLabel[f.domain]}
                    </span>
                    {f.depth === "deep" && (
                      <span className="absolute right-3 top-3 rounded-full border border-gold/40 bg-ink/50 px-2 py-0.5 text-[10px] text-gold backdrop-blur-sm">
                        {s.dossierBadgeDeep}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h2 className="font-serif text-lg text-parchment">
                      {v.name}
                      <span className="ml-2 text-xs font-normal text-muted">
                        {f.lifespan}
                      </span>
                    </h2>
                    <p className="mt-1 line-clamp-1 text-sm text-muted">
                      {v.oneLine}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-parchment/55">
                      {v.essence}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted">{s.noResult}</p>
      )}
    </div>
  );
}
