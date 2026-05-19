import { Reveal } from "@/components/motion";
import { getLang } from "@/lib/lang-server";
import { t } from "@/lib/i18n";

export default async function About() {
  const lang = await getLang();
  const s = t(lang);
  const zh = (
    <>
      <p>
        百家 Agora 是一个跨领域人物的智识分身集合——金融、文化、教育、政治、科技各域有影响力者，皆可在此对谈。
      </p>
      <p>
        每位人物背后都有一份「思想人格档案」作为底层数据库：包含其时代坐标、世界观与价值排序、可操作的思维框架、语言风格与对话姿态。深度档案为逐字撰写，起步档案由结构化内核生成，二者均会注入对话以稳定人格。
      </p>
      <p>
        模型层做了 provider 抽象：默认接入一套 API，可一行配置切换到任意 OpenAI 兼容服务，不锁定单一供应商。
      </p>
      <p className="border-t border-black/10 pt-5 text-sm text-muted">
        重要声明：所有人物均为风格化致敬，非本人言论；不杜撰史实，对其身后之事均以「依其一贯思想推演」的方式呈现；投资、医疗、法律等高风险话题仅提供思维视角，不构成任何确定性建议。
      </p>
    </>
  );
  const en = (
    <>
      <p>
        Baijia Agora is a collection of intellectual avatars of influential
        figures across domains — finance, culture, education, politics and
        technology — each available to talk with here.
      </p>
      <p>
        Behind every figure is a "thought-and-persona dossier" as the underlying
        database: their place in their era, worldview and value ordering,
        actionable thinking frameworks, language style and conversational
        stance. In-depth dossiers are written by hand; starter dossiers are
        generated from a structured core. Both are injected into the
        conversation to keep the persona stable.
      </p>
      <p>
        The model layer is provider-abstracted: it connects to one API by
        default and can switch to any OpenAI-compatible service with a one-line
        config — not locked to a single vendor.
      </p>
      <p className="border-t border-black/10 pt-5 text-sm text-muted">
        Important: every figure is a stylized homage, not the real person's
        words; no fabricated history — anything after their lifetime is framed
        as inference from their consistent thought; high-stakes topics such as
        investing, medicine and law offer perspective only and constitute no
        definitive advice.
      </p>
    </>
  );
  return (
    <div className="py-16">
      <Reveal>
        <p className="text-xs tracking-widest2 text-gold">{s.aboutKicker}</p>
        <h1 className="mt-2 font-serif text-4xl text-parchment text-glow">
          {s.aboutTitle}
        </h1>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-7 max-w-2xl space-y-5 text-[15px] leading-relaxed text-parchment/85">
          {lang === "en" ? en : zh}
        </div>
      </Reveal>
    </div>
  );
}
