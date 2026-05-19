import Link from "next/link";
import { DOMAINS, byDomain, ROSTER, figureView } from "@/data/roster";
import { DOMAIN_META } from "@/lib/ui";
import { portraitMap } from "@/lib/portrait";
import { getLang } from "@/lib/lang-server";
import { t } from "@/lib/i18n";
import ParticleField from "@/components/ParticleField";
import Portrait from "@/components/Portrait";
import { FadeIn, Reveal, Stagger, StaggerItem } from "@/components/motion";

export default async function Home() {
  const lang = await getLang();
  const s = t(lang);
  const pm = portraitMap();
  // 首页「深度档案」精选 8 人：男女交替，避免清一色（用户要求）。
  const deepFemaleIds = new Set([
    "liqingzhao",
    "austen",
    "curie",
    "wuzetian",
    "montessori",
    "lovelace",
    "hettygreen",
  ]);
  const deepAll = ROSTER.filter((f) => f.depth === "deep");
  const deepWomen = deepAll.filter((f) => deepFemaleIds.has(f.id));
  const deepMen = deepAll.filter((f) => !deepFemaleIds.has(f.id));
  const featured: typeof ROSTER = [];
  for (let i = 0; featured.length < 8 && i < 8; i++) {
    const pool = i % 2 === 0 ? deepMen : deepWomen;
    const cand = pool[Math.floor(i / 2)];
    if (cand) featured.push(cand);
  }
  // 补足（任一性别用尽时用剩余 deep 填满到 8）
  for (const f of deepAll) {
    if (featured.length >= 8) break;
    if (!featured.includes(f)) featured.push(f);
  }

  return (
    <div>
      {/* ===== Hero ===== */}
      <section className="relative -mx-6 flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="pointer-events-none absolute inset-0">
          <ParticleField className="h-full w-full opacity-80" />
          <div className="absolute inset-0 bg-[radial-gradient(62%_52%_at_50%_45%,transparent,rgba(243,244,246,0.92))]" />
        </div>

        <FadeIn>
          <p className="mb-6 text-xs tracking-widest2 text-gold">
            {s.heroKicker}
          </p>
        </FadeIn>
        <FadeIn delay={0.12}>
          <h1 className="font-serif text-5xl leading-[1.15] text-parchment text-glow md:text-7xl">
            {s.heroTitleA}
            <br />
            <span className="text-gold-lt">{s.heroTitleB}</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.26}>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted">
            {s.heroLede}
          </p>
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/agents"
              className="group relative overflow-hidden rounded-full bg-gold px-8 py-3.5 font-medium text-white transition hover:bg-gold-lt"
            >
              <span className="relative z-10">{s.heroBrowse}</span>
            </Link>
            <Link
              href="/roundtable"
              className="rounded-full border border-black/15 px-8 py-3.5 font-medium text-parchment backdrop-blur-sm transition hover:border-gold/50 hover:text-gold-lt"
            >
              {s.heroRoundtable}
            </Link>
          </div>
        </FadeIn>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-glow-breathe text-muted">
          <span className="text-xs tracking-widest">{s.heroScroll}</span>
        </div>
      </section>

      {/* ===== 领域展陈 ===== */}
      <section className="py-20">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-widest2 text-gold">
                {s.fiveDomainsKicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-parchment">
                {s.fiveDomains}
              </h2>
            </div>
            <Link
              href="/agents"
              className="text-sm text-muted transition hover:text-parchment"
            >
              {lang === "en" ? "All 35 →" : "全部 35 位 →"}
            </Link>
          </div>
        </Reveal>

        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d) => {
            const meta = DOMAIN_META[d.key];
            const people = byDomain(d.key);
            return (
              <StaggerItem key={d.key}>
                <Link
                  href={`/agents?domain=${d.key}`}
                  className={`group block h-full rounded-2xl border border-black/10 ${meta.bg} p-6 ring-1 ring-inset ${meta.ring} transition duration-300 hover:-translate-y-1.5 hover:border-black/10`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className={`font-serif text-2xl ${meta.text}`}>
                      {s.domainLabel[d.key]}
                    </h3>
                    <span className="text-sm text-muted">
                      {lang === "en"
                        ? `${people.length}`
                        : `${people.length} 位`}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {s.domainBlurb[d.key]}
                  </p>
                  <div className="mt-5 flex -space-x-3">
                    {people.slice(0, 5).map((p) => (
                      <Portrait
                        key={p.id}
                        name={figureView(p, lang).name}
                        src={pm[p.id]}
                        domain={p.domain}
                        rounded="rounded-full"
                        className="h-11 w-11 ring-2 ring-white transition group-hover:translate-y-0"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-parchment/70">
                    {people
                      .slice(0, 3)
                      .map((p) => figureView(p, lang).name)
                      .join(" · ")}{" "}
                    …
                  </p>
                </Link>
              </StaggerItem>
            );
          })}

          <StaggerItem>
            <Link
              href="/roundtable"
              className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-gold/25 bg-gold/5 p-6 transition hover:border-gold/50"
            >
              <div>
                <h3 className="font-serif text-2xl text-gold-lt">
                  {s.rtTitle}
                </h3>
                <p className="mt-2 text-sm text-muted">{s.rtIntro}</p>
              </div>
              <span className="mt-6 text-sm text-gold transition group-hover:translate-x-1">
                {lang === "en" ? "Open →" : "去发起 →"}
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </section>

      {/* ===== 精选群贤 ===== */}
      <section className="py-12">
        <Reveal>
          <p className="text-xs tracking-widest2 text-gold">DEEP DOSSIERS</p>
          <h2 className="mt-2 font-serif text-3xl text-parchment">
            {lang === "en" ? "In-depth persona dossiers" : "已就深度人格档案"}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {lang === "en"
              ? "Hand-written multi-section dossiers, so the conversation hews closer to their thought and tone."
              : "逐字撰写七段范式档案，对话更贴其思维与语气。"}
          </p>
        </Reveal>

        <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((f) => {
            const v = figureView(f, lang);
            return (
              <StaggerItem key={f.id}>
                <Link
                  href={`/agents/${f.id}`}
                  className="group block overflow-hidden rounded-2xl border border-black/10 bg-haze/50 transition hover:-translate-y-1.5 hover:border-gold/30"
                >
                  <Portrait
                    name={v.name}
                    src={pm[f.id]}
                    domain={f.domain}
                    rounded="rounded-none"
                    className="aspect-[4/5] w-full transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-4">
                    <h3 className="font-serif text-lg text-parchment">
                      {v.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                      {v.oneLine}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>
    </div>
  );
}
