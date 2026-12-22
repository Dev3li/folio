import { LANGUAGE_COOKIE, normalizeLanguage } from "@/lib/i18n/config";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function () {
  const cookieStore = await cookies();

  const savedLanguage = cookieStore.get(LANGUAGE_COOKIE)?.value;
  const language = normalizeLanguage(savedLanguage);

  redirect(`/${language}`);  
}
