/**
 * One source for the product pages: navbar dropdown, footer and
 * "related products" on every product page.
 * Grouped by the positioning line: the customers, the phone, the bot.
 */
export type ProductGroup = "customers" | "phone" | "bot";

export interface ProductLink {
  href: string;
  label: string;
  short: string;
  group: ProductGroup;
}

export const productGroups: { id: ProductGroup; label: string }[] = [
  { id: "customers", label: "הלקוחות" },
  { id: "phone", label: "הטלפון" },
  { id: "bot", label: "הבוט" },
];

export const products: ProductLink[] = [
  { href: "/crm", label: "CRM ולידים", short: "כרטיס שממלא את עצמו מהשיחות", group: "customers" },
  { href: "/leads", label: "ניהול לידים", short: "כל ליד מקבל מענה תוך דקה", group: "customers" },
  { href: "/cloud-pbx", label: "מרכזיה בענן", short: "שלוחות, נציגים והמספר שלכם", group: "phone" },
  { href: "/virtual-number", label: "מספר וירטואלי", short: "מספר לעסק שעונה מכל מקום", group: "phone" },
  { href: "/ivr", label: "IVR ומענה קולי", short: "\"לשירות הקש 1\" וניתוב לפי שעות", group: "phone" },
  { href: "/phone-system", label: "מערכת טלפונית חכמה", short: "מבינה דיבור ומעדכנת את התוכנה שלכם", group: "phone" },
  { href: "/call-center", label: "מוקד ונציגים", short: "תור, סטטוס חי ודירוג שיחות", group: "phone" },
  { href: "/call-recording", label: "הקלטת שיחות ותמלול", short: "כל שיחה מוקלטת, מתומללת ומסוכמת", group: "phone" },
  { href: "/call-transcription", label: "תמלול שיחות", short: "כל שיחה הופכת לטקסט וסיכום", group: "phone" },
  { href: "/call-summaries", label: "סיכומי שיחות", short: "AI שמסכם כל שיחה ומכיר כל לקוח", group: "phone" },
  { href: "/office-phones", label: "טלפונים למשרד", short: "טלפון IP שמגיע מוגדר", group: "phone" },
  { href: "/pbx-migration", label: "מעבר ממרכזייה ישנה", short: "עוברים לענן עם אותו מספר", group: "phone" },
  { href: "/ai-agents", label: "סוכני AI לעסק", short: "כל הסוכנים במערכת אחת", group: "bot" },
  { href: "/voice-bot", label: "בוט טלפוני AI", short: "עונה בעברית, קובע ומעביר לנציג", group: "bot" },
  { href: "/ai-secretary", label: "מזכירה AI", short: "מענה טלפוני 24/7, הודעות ופגישות", group: "bot" },
  { href: "/whatsapp-bot", label: "בוט לוואטסאפ", short: "עונה בוואטסאפ, קובע ופותח ליד", group: "bot" },
  { href: "/ai-assistant", label: "עוזר אישי AI", short: "מתאם, מחייג ומזכיר, בוואטסאפ ובטלפון", group: "bot" },
  { href: "/appointments", label: "זימון תורים ויומן", short: "הבוט קובע, מזיז ומזכיר", group: "bot" },
  { href: "/campaigns", label: "קמפיינים וחייגן", short: "הבוט מתקשר לאלפים במקביל", group: "bot" },
  { href: "/business-automation", label: "אוטומציה לעסקים", short: "שיחות, לידים ומשימות שקורים לבד", group: "bot" },
];

/** Niche landing pages of the voice bot: navbar "לפי ענף" group and the footer column. */
export const industries: { href: string; label: string }[] = [
  { href: "/voice-bot/real-estate", label: 'בוט טלפוני למתווכי נדל"ן' },
  { href: "/voice-bot/law-firm", label: "בוט טלפוני לעורכי דין" },
  { href: "/voice-bot/clinic", label: "קביעת תורים למרפאות" },
];

/** The two blog articles of each product's topic: the "קראו עוד" row at the bottom of the product page. */
export const productArticles: Record<string, string[]> = {
  "/ivr": ["ivr-business-guide", "phone-bot-for-business"],
  "/cloud-pbx": ["cloud-pbx-guide", "virtual-vs-physical-pbx"],
  "/pbx-migration": ["bezeq-pbx-migration", "copper-switch-off"],
  "/campaigns": ["auto-dialer", "automated-call-campaigns"],
  "/call-recording": ["call-recording-business", "call-transcription"],
};

export const productsIn = (group: ProductGroup) => products.filter((p) => p.group === group);

/** One neighbour from the same group, then one from each other group: shows the "one system" story. */
export function relatedProducts(href: string, count = 3): ProductLink[] {
  const self = products.find((p) => p.href === href);
  const same = products.filter((p) => p.href !== href && p.group === self?.group);
  const others = productGroups
    .filter((g) => g.id !== self?.group)
    .map((g) => products.find((p) => p.group === g.id && p.href !== href))
    .filter((p): p is ProductLink => Boolean(p));
  const rest = products.filter((p) => p.href !== href && !same.slice(0, 1).includes(p) && !others.includes(p));
  return [...same.slice(0, 1), ...others, ...rest].slice(0, count);
}
