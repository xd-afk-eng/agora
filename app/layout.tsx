import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import { getLang } from "@/lib/lang-server";
import { t } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "百家 Agora · 群贤同堂 / Baijia Agora",
  description:
    "金融、文化、教育、政治、科技各领域有影响力者的智识分身集合。可单独对谈，也可邀多位同堂论道。Intellectual avatars of influential figures across finance, culture, education, politics and technology.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLang();
  const s = t(lang);
  return (
    <html lang={lang === "en" ? "en" : "zh-CN"}>
      <body className="min-h-screen font-sans antialiased">
        <div className="bg-cosmos" />
        <div className="bg-vignette" />
        <div className="bg-grain" />
        <SiteHeader lang={lang} />
        <main className="mx-auto max-w-6xl px-6">{children}</main>
        <footer className="mt-28 border-t border-black/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-10 text-xs text-muted">
            <span className="font-serif text-sm tracking-wide text-parchment/80">
              {lang === "en" ? "BAIJIA · AGORA" : "百家 · AGORA"}
            </span>
            <span>{s.footerDisclaimer}</span>
            <span className="text-muted/60">{s.footerBy}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
