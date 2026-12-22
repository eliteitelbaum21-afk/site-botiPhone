export const site = {
  /** Brand in Hebrew contexts: page titles, body text, schema name. */
  name: "בוטיפון",
  /** Brand in Latin contexts (logo alt, English strings). Always this casing. */
  nameLatin: "botiPhone",
  legalName: "botiPhone Management",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://botiphone.com",
  tagline: "הטלפון, הלקוחות והבוט. מערכת אחת.",
  description:
    "בוטיפון היא המרכזייה וה-CRM של העסק במערכת אחת, עם עובד AI בתוכה שעונה לטלפון, מתעד כל שיחה ומחזיר לקוחות.",
  phone: "03-930-6454",
  phoneIntl: "+97239306454",
  whatsapp: "97239306454",
  email: "system@botiphone.com",
  address: "תל אביב, ישראל",
  appUrl: "https://pbx.botiphone.com/",
  /** A number visitors can call to talk to the bot (the business line is answered by the AI bot). Shown next to the demo player when set. */
  demoPhone: "03-930-6454" as string,
} as const;

/** Full <title> / og:title: "<page title> | בוטיפון". The root layout template adds the same suffix to plain string titles. */
export function withBrand(title: string): string {
  return `${title} | ${site.name}`;
}

export function absoluteUrl(path: string): string {
  return `${site.url}${path}`;
}
