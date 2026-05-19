import Link from "next/link";
import { notFound } from "next/navigation";
import { getFigure, figureView, ROSTER } from "@/data/roster";
import { hasDossier } from "@/lib/personas";
import { portraitOf } from "@/lib/portrait";
import { DOMAIN_META } from "@/lib/ui";
import { getLang } from "@/lib/lang-server";
import { t } from "@/lib/i18n";
import Portrait from "@/components/Portrait";
import { Reveal } from "@/components/motion";

export function generateStaticParams() {
  return ROSTER.map((f) => ({ id: f.id }));
}

export default async function FigureProfile({
  params,
}: {
  params: { id: string };
}) {
  const f = getFigure(params.id);
  if (!f) notFound();
  const lang = await getLang();
  const s = t(lang);
  const v = figureView(f, lang);
  const meta = DOMAIN_META[f.domain];
  const deep = hasDossier(f.id);
  const src = portraitOf(f.id);

  return (
    <div className="py-12">
      <Reveal>
        <Link
          href="/agents"
          className="text-sm text-muted transition hover:text-parchment"
        >
          {s.backToAgents}
        </Link>
      </Reveal>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,360px)_1fr]">
        {/* 肖像列 */}
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <Portrait
            name={v.name}
            src={src}
            domain={f.domain}
            className="aspect-[4/5] w-full"
          />
          <div className="mt-5 flex flex-wrap gap-2">
            <span
              className={`rounded-full ${meta.bg} px-3 py-1 text-sm ${meta.text}`}
            >
              {s.domainLabel[f.domain]}
            </span>
            <span
              className={
                deep
                  ? "rounded-full border border-gold/40 px-3 py-1 text-xs text-gold"
                  : "rounded-full border border-black/10 px-3 py-1 text-xs text-muted"
              }
            >
              {deep ? s.dossierBadgeDeep : s.dossierBadgeStarter}
            </span>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href={`/chat/${f.id}`}
              className="rounded-full bg-gold px-7 py-3 text-center font-medium text-white transition hover:bg-gold-lt"
            >
              {s.chatWith}
            </Link>
            <Link
              href={`/roundtable?pick=${f.id}`}
              className="rounded-full border border-black/15 px-7 py-3 text-center font-medium text-parchment transition hover:border-gold/50"
            >
              {s.inviteRoundtable}
            </Link>
          </div>
        </Reveal>

        {/* 内容列 */}
        <div>
          <Reveal>
            <h1 className="font-serif text-5xl text-parchment text-glow">
              {v.name}
            </h1>
            <p className="mt-2 text-muted">
              {v.sub} · {v.lifespan} · {v.era}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="my-9 border-l-2 border-gold/50 pl-6 font-serif text-2xl leading-relaxed text-gold-lt md:text-3xl">
              {lang === "en" ? `"${v.signature}"` : `「${v.signature}」`}
            </blockquote>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="space-y-5 text-[15px] leading-relaxed text-parchment/85">
              <div>
                <p className="mb-1 text-xs tracking-widest text-muted">
                  {s.secIdentity}
                </p>
                <p>{v.oneLine}</p>
              </div>
              <div>
                <p className="mb-1 text-xs tracking-widest text-muted">
                  {s.secEssence}
                </p>
                <p>{v.essence}</p>
              </div>
              <div>
                <p className="mb-1 text-xs tracking-widest text-muted">
                  {s.secVoice}
                </p>
                <p>{v.voice}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 flex flex-wrap gap-2">
              {v.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/10 px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-9 border-t border-black/10 pt-5 text-xs leading-relaxed text-muted/70">
              {lang === "en"
                ? `Note: this is a stylized intellectual avatar of ${v.name}, generated from public thought and a persona dossier — not the person's own words; no fabricated history, and posthumous matters are framed as inference from their consistent thought.`
                : `说明：此为 ${f.zh} 的风格化智识分身，依据公开思想与人格档案生成，非本人言论；不杜撰史实，对其身后之事均以「依其一贯思想推演」呈现。`}
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
