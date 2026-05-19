import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "portraits");
const EXTS = ["jpg", "jpeg", "webp", "png", "avif"];

/** 服务端解析某人物肖像路径：public/portraits/<id>.<ext> 存在则返回 web 路径，否则 null。 */
export function portraitOf(id: string): string | null {
  for (const ext of EXTS) {
    const fp = path.join(DIR, `${id}.${ext}`);
    try {
      if (fs.existsSync(fp)) return `/portraits/${id}.${ext}`;
    } catch {
      /* ignore */
    }
  }
  return null;
}

/** 一次性拿到全部已就位肖像的 id→路径表，供列表页批量传给客户端组件。 */
export function portraitMap(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    if (!fs.existsSync(DIR)) return out;
    for (const f of fs.readdirSync(DIR)) {
      const m = f.match(/^(.+)\.(jpg|jpeg|webp|png|avif)$/i);
      if (m) out[m[1]] = `/portraits/${f}`;
    }
  } catch {
    /* ignore */
  }
  return out;
}
