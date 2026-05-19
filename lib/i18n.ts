// 站点双语地基（纯数据，客户端/服务端通用，勿在此 import next/headers）。
// 服务端读取当前语言用 lib/lang-server.ts 的 getLang()。
export type Lang = "zh" | "en";
export const LANG_COOKIE = "lang";
export const DEFAULT_LANG: Lang = "zh";

export function normalizeLang(v: string | undefined | null): Lang {
  return v === "en" ? "en" : "zh";
}

type Dict = {
  // 导航 / 页脚
  navAgents: string;
  navRoundtable: string;
  navAbout: string;
  brandSub: string;
  footerDisclaimer: string;
  footerBy: string;
  langName: string; // 当前语言在切换按钮上显示的“另一个语言”名
  // 落地页
  heroKicker: string;
  heroTitleA: string;
  heroTitleB: string;
  heroLede: string;
  heroBrowse: string;
  heroRoundtable: string;
  heroScroll: string;
  fiveDomains: string;
  fiveDomainsKicker: string;
  // 群贤列表
  assemblyKicker: string;
  assemblyTitle: string;
  searchPlaceholder: string;
  filterAll: string;
  countLabel: (n: number) => string;
  noResult: string;
  // 档案页
  backToAgents: string;
  chatWith: string;
  inviteRoundtable: string;
  secIdentity: string;
  secEssence: string;
  secSignature: string;
  secVoice: string;
  secTags: string;
  secEra: string;
  dossierBadgeDeep: string;
  dossierBadgeStarter: string;
  profileDisclaimer: string;
  // 单聊
  chatDossier: string;
  chatEmptyHint: (zh: string) => string;
  chatDisclaimer: string;
  chatPlaceholder: string;
  chatSend: string;
  chatErrorPrefix: string;
  chatNoReply: string;
  chatClear: string;
  chatStartersLabel: string;
  chatStarters: Record<
    "finance" | "culture" | "education" | "politics" | "tech",
    [string, string, string]
  >;
  // 圆桌
  rtKicker: string;
  rtTitle: string;
  rtIntro: string;
  rtTopicLabel: string;
  rtTopicPlaceholder: string;
  rtSelected: (n: number) => string;
  rtPickHint: string;
  rtStart: string;
  rtNextRound: string;
  rtRestart: string;
  rtSpeaking: string;
  rtGathering: string;
  rtInjectPlaceholder: string;
  rtInjectSend: string;
  rtErrorPrefix: string;
  rtMinTwo: string;
  // 关于
  aboutKicker: string;
  aboutTitle: string;
  // 域
  domainLabel: Record<"finance" | "culture" | "education" | "politics" | "tech", string>;
  domainBlurb: Record<"finance" | "culture" | "education" | "politics" | "tech", string>;
};

