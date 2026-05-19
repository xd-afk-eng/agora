import AgentsBrowser from "@/components/AgentsBrowser";
import type { Domain } from "@/data/roster";
import { portraitMap } from "@/lib/portrait";
import { getLang } from "@/lib/lang-server";

const VALID: Domain[] = ["finance", "culture", "education", "politics", "tech"];

export default async function AgentsPage({
  searchParams,
}: {
  searchParams: { domain?: string };
}) {
  const d = searchParams?.domain;
  const initial: Domain | "all" =
    d && VALID.includes(d as Domain) ? (d as Domain) : "all";
  const lang = await getLang();
  return (
    <AgentsBrowser
      initialDomain={initial}
      portraits={portraitMap()}
      lang={lang}
    />
  );
}
