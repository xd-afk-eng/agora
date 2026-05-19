// 仅服务端：从 cookie 读当前语言。客户端勿引此文件。
import { cookies } from "next/headers";
import { LANG_COOKIE, DEFAULT_LANG, normalizeLang, type Lang } from "@/lib/i18n";

export async function getLang(): Promise<Lang> {
  try {
    const c = await cookies();
    return normalizeLang(c.get(LANG_COOKIE)?.value);
  } catch {
    return DEFAULT_LANG;
  }
}
