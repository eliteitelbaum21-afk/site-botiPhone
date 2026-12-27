import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import type { ContentBlock } from "@/lib/blog";
import { absoluteUrl, site, withBrand } from "@/lib/site";

const TITLE = "מחיקת מידע";
const DESCRIPTION = "איך מבקשים מבוטיפון למחוק את המידע שלכם, כולל הודעות וואטסאפ, הקלטות ותמלולי שיחות.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/data-deletion" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/data-deletion") },
};

const blocks: ContentBlock[] = [
  {
    type: "p",
    text: "אפשר לבקש מבוטיפון למחוק מידע אישי שלכם: פרטים שהשארתם באתר, הודעות וואטסאפ, הקלטות ותמלולי שיחות, ופרטים ב-CRM. כך עושים את זה:",
  },
  { type: "h2", text: "איך מבקשים מחיקה" },
  {
    type: "ol",
    items: [
      `שלחו אימייל ל-[${site.email}](mailto:${site.email}) עם הנושא "בקשה למחיקת מידע".`,
      "כתבו את מספר הטלפון שממנו התקשרתם או כתבתם בוואטסאפ, ואם מדובר בעסק מסוים, את שם העסק.",
      "נאמת שהבקשה הגיעה מבעל המספר, למשל בהודעה או בשיחה למספר הזה.",
      "נמחק את המידע ונאשר לכם במייל שהמחיקה בוצעה.",
    ],
  },
  { type: "h2", text: "מה נמחק" },
  {
    type: "ul",
    items: [
      "הודעות וואטסאפ שנשמרו במערכת.",
      "הקלטות, תמלולים וסיכומים של שיחות.",
      "פרטי איש קשר וליד ב-CRM.",
      "פרטים שהשארתם בטופס או בצ'אט באתר.",
    ],
  },
  {
    type: "p",
    text: "מידע שהחוק מחייב אותנו לשמור, למשל לצורכי חיוב, יישמר רק למשך הזמן הנדרש.",
  },
  { type: "h2", text: "אם פניתם לעסק שמשתמש בבוטיפון" },
  {
    type: "p",
    text: "המידע שייך לעסק, ואפשר לבקש ממנו ישירות למחוק אותו. אפשר גם לפנות אלינו, ואנחנו נעביר את הבקשה לעסק ונעזור לבצע אותה.",
  },
  { type: "h2", text: "לקוחות בוטיפון" },
  {
    type: "p",
    text: `עסק שרוצה לסגור את החשבון ולמחוק את כל המידע שלו יכול לפנות ל-[${site.email}](mailto:${site.email}).`,
  },
  {
    type: "p",
    text: "מידע נוסף בדף [מדיניות פרטיות](/privacy).",
  },
];

export default function DataDeletionPage() {
  return <LegalPage title="מחיקת מידע" updated="27.12.2026" blocks={blocks} />;
}
