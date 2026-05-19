/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // 人格档案是运行时 fs 读取仓库内 markdown，必须显式 trace 进函数，
    // 否则本地正常、线上读不到（沿用个人IP站踩过的 Vercel outputFileTracing 坑）。
    outputFileTracingIncludes: {
      "/api/chat": ["./data/personas/**/*"],
      "/api/roundtable": ["./data/personas/**/*"],
      "/agents/[id]": ["./data/personas/**/*"],
    },
  },
};

export default nextConfig;
