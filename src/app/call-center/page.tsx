import type { Metadata } from "next";
import QueueBoardScene from "@/components/scenes/QueueBoardScene";
import { Activity, Award, Clock4, ListOrdered, PhoneForwarded, UsersRound } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "מוקד טלפוני בענן: נציגים, תור המתנה ובקרת שיחות AI";
const DESCRIPTION =
  "מערכת למוקד טלפוני, מוקד שירות ומוקד מכירות: חיוג לנציגים, תור המתנה, סטטוס חי, חייגן רציף, דוחות ודירוג שיחות אוטומטי לפי הקריטריונים שלכם.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/call-center" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/call-center") },
};

const features = [
  { icon: <UsersRound />, title: "חיוג לפי מי שפנוי", description: "כולם יחד, לפי סדר, או למי שפנוי ראשון." },
  { icon: <Clock4 />, title: "תור עם מוזיקה", description: "כשכולם תפוסים, ממתינים בתור ולא שומעים תפוס." },
  { icon: <Activity />, title: "סטטוס נציגים חי", description: "מי פנוי, מי בשיחה ומי לא מחובר." },
  { icon: <PhoneForwarded />, title: "חייגן רציף לנציג", description: "השיחה הבאה עולה עם הכרטיס שלה." },
  { icon: <ListOrdered />, title: "דוחות וייצוא לאקסל", description: "כמה נכנסו, כמה נענו, ומתי עמוס." },
  { icon: <Award />, title: "דירוג לפי הקריטריונים שלכם", description: "ה-AI בודק שיחות לפי מה שהמנהל קבע." },
];

const steps = [
  { title: "מוסיפים נציגים", description: "שם, שלוחה, ואיך כל אחד עונה." },
  { title: "בונים קבוצות", description: "שירות, מכירות, תמיכה. וסדר חיוג לכל אחת." },
  { title: "מגדירים תור", description: "מוזיקה, הודעות, ומה קורה אחרי ההמתנה." },
  { title: "עוקבים בזמן אמת", description: "סטטוס חי, דוחות ודירוג שיחות." },
];

const faq = [
  {
    question: "זה מתאים גם למשרד קטן, לא רק למוקד גדול?",
    answer:
      "כן. אותה מערכת עובדת עם שני עובדים ועם עשרות נציגים. מתחילים בקבוצה אחת ומוסיפים נציגים וצוותים כשהעסק גדל.",
  },
  {
    question: "מה קורה כשכל הנציגים תפוסים?",
    answer:
      "המתקשר נכנס לתור המתנה עם מוזיקה והודעות. מגדירים כמה זמן הוא ממתין ומה קורה אחר כך: מעבר לקבוצה אחרת, הודעה קולית או חזרה לתפריט.",
  },
  {
    question: "הנציגים צריכים טלפון מיוחד?",
    answer: "לא חייבים. אפשר לענות מטלפון IP שולחני, מהנייד או ישירות מהדפדפן במחשב.",
  },
  {
    question: "איך עובד דירוג השיחות?",
    answer:
      "המנהל קובע את הקריטריונים, למשל פתיחה, בירור צורך וסיכום. ה-AI בודק שיחות לפיהם ונותן לכל נציג ציון ונקודות לשיפור.",
  },
];

export default function CallCenterPage() {
  return (
    <ProductPage
      href="/call-center"
      name="מוקד טלפוני בענן"
      serviceType="Call Center / ניהול נציגים"
      badge="מוקד ונציגים"
      title={
        <>
          מוקד טלפוני בענן: <span className="text-gradient">אף שיחה לא נשארת בלי מענה</span>
        </>
      }
      description="נציגים, תור המתנה, סטטוס חי ודירוג שיחות. ממשרד קטן ועד מוקד."
      seoDescription={DESCRIPTION}
      points={["חיוג לפי מי שפנוי", "תור עם מוזיקה", "סטטוס נציגים חי", "דירוג לפי הקריטריונים שלכם"]}
      visual={<QueueBoardScene />}
      bareVisual
      featuresTitle="כל מה שמנהל מוקד צריך"
      features={features}
      stepsTitle="מקימים מוקד בארבעה צעדים"
      steps={steps}
      faqTitle="שאלות נפוצות על מוקד טלפוני"
      faq={faq}
      ctaTitle="רוצים לדעת מה קורה בטלפון של העסק?"
      ctaSubtitle="נקים איתכם נציגים, קבוצות ותור, ונראה לכם את הלוח על השיחות שלכם."
    />
  );
}
