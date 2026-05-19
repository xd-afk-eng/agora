"use client";

import { useState } from "react";
import type { Domain } from "@/data/roster";

// 明亮主题：[淡色背景, 主色(字形/描边)]
const HUE: Record<Domain, [string, string]> = {
  finance: ["#e7f1ed", "#27795f"],
  culture: ["#f5ece4", "#a8542f"],
  education: ["#e9edf7", "#39539c"],
  politics: ["#f6e9ed", "#9c3a54"],
  tech: ["#e9ecf7", "#3f51a0"],
};

export default function Portrait({
  name,
  src,
  domain,
  className = "",
  rounded = "rounded-2xl",
}: {
  name: string;
  src?: string | null;
  domain: Domain;
  className?: string;
  rounded?: string;
}) {
  const [broken, setBroken] = useState(false);
  const [tintBg, accent] = HUE[domain];
  const glyph = name.trim().charAt(0);
  const showImg = src && !broken;

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={{
        background: `radial-gradient(120% 100% at 50% 0%, ${tintBg}, #ffffff 72%)`,
      }}
    >
      {showImg ? (
        <img
          src={src as string}
          alt={name}
          loading="lazy"
          onError={() => setBroken(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="select-none font-serif leading-none"
            style={{
              fontSize: "min(46%, 7rem)",
              color: accent,
              opacity: 0.26,
            }}
          >
            {glyph}
          </span>
          <span
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{
              boxShadow: `inset 0 0 0 1px ${accent}26, inset 0 -50px 70px -44px rgba(20,24,34,0.16)`,
            }}
          />
        </div>
      )}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}55, transparent)`,
        }}
      />
    </div>
  );
}
