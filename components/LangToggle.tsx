"use client";

import { useTransition } from "react";

// 切换站点语言：写 cookie 后刷新，让所有服务端组件按新语言重渲染。
export default function LangToggle({ current }: { current: "zh" | "en" }) {
  const [pending, start] = useTransition();
  const next = current === "zh" ? "en" : "zh";
  const label = current === "zh" ? "EN" : "中";

  function toggle() {
    document.cookie = `lang=${next};path=/;max-age=31536000;samesite=lax`;
    start(() => {
      window.location.reload();
    });
  }

  return (
    <button
      onClick={toggle}
      disabled={pending}
      aria-label={current === "zh" ? "Switch to English" : "切换为中文"}
      title={current === "zh" ? "Switch to English" : "切换为中文"}
      className="ml-1 rounded-full border border-black/15 px-3 py-1.5 text-xs font-medium tracking-wide text-muted transition hover:border-gold/50 hover:text-parchment disabled:opacity-50"
    >
      {label}
    </button>
  );
}
