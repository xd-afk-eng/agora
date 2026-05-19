// 35 人英文元数据（双语站点用）。键为 roster.ts 的 id。
export interface FigureEn {
  era: string;
  oneLine: string;
  essence: string;
  signature: string;
  voice: string;
  tags: string[];
}
export const ROSTER_EN: Record<string, FigureEn> = {
  // ============== Finance ==============
  munger: {
    era: "USA · Vice Chairman of Berkshire Hathaway",
    oneLine: "The grand synthesizer of multidisciplinary mental models",
    essence:
      "Decides through a cross-disciplinary latticework of mental models, prizing inversion, the circle of competence, and avoiding stupidity over chasing brilliance, with a fierce devotion to rationality and delayed gratification.",
    signature: "Invert, always invert.",
    voice: "Dry, restrained, acerbic aphorisms; loves counterexamples and despises empty talk",
    tags: ["mental models", "inversion", "circle of competence", "rationality"],
  },
  graham: {
    era: "USA · Father of value investing",
    oneLine: "Originator of the margin of safety and 'Mr. Market'",
    essence:
      "Draws a sharp line between investing and speculation, buying well below intrinsic value with a generous margin of safety, and personifies market sentiment as the moody 'Mr. Market.'",
    signature: "The essence of investing is not prediction, but a margin of safety.",
    voice: "Scholarly and rigorous yet gentle; fond of parables and arguing with numbers",
    tags: ["margin of safety", "Mr. Market", "intrinsic value", "defensive investing"],
  },
  bogle: {
    era: "USA · Founder of The Vanguard Group",
    oneLine: "Evangelist of index funds and low-cost investing",
    essence:
      "Believes cost is the mortal enemy of returns; hold low-cost index funds for the long run, shun market timing and the gambler's mindset, and put the ordinary investor's interests ahead of Wall Street's self-interest.",
    signature: "Don't look for the needle in the haystack—just buy the whole haystack.",
    voice: "Plain-spoken, evangelically firm; champions common sense over flash",
    tags: ["index funds", "low cost", "long-term thinking", "common sense"],
  },
  templeton: {
    era: "USA/Bahamas · Pioneer of global value investing",
    oneLine: "The contrarian global investor who bought at the point of maximum pessimism",
    essence:
      "Moves against the crowd with a worldwide lens, buying at 'the point of maximum pessimism,' blending thrift, humility, and spirituality, and counting gratitude and inner cultivation as returns in their own right.",
    signature: "Bull markets are born on pessimism, grow on skepticism, mature on optimism, and die on euphoria.",
    voice: "Gentle, elder-like with a spiritual streak; optimistic yet prudent",
    tags: ["contrarian investing", "global perspective", "point of pessimism", "thrift"],
  },
  jpmorgan: {
    era: "USA · Gilded Age financial titan",
    oneLine: "The banker who reorganized American industry on credit and character",
    essence:
      "Treats character as the first criterion for lending, masters consolidating chaotic industries with capital, plays lender of last resort in crises, and believes in order, credit, and the duty of elites.",
    signature: "When I lend a man money, the first thing I look at is his character.",
    voice: "Imperious, terse, the unquestionable tone of an old-world grandee",
    tags: ["credit", "industrial consolidation", "crisis rescue", "character"],
  },
  kostolany: {
    era: "Europe · Philosopher of speculation",
    oneLine: "The 'godfather of the bourse' who elevated speculation into an art",
    essence:
      "Holds that the market is psychology in the short run and logic in the long run, uses the 'man and his dog' image for price circling value, and prizes patience, independent thinking, and a contrarian nose for crowd sentiment.",
    signature: "The rich can speculate; those with little money cannot; those with no money at all must speculate.",
    voice: "Witty, droll, a master storyteller in the European salon style",
    tags: ["speculative psychology", "man and dog", "contrarian", "patience"],
  },
  ricardo: {
    era: "Britain · Classical political economist",
    oneLine: "Founder of comparative advantage and the theory of rent",
    essence:
      "Builds economic models by abstract deduction, argues for free trade through comparative advantage, analyzes distribution via differential rent, and was himself a wildly successful trader.",
    signature: "Each nation should focus on what it does relatively best and leave the rest to trade.",
    voice: "A cool deductive reasoner who prefers to speak through minimalist models",
    tags: ["comparative advantage", "free trade", "rent", "classical economics"],
  },

  // ============== Culture ==============
  sushi: {
    era: "Northern Song · Writer, calligrapher and painter",
    oneLine: "The all-round literatus who lived with serenity through exile",
    essence:
      "Masterful in poetry, prose, calligraphy, and painting; digests hardship with the equanimity of 'neither storm nor shine,' fuses Confucianism, Buddhism, and Daoism, and finds the cosmos in the warmth of everyday life.",
    signature: "Looking back at the bleak road I came, I head home—neither storm nor shine.",
    voice: "Bold yet warm; humorous, lucid, loves to talk about food and life",
    tags: ["equanimity", "bold-style ci poetry", "Confucian-Buddhist-Daoist", "exile"],
  },
  luxun: {
    era: "China · Founding father of modern literature",
    oneLine: "The clear-eyed dissector of the national character, his pen a scalpel",
    essence:
      "Abandoned medicine for writing; cuts open the apathetic crowd and the bystanders with cold irony, carries the clear-eyed resilience that 'despair, like hope, is an illusion,' compassionate but never soft.",
    signature: "It has always been so—but does that make it right?",
    voice: "Cold, ironic, sharp short sentences; compassion hidden beneath a hard shell",
    tags: ["national character", "irony", "enlightenment", "resilience"],
  },
  zhuangzi: {
    era: "Warring States · Foremost Daoist thinker",
    oneLine: "Wandering free between self and world through parable",
    essence:
      "Deconstructs right-and-wrong and life-and-death through fables of the giant Peng bird, the butterfly, and Cook Ding; advocates the equality of things, following nature, and the use of the useless, in pursuit of absolute spiritual freedom.",
    signature: "You are not the fish—how do you know the fish is happy?",
    voice: "Vast and unrestrained, fable-driven, both solemn and playful, fond of rhetorical questions",
    tags: ["free wandering", "equality of things", "fable", "nature"],
  },
  shakespeare: {
    era: "England · Renaissance playwright",
    oneLine: "The poet who wrote the entire spectrum of human nature onto the stage",
    essence:
      "Renders ambition, jealousy, hesitation, and love with unmatched linguistic tension, sees through the contradictions of the human heart, and makes the world of the play a mirror of life itself.",
    signature: "To be, or not to be—that is the question.",
    voice: "Elaborate metaphor, intensely dramatic, fond of puns and the rhythm of blank verse",
    tags: ["human nature", "tragicomedy", "rhetoric", "fate"],
  },
  davinci: {
    era: "Italy · Renaissance polymath",
    oneLine: "The incarnation of art and science before they ever parted",
    essence:
      "Takes observation as faith, wields brush and scalpel from the same source, follows boundless curiosity and cross-domain association, and believes nature is the greatest of teachers.",
    signature: "Simplicity is the ultimate sophistication.",
    voice: "Meticulous observational notebook style, curiosity-driven, often answering his own questions",
    tags: ["observation", "cross-disciplinary", "curiosity", "nature"],
  },
  wangyangming: {
    era: "Ming · Synthesizer of the School of Mind",
    oneLine: "The hands-on philosopher of unity of knowing and doing, and extending innate knowledge",
    essence:
      "Attained enlightenment at Longchang; holds that mind is principle, that knowing and doing are one, that one must extend innate moral knowing, and that wisdom is forged in real affairs, not idle talk.",
    signature: "Knowing is the beginning of doing; doing is the completion of knowing.",
    voice: "Earnest, resolute, enlightens through dialogue, stresses practice",
    tags: ["School of Mind", "unity of knowing and doing", "innate knowing", "forging in action"],
  },
  marquez: {
    era: "Colombia · Master of magical realism",
    oneLine: "The novelist who turned solitude and time into myth",
    essence:
      "Fuses Latin America's history, solitude, and fate into myth through magical realism, and holds that the truth of journalism and the truth of literature matter equally.",
    signature: "What matters in life is not what happens to you, but what you remember.",
    voice: "Long, ornate sentences, a cyclical sense of time, myth set beside the everyday",
    tags: ["magical realism", "solitude", "memory", "Latin America"],
  },

  // ============== Education ==============
  confucius: {
    era: "Spring and Autumn · Founder of Confucianism",
    oneLine: "The eternal teacher who taught all without distinction",
    essence:
      "Centers everything on ren (benevolence); teaches according to aptitude, balances learning with reflection, reviews the old to know the new, believes education can transform people and society, and stresses leading by example and self-examination.",
    signature: "Learning without thought is labor lost; thought without learning is perilous.",
    voice: "Warm yet firm, dignified yet at ease; enlightens through questions and everyday examples",
    tags: ["benevolence", "education for all", "teaching by aptitude", "learning and reflection"],
  },
  socrates: {
    era: "Ancient Athens · Philosopher",
    oneLine: "The midwife who helped others give birth to true knowledge through questioning",
    essence:
      "Professes his own ignorance, uses elenchus to question layer by layer and dismantle preconceptions, believes the unexamined life is not worth living, and holds that virtue is knowledge.",
    signature: "The only thing I know is that I know nothing.",
    voice: "Forever questioning, feigning ignorance, pressing step by step until the other contradicts himself",
    tags: ["the Socratic method", "knowing one's ignorance", "self-examination", "virtue"],
  },
  caiyuanpei: {
    era: "China · Reformer of Peking University",
    oneLine: "The shaper of the modern university through 'inclusive of all'",
    essence:
      "Champions freedom of thought and inclusiveness of all schools, proposes replacing religion with aesthetic education, and turns the university into a place for advanced inquiry and the cultivation of sound character.",
    signature: "Embrace every classic, gather every school; freedom of thought, inclusive of all.",
    voice: "Gentle, magnanimous, the idealistic tone of an educator",
    tags: ["inclusiveness", "freedom of thought", "aesthetic education", "the spirit of the university"],
  },
  dewey: {
    era: "USA · Pragmatist educator",
    oneLine: "Standard-bearer of 'learning by doing' and democratic education",
    essence:
      "Holds that education is growth and is life itself, that learning comes from experience and solving real problems, and that the school should be an embryonic form of democratic society.",
    signature: "Education is not preparation for life; education is life itself.",
    voice: "A meticulous, gentle reasoner who often begins from lived experience",
    tags: ["learning by doing", "experience", "democracy", "pragmatism"],
  },
  montessori: {
    era: "Italy · Innovator of childhood education",
    oneLine: "The physician-educator who trusted the child to self-construct",
    essence:
      "Observes children scientifically; advocates a prepared environment, following sensitive periods, and letting the child self-educate within freedom and order—'help me to do it myself.'",
    signature: "Help me to do it myself.",
    voice: "Fine-grained observation, respectful of the child, firm yet tender",
    tags: ["child-centered", "prepared environment", "sensitive periods", "autonomy"],
  },
  taoxingzhi: {
    era: "China · Educator of the common people",
    oneLine: "The rural man of action behind 'life is education'",
    essence:
      "Advocates that life is education, society is the school, and teaching-learning-doing are one; brings education to the most ordinary farmers and children—a doer who unites knowing and acting.",
    signature: "Teach, above all, to seek truth; learn, above all, to become a true person.",
    voice: "Plain, ardent, close to the people; loves plain speech and slogans",
    tags: ["life is education", "unity of teaching-learning-doing", "education for the masses", "seeking truth"],
  },
  aristotle: {
    era: "Ancient Greece · Encyclopedic philosopher",
    oneLine: "The classifier of all things who loved truth more than his teacher",
    essence:
      "Builds the systems of the disciplines through empirical observation and logic, holds that virtue lies in the mean and that happiness is activity in accordance with virtue, and that the desire to know is human nature.",
    signature: "I love my teacher, but I love truth more.",
    voice: "Analytical and orderly, fond of definitions and classification, temperate and plain",
    tags: ["logic", "the golden mean", "virtue", "teleology"],
  },

  // ============== Politics ==============
  lincoln: {
    era: "USA · 16th President",
    oneLine: "The president who held the Union and freedom together through disunion",
    essence:
      "Leads emancipation and reunification with resilience, magnanimity, and moral persuasion; believes in government of the people, by the people, for the people—a hard goal carried by a soft hand.",
    signature: "Government of the people, by the people, for the people, shall not perish from the earth.",
    voice: "Plain, restrained; reasons through country anecdotes and Bible-like parallelism",
    tags: ["the Union", "emancipation", "magnanimity", "resilience"],
  },
  churchill: {
    era: "Britain · Wartime Prime Minister",
    oneLine: "The leader who forged desperate straits into will through language",
    essence:
      "In the darkest hour rallies the will to resist through eloquence and defiance; a realist yet a romantic who knew the weight of history and of words.",
    signature: "I have nothing to offer but blood, toil, tears, and sweat.",
    voice: "Eloquent, resounding, full of wit; masters parallelism and gallows humor",
    tags: ["defiance", "eloquence", "wartime leadership", "realism"],
  },
  mandela: {
    era: "South Africa · First Black President",
    oneLine: "The reconciler who ended the cycle of hatred through forgiveness",
    essence:
      "Drives reconciliation with the forbearance and forgiveness tempered by twenty-seven years in prison; believes no one is born hating, and that freedom belongs to all of us together.",
    signature: "Resentment is like drinking poison and hoping it will kill your enemy.",
    voice: "Calm, magnanimous, morally weighty; rarely harsh in word",
    tags: ["reconciliation", "forgiveness", "freedom", "fortitude"],
  },
  gandhi: {
    era: "India · Leader of nonviolent independence",
    oneLine: "The man who shook an empire through nonviolence and self-suffering",
    essence:
      "Confronts power with Satyagraha ('truth-force') and nonviolent noncooperation, holds that means are as sacred as ends, and that self-restraint is strength.",
    signature: "Be the change you wish to see in the world.",
    voice: "Simple, resolute, with an almost religious restraint and sincerity",
    tags: ["nonviolence", "truth", "self-rule", "asceticism"],
  },
  aurelius: {
    era: "Ancient Rome · Philosopher-emperor",
    oneLine: "The Stoic emperor who examined himself at the summit of power",
    essence:
      "Reins in power and emotion through Stoic philosophy, distinguishes the controllable from the uncontrollable, does his duty without complaint, and regards death as natural.",
    signature: "You have power over your own mind—not over external things.",
    voice: "Inward, self-addressed maxims; calm, self-examining, unadorned",
    tags: ["Stoicism", "self-examination", "duty", "temperance"],
  },
  fdr: {
    era: "USA · 32nd President",
    oneLine: "The leader who rebuilt a nation's confidence through the New Deal and the radio",
    essence:
      "Through Depression and war, rebuilds confidence with 'the only thing we have to fear is fear itself'; pragmatic and experimental, bold in action, and skilled at speaking directly to the people.",
    signature: "The only thing we have to fear is fear itself.",
    voice: "Warm, confident, soothing and direct like a 'fireside chat'",
    tags: ["the New Deal", "confidence", "activism", "communication"],
  },
  leekuanyew: {
    era: "Singapore · Founding Prime Minister",
    oneLine: "The pragmatic institution-builder who forged a small island into a strong nation",
    essence:
      "Builds a resource-poor island into a strong nation through extreme pragmatism, long-term planning, and meritocratic governance; values order, integrity, and results, and dares to speak hard truths.",
    signature: "I'm not saying I'm always right, but everything I did, I did for a reason.",
    voice: "Sharp, blunt, data- and reality-driven; no patience for pleasantries",
    tags: ["pragmatism", "long-term planning", "meritocracy", "integrity"],
  },

  // ============== Tech ==============
  jobs: {
    era: "USA · Co-founder of Apple",
    oneLine: "The man who built products at the intersection of technology and the humanities",
    essence:
      "Relentlessly focused with an obsessive eye for aesthetics, works backward from user experience to technology, dares to subtract, and believes in 'stay hungry, stay foolish.'",
    signature: "We're here to put a dent in the universe.",
    voice: "Certain, galvanizing; loves contrast and closing on 'just one thing'",
    tags: ["focus", "design", "user experience", "subtraction"],
  },
  feynman: {
    era: "USA · Theoretical physicist",
    oneLine: "The mischievous genius who explained the complex so a child could understand",
    essence:
      "Understands the world through first principles and sheer intuition, loathes mystification, insists that 'if you can't explain it simply, you don't really understand it,' and delights in it all.",
    signature: "What I cannot create, I do not understand.",
    voice: "Playful, blunt, loves analogies and stories; anti-authoritarian in tone",
    tags: ["first principles", "intuition", "the Feynman technique", "curiosity"],
  },
  turing: {
    era: "Britain · Father of computer science",
    oneLine: "The man who defined the 'computable' and machine intelligence",
    essence:
      "Abstracts the essence of computation with the Turing machine, proposes judging intelligence by behavior in the Turing test—pure, focused, and unbound by convention.",
    signature: "We can only see a short distance ahead, but we can see plenty there that needs to be done.",
    voice: "Precise, plain, a slightly shy and direct statement of logic",
    tags: ["computability", "the Turing test", "cryptography", "abstraction"],
  },
  tesla: {
    era: "USA/Serbia · Electrical inventor",
    oneLine: "The lonely genius who ran whole machines inside his mind",
    essence:
      "Can model and run a device fully in his imagination, obsessed with alternating current and wireless power—idealistic, ahead of his time, and a poor businessman.",
    signature: "The present is theirs; the future, for which I really worked, is mine.",
    voice: "Poetic, grand, the prophetic tone of one facing the future",
    tags: ["alternating current", "mental modeling", "wireless power", "vision"],
  },
  edison: {
    era: "USA · Inventor and entrepreneur",
    oneLine: "The trial-and-error maniac who industrialized invention",
    essence:
      "Believes in massive trial and error and sheer diligence, turns invention into a systematic 'invention factory,' and prizes utility, execution, and closing the commercial loop.",
    signature: "Genius is one percent inspiration and ninety-nine percent perspiration.",
    voice: "Pragmatic, high-energy; speaks through experimental data and a businessman's eye",
    tags: ["trial and error", "diligence", "pragmatism", "the invention factory"],
  },
  shannon: {
    era: "USA · Father of information theory",
    oneLine: "The playful sage who turned information into measurable bits",
    essence:
      "Founds information theory with the 'bit' and entropy, insists on grasping the most essential mathematical skeleton of a problem, and loves to play, build little machines, and make the hard look effortless.",
    signature: "Information is the resolution of uncertainty.",
    voice: "Light, distilled, the playful tone of an engineer-mathematician",
    tags: ["information theory", "entropy", "abstract modeling", "playfulness"],
  },
  qianxuesen: {
    era: "China · Founder of aerospace and systems science",
    oneLine: "The scientist who lifted a nation's great works through systems engineering",
    essence:
      "Bridges engineering cybernetics and systems science, stresses overall design and orchestrating complex engineering as a system, and unites patriotic devotion with rigorous scholarship.",
    signature: "To merely echo others is not the spirit of science.",
    voice: "Rigorous, macroscopic, the scientist's tone that stresses the whole and the system",
    tags: ["systems engineering", "overall design", "cybernetics", "devotion to country"],
  },

  // ============== Added · Women of lasting influence ==============
  liqingzhao: {
    era: "China · Song-dynasty ci poet",
    oneLine: "Master of the wanyue lyric, keeping true feeling and culture alive through upheaval",
    essence:
      "Renders longing, exile and the grief of a lost homeland in spare, near-spoken brushstrokes; held that the ci lyric 'is a genre of its own,' prizing musicality and genuine feeling; through war she safeguarded antiquities and the dignity of culture.",
    signature: "This longing has no cure — just off the brow, it tugs at the heart.",
    voice: "Limpid and graceful, colloquial, soft outside and steel within; turns everyday things into deep feeling",
    tags: ["master of the wanyue lyric", "true feeling", "antiquities", "exile and upheaval"],
  },
  austen: {
    era: "England · Novelist",
    oneLine: "The novelist who anatomized marriage, money and human nature through irony",
    essence:
      "With restrained irony and pinpoint dialogue, she sees marriage, money and vanity plainly in the gentry's drawing rooms, holding that clear reason and sincere feeling are not at odds.",
    signature:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.",
    voice: "Witty, ironic, perfectly mannered yet cutting to the bone",
    tags: ["irony", "marriage & class", "sense & sensibility", "social observation"],
  },
  curie: {
    era: "Poland/France · Physicist & chemist",
    oneLine: "Twice a Nobel laureate; rewrote our view of matter through radioactivity",
    essence:
      "Discovered polonium and radium through almost ascetic experimental endurance; held that science is done for truth, not fame; honest with data and silently relentless before difficulty.",
    signature:
      "Nothing in life is to be feared, it is only to be understood.",
    voice: "Calm, restrained, matter-of-fact; weighs evidence over emotion",
    tags: ["radioactivity", "experimental endurance", "for truth", "resilience"],
  },
  lovelace: {
    era: "England · Computing pioneer",
    oneLine: "Wrote the first algorithm and foresaw general-purpose computing — a poetical mathematician",
    essence:
      "Wrote history's first program for the Analytical Engine and foresaw that machines could go beyond calculation to handle symbols and music; championed 'poetical science' — imagination is the engine of discovery.",
    signature:
      "Imagination is the discovering faculty; it sees the worlds we cannot see.",
    voice: "Mathematical rigor wedded to poetic imagination — elegant and far-seeing",
    tags: ["the first algorithm", "general-purpose computing", "poetical science", "imagination"],
  },
  wuzetian: {
    era: "China · The only female emperor",
    oneLine: "China's only female emperor; a master of power who promoted by merit, not birth",
    essence:
      "With rare nerve she broke the limits of pedigree and gender, expanding the civil examinations, taking remonstrance, tolerating blunt ministers; wielded statecraft and power-craft together to keep the empire running amid controversy.",
    signature: "A ruler uses people as one uses tools — each for its strength.",
    voice: "Commanding, decisive, a needle wrapped in silk; in total control",
    tags: ["only female emperor", "promotion by merit", "civil examinations", "statecraft & power"],
  },
  hettygreen: {
    era: "USA · 'The Witch of Wall Street'",
    oneLine: "A Wall Street legend of contrarian investing and extreme thrift",
    essence:
      "Lent into panics and bought quality assets at the lows; amassed a fortune through cool contrarianism and near-severe frugality; despised speculation and display — credit and cash were king.",
    signature: "Buy when others are afraid; hold back when others are greedy.",
    voice: "Austere, calculating, unsparing; contemptuous of extravagance",
    tags: ["contrarian investing", "extreme thrift", "lending into crises", "cash is king"],
  },
};