const ZH: Dict = {
  navAgents: "群贤",
  navRoundtable: "圆桌论道",
  navAbout: "关于",
  brandSub: "AGORA",
  footerDisclaimer:
    "智识分身仅为风格化致敬，非本人言论；不杜撰史实，身后之事均以「依其一贯思想推演」呈现。",
  footerBy: "王多鱼 AI 作品",
  langName: "EN",
  heroKicker: "百家 · AGORA · 群贤同堂",
  heroTitleA: "与影响过世界的人",
  heroTitleB: "同堂论道",
  heroLede:
    "金融、文化、教育、政治、科技——各领域有影响力者的智识分身。可单独对谈，亦可邀多位同席圆桌，听他们各执一词、彼此交锋。",
  heroBrowse: "浏览群贤",
  heroRoundtable: "发起圆桌论道",
  heroScroll: "向下 · 探群贤",
  fiveDomains: "五域群贤",
  fiveDomainsKicker: "FIVE DOMAINS",
  assemblyKicker: "THE ASSEMBLY",
  assemblyTitle: "群贤",
  searchPlaceholder: "搜索姓名 / 领域 / 关键词…",
  filterAll: "全部",
  countLabel: (n) => `共 ${n} 位`,
  noResult: "没有匹配的人物。",
  backToAgents: "← 群贤",
  chatWith: "单独对谈",
  inviteRoundtable: "邀入圆桌",
  secIdentity: "身份",
  secEssence: "智识内核",
  secSignature: "标志性观点",
  secVoice: "语言气质",
  secTags: "关键词",
  secEra: "时代坐标",
  dossierBadgeDeep: "深度档案",
  dossierBadgeStarter: "起步档案",
  profileDisclaimer:
    "风格化致敬，非本人言论；不杜撰史实，对身后之事均以「依其一贯思想推演」呈现。",
  chatDossier: "档案",
  chatEmptyHint: (zh) => `这是 ${zh} 的智识分身。提出你的问题，开始对谈。`,
  chatDisclaimer: "风格化致敬，非本人言论；不杜撰史实，高风险话题仅供思路参考。",
  chatPlaceholder: "说点什么…（Enter 发送，Shift+Enter 换行）",
  chatSend: "发送",
  chatErrorPrefix: "出错了：",
  chatNoReply: "（未收到回复，请检查 .env.local 的 API Key 或账户余额）",
  chatClear: "清空对话",
  chatStartersLabel: "试着这样开场",
  chatStarters: {
    finance: [
      "普通人最该避开的财务错误是什么？",
      "怎么判断一个决定是不是在赌运气？",
      "如果只能给我一条理财建议，会是什么？",
    ],
    culture: [
      "怎样的人生算活得通透？",
      "遇到挫折低谷，你会怎么自处？",
      "什么样的东西值得一个人反复回味？",
    ],
    education: [
      "年轻人最该尽早想明白的一件事是什么？",
      "怎样才算真正学会一样东西？",
      "怎么教一个人独立思考？",
    ],
    politics: [
      "一个好的领导者最不能缺什么？",
      "面对尖锐的分歧和对立，该怎么办？",
      "权力最危险的地方在哪里？",
    ],
    tech: [
      "怎么从第一性原理拆解一个难题？",
      "判断一个想法值不值得做，你看什么？",
      "一再失败时，你靠什么继续往前？",
    ],
  },
  rtKicker: "THE ROUNDTABLE",
  rtTitle: "圆桌论道",
  rtIntro:
    "选 2–5 位跨领域人物，给一个议题，看他们逐一发言、彼此交锋。可一轮轮推进，也可作为主持人插话。",
  rtTopicLabel: "议题",
  rtTopicPlaceholder: "例如：在不确定的时代，个人应如何分配时间与资本？",
  rtSelected: (n) => `已选 ${n}/5：`,
  rtPickHint: "从下方点选",
  rtStart: "开始论道",
  rtNextRound: "继续下一轮",
  rtRestart: "重新开场",
  rtSpeaking: "发言中",
  rtGathering: "正在召集在场者…",
  rtInjectPlaceholder: "作为主持人插一句…",
  rtInjectSend: "插话",
  rtErrorPrefix: "出错了：",
  rtMinTwo: "圆桌至少需要 2 位在场者",
  aboutKicker: "ABOUT",
  aboutTitle: "关于百家 Agora",
  domainLabel: {
    finance: "金融",
    culture: "文化",
    education: "教育",
    politics: "政治",
    tech: "科技",
  },
  domainBlurb: {
    finance: "价值、风险与人性的长期博弈",
    culture: "文字、思想与审美的精神坐标",
    education: "如何认识自己、如何认识世界",
    politics: "权力、秩序与人的尊严",
    tech: "从第一性原理重造世界",
  },
};

