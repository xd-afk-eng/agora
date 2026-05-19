/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // 运行时 fs 读取的仓库文件必须显式 trace 进 serverless 函数，
    // 否则本地正常、线上读不到（沿用个人IP站踩过的 Vercel outputFileTracing 坑）。
    // - data/personas/**：人格档案（含 en/ 子目录，** 已递归覆盖）
    // - public/portraits/**：lib/portrait.ts 服务端 fs 判定肖像是否就位；
    //   动态路由(/agents、/roundtable)在函数内运行时读，不 trace 则线上 41 张全退化字形。
    outputFileTracingIncludes: {
      "/api/chat": ["./data/personas/**/*"],
      "/api/roundtable": ["./data/personas/**/*"],
      "/agents/[id]": ["./data/personas/**/*", "./public/portraits/**/*"],
      "/agents": ["./public/portraits/**/*"],
      "/chat/[id]": ["./public/portraits/**/*"],
      "/roundtable": ["./public/portraits/**/*"],
      "/": ["./public/portraits/**/*"],
    },
  },
};

export default nextConfig;
