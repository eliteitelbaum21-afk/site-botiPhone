export const site = {
  name: "BotiPhone",
  legalName: "BotiPhone Management",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.botiphone.com",
  tagline: "הטלפון, הלקוחות והבוט. מערכת אחת.",
  description:
    "בוטיפון היא המרכזייה וה-CRM של העסק במערכת אחת, עם עובד AI בתוכה שעונה לטלפון, מתעד כל שיחה ומחזיר לקוחות.",
  phone: "03-9306454",
  phoneIntl: "+97239306454",
  whatsapp: "972527686857",
  email: "eli@botiphone.com",
  address: "תל אביב, ישראל",
  appUrl: "https://pbx.botiphone.com/",
  /** TODO: לאשר — a number visitors can call to talk to the bot. Shown next to the demo player when set. */
  demoPhone: "" as string,
} as const;

export function absoluteUrl(path: string): string {
  return `${site.url}${path}`;
}