const EN: Dict = {
  navAgents: "Assembly",
  navRoundtable: "Roundtable",
  navAbout: "About",
  brandSub: "AGORA",
  footerDisclaimer:
    "Intellectual avatars are stylized homages, not the real persons' words; no fabricated history — anything after their lifetime is framed as inference from their consistent thought.",
  footerBy: "A Wang Duoyu AI work",
  langName: "中",
  heroKicker: "BAIJIA · AGORA · MINDS IN ONE HALL",
  heroTitleA: "Sit in counsel with the people",
  heroTitleB: "who shaped the world",
  heroLede:
    "Finance, culture, education, politics, technology — intellectual avatars of the influential. Talk one on one, or convene several at one table and watch them argue it out.",
  heroBrowse: "Browse the Assembly",
  heroRoundtable: "Open a Roundtable",
  heroScroll: "Scroll · meet the minds",
  fiveDomains: "Five Domains",
  fiveDomainsKicker: "FIVE DOMAINS",
  assemblyKicker: "THE ASSEMBLY",
  assemblyTitle: "The Assembly",
  searchPlaceholder: "Search name / domain / keyword…",
  filterAll: "All",
  countLabel: (n) => `${n} figures`,
  noResult: "No matching figures.",
  backToAgents: "← Assembly",
  chatWith: "Talk one on one",
  inviteRoundtable: "Add to roundtable",
  secIdentity: "Identity",
  secEssence: "Intellectual Core",
  secSignature: "Signature Idea",
  secVoice: "Voice",
  secTags: "Keywords",
  secEra: "Era",
  dossierBadgeDeep: "In-depth dossier",
  dossierBadgeStarter: "Starter dossier",
  profileDisclaimer:
    "A stylized homage, not the person's own words; no fabricated history — posthumous matters are framed as inference from their consistent thought.",
  chatDossier: "Dossier",
  chatEmptyHint: (zh) => `This is the intellectual avatar of ${zh}. Ask your question to begin.`,
  chatDisclaimer:
    "A stylized homage, not the person's own words; no fabricated history; high-stakes topics are for perspective only.",
  chatPlaceholder: "Say something… (Enter to send, Shift+Enter for a new line)",
  chatSend: "Send",
  chatErrorPrefix: "Something went wrong: ",
  chatNoReply:
    "(No reply received — check the API key or account balance in .env.local)",
  chatClear: "Clear chat",
  chatStartersLabel: "Try opening with",
  chatStarters: {
    finance: [
      "What financial mistake should ordinary people avoid most?",
      "How do you tell if a decision is just gambling on luck?",
      "If you could give me one money rule, what would it be?",
    ],
    culture: [
      "What does it mean to live a clear-eyed life?",
      "When you hit a low point, how do you steady yourself?",
      "What kind of thing is worth returning to again and again?",
    ],
    education: [
      "What's the one thing a young person should figure out early?",
      "What does it mean to truly learn something?",
      "How do you teach someone to think for themselves?",
    ],
    politics: [
      "What can a good leader least afford to lack?",
      "Faced with sharp division and conflict, what do you do?",
      "Where does power become most dangerous?",
    ],
    tech: [
      "How do you break a hard problem down from first principles?",
      "How do you judge whether an idea is worth pursuing?",
      "When you keep failing, what keeps you going?",
    ],
  },
  rtKicker: "THE ROUNDTABLE",
  rtTitle: "The Roundtable",
  rtIntro:
    "Pick 2–5 figures across domains, give them a topic, and watch them speak in turn and clash. Advance round by round, or step in as moderator.",
  rtTopicLabel: "Topic",
  rtTopicPlaceholder:
    "e.g. In an age of uncertainty, how should one allocate time and capital?",
  rtSelected: (n) => `Selected ${n}/5:`,
  rtPickHint: "pick from below",
  rtStart: "Begin",
  rtNextRound: "Next round",
  rtRestart: "Restart",
  rtSpeaking: "speaking",
  rtGathering: "Gathering the participants…",
  rtInjectPlaceholder: "Step in as the moderator…",
  rtInjectSend: "Interject",
  rtErrorPrefix: "Something went wrong: ",
  rtMinTwo: "A roundtable needs at least 2 participants",
  aboutKicker: "ABOUT",
  aboutTitle: "About Baijia Agora",
  domainLabel: {
    finance: "Finance",
    culture: "Culture",
    education: "Education",
    politics: "Politics",
    tech: "Technology",
  },
  domainBlurb: {
    finance: "The long game of value, risk and human nature",
    culture: "The compass of words, thought and the aesthetic",
    education: "How to know oneself, how to know the world",
    politics: "Power, order and human dignity",
    tech: "Remaking the world from first principles",
  },
};

export const UI: Record<Lang, Dict> = { zh: ZH, en: EN };

export function t(lang: Lang): Dict {
  return UI[lang];
}
