import type { Domain } from "@/data/roster";

export const DOMAIN_META: Record<
  Domain,
  { zh: string; text: string; bg: string; ring: string; dot: string }
> = {
  finance: {
    zh: "金融",
    text: "text-finance",
    bg: "bg-finance/10",
    ring: "ring-finance/40",
    dot: "bg-finance",
  },
  culture: {
    zh: "文化",
    text: "text-culture",
    bg: "bg-culture/10",
    ring: "ring-culture/40",
    dot: "bg-culture",
  },
  education: {
    zh: "教育",
    text: "text-education",
    bg: "bg-education/10",
    ring: "ring-education/40",
    dot: "bg-education",
  },
  politics: {
    zh: "政治",
    text: "text-politics",
    bg: "bg-politics/10",
    ring: "ring-politics/40",
    dot: "bg-politics",
  },
  tech: {
    zh: "科技",
    text: "text-tech",
    bg: "bg-tech/10",
    ring: "ring-tech/40",
    dot: "bg-tech",
  },
};
