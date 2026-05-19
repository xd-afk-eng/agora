import Roundtable from "@/components/Roundtable";
import { getFigure } from "@/data/roster";
import { portraitMap } from "@/lib/portrait";
import { getLang } from "@/lib/lang-server";

export default async function RoundtablePage({
  searchParams,
}: {
  searchParams: { pick?: string };
}) {
  const raw = (searchParams?.pick || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const initialPick = raw.filter((id) => Boolean(getFigure(id))).slice(0, 5);
  const lang = await getLang();
  return (
    <Roundtable
      initialPick={initialPick}
      portraits={portraitMap()}
      lang={lang}
    />
  );
}
