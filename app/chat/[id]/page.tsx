import { notFound } from "next/navigation";
import { getFigure, ROSTER } from "@/data/roster";
import { portraitOf } from "@/lib/portrait";
import { getLang } from "@/lib/lang-server";
import ChatRoom from "@/components/ChatRoom";

export function generateStaticParams() {
  return ROSTER.map((f) => ({ id: f.id }));
}

export default async function ChatPage({
  params,
}: {
  params: { id: string };
}) {
  const f = getFigure(params.id);
  if (!f) notFound();
  const lang = await getLang();
  return <ChatRoom figure={f} portrait={portraitOf(f.id)} lang={lang} />;
}
