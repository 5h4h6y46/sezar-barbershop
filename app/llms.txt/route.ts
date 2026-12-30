import { LANGUAGES, localizedPath } from "@/lib/locale";
import { localizedSeo } from "../content/seo";
import { routes } from "../content/site";
import { CONTACT, SITE_URL, type Language } from "../content/types";

// Required for Route Handlers when `output: "export"` is enabled.
export const dynamic = "force-static";

const sectionTitle: Record<Language, string> = {
  en: "English pages (/en/)",
  fa: "صفحات فارسی (Farsi — root URLs)",
  ar: "الصفحات العربية (Arabic — /ar/)",
};

/** Collapse whitespace so every page fits on one Markdown list line. */
function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/**
 * `llms.txt` — a plain-Markdown index of the site for AI agents and answer
 * engines (https://llmstxt.org). Lists key business facts and every page in
 * all three languages with its localized title and description.
 */
export function GET() {
  const lines: string[] = [
    "# Sezar Men's Barbershop",
    "",
    "> Sezar Men's Barbershop (آرایشگاه مردانه سزار / صالون سيزار للرجال) is a men's barbershop with more than 20 years of experience in Shiraz and Kish, Iran. Services include men's haircuts and hairstyles, hair color, hair texture, groom styling, hair transplant and barbershop consulting. The website is available in Farsi (root URLs), English (/en/) and Arabic (/ar/).",
    "",
    "## Key facts",
    "",
    "- Business names: Sezar Men's Barbershop (English), آرایشگاه مردانه سزار (Farsi), صالون سيزار للرجال (Arabic)",
    "- Founder / master barber: Iman Hajatdoust (Iman Sezar / ایمان سزار)",
    "- Locations: Shiraz, Fars, Iran (main branch); Kish Island, Hormozgan, Iran (Kish branch)",
    `- Shiraz phone / WhatsApp: ${CONTACT.phoneDisplay} (${CONTACT.phone}) — ${CONTACT.whatsapp}`,
    `- Kish phone / WhatsApp: ${CONTACT.kishPhoneDisplay} (${CONTACT.kishPhone}) — ${CONTACT.kishWhatsapp}`,
    `- Instagram: ${CONTACT.instagram} (Shiraz), ${CONTACT.kishInstagram} (Kish)`,
    `- Telegram: ${CONTACT.telegram}`,
    `- Google Maps (Shiraz): ${CONTACT.map}`,
    "- Language versions: Farsi (default, root URLs), English (/en/), Arabic (/ar/); every page declares reciprocal hreflang alternates in its HTML.",
    `- XML sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ];

  for (const language of LANGUAGES) {
    lines.push(`## ${sectionTitle[language]}`, "");
    for (const route of routes) {
      const { title, description } = localizedSeo(route.key, language);
      const url = `${SITE_URL}${localizedPath(route.path, language)}`;
      lines.push(`- [${oneLine(title)}](${url}): ${oneLine(description)}`);
    }
    lines.push("");
  }

  return new Response(`${lines.join("\n").trimEnd()}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
