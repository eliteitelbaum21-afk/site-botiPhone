import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cable, Headphones, Monitor, Plug, Settings, Users } from "lucide-react";
import ProductPage from "@/components/ProductPage";
import SeoGuide from "@/components/SeoGuide";
import RingAllScene from "@/components/scenes/RingAllScene";
import type { ContentBlock } from "@/lib/blog";
import { absoluteUrl, withBrand } from "@/lib/site";

const TITLE = "טלפונים למשרד: טלפון IP שמתחבר למרכזיה בענן, כולל Grandstream";
const DESCRIPTION =
  "טלפונים למשרד שמתחברים למרכזיה בענן: טלפון IP שולחני (כולל Grandstream) שמגיע מוגדר, מתחבר לאינטרנט ועובד. שלוחה, תור והקלטה בכל טלפון, ואפשר לענות גם מהנייד ומהמחשב.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/office-phones" },
  openGraph: { title: withBrand(TITLE), description: DESCRIPTION, url: absoluteUrl("/office-phones") },
};

const features = [
  { icon: <Plug />, title: "מחברים ועובד", description: "הטלפון מגיע מוגדר למרכזייה שלכם." },
  { icon: <Cable />, title: "כבל רשת אחד", description: "בלי קווי טלפון ובלי ארון תקשורת." },
  { icon: <Users />, title: "שלוחה לכל עובד", description: "העברה, המתנה ותור, מהשולחן." },
  { icon: <Headphones />, title: "גם אוזניות", description: "למי שמדבר הרבה, כמו נציגים במוקד." },
  { icon: <Monitor />, title: "לא חייבים טלפון", description: "אפשר לענות גם מהנייד ומהמחשב." },
  { icon: <Settings />, title: "מנוהל מהדפדפן", description: "שינוי שלוחה בלי טכנאי." },
];

const steps = [
  { title: "בוחרים כמה טלפונים", description: "ואיזה סוג מתאים לכל עמדה." },
  { title: "אנחנו מגדירים", description: "כל טלפון מקבל את השלוחה שלו." },
  { title: "מחברים לרשת", description: "כבל לאינטרנט, והטלפון עולה." },
  { title: "עונים", description: "כל טלפון הוא שלוחה במרכזייה." },
];

const guide: ContentBlock[] = [
  { type: "h3", text: "מה זה טלפון IP" },
  {
    type: "p",
    text: "טלפון IP הוא טלפון שולחני רגיל למראה, שמתחבר לרשת האינטרנט של המשרד במקום לקו טלפון. הוא מדבר ישירות עם [מרכזיה בענן](/cloud-pbx), ולכן כל טלפון הוא שלוחה עם כל היכולות של המרכזייה: העברת שיחה, המתנה, תור, הקלטה וכרטיס לקוח. אין צורך בקווי טלפון, במרכזייה פיזית או בטכנאי שמושך כבלים.",
  },
  { type: "h3", text: "צריך בכלל טלפון על השולחן?" },
  {
    type: "p",
    text: "לא תמיד. במרכזייה של בוטיפון אפשר לענות מאפליקציה בנייד או מהדפדפן במחשב. טלפון שולחני מתאים למי שמדבר הרבה במשך היום, לעמדת קבלה, לנציגים במוקד, או לעובדים שמעדיפים שפופרת ולא נייד. אפשר לשלב: חלק מהעובדים על טלפון שולחני וחלק בנייד, כולם על אותה מרכזייה ואותו מספר.",
  },
  { type: "h3", text: "איזה טלפון למשרד לבחור" },
  {
    type: "ul",
    items: [
      "**טלפון IP בסיסי.** לרוב העמדות: מסך קטן, כמה שלוחות, רמקול. מספיק לעובד משרד.",
      "**טלפון עם מסך גדול ומקשי שלוחות.** לעמדת קבלה או מזכירות שמעבירה הרבה שיחות ורואה מי פנוי.",
      "**טלפון אלחוטי (DECT).** למי שזז במשרד, במחסן או בחנות.",
      "**אוזניות.** לנציגים שמדברים רוב היום.",
    ],
  },
  {
    type: "p",
    text: "אנחנו מספקים טלפוני IP, כולל של Grandstream, ומגדירים אותם מראש למרכזייה שלכם. אם כבר יש לכם טלפוני IP, ברוב המקרים אפשר לחבר גם אותם.",
  },
  { type: "h3", text: "טלפון IP מול טלפון רגיל" },
  {
    type: "table",
    head: ["", "טלפון על קו רגיל", "טלפון IP במרכזיה בענן"],
    rows: [
      ["חיבור", "קו טלפון לכל עמדה", "כבל רשת או Wi-Fi"],
      ["מעבר שולחן או משרד", "טכנאי", "מעבירים את הטלפון ומחברים"],
      ["עבודה מהבית", "לא", "לוקחים את הטלפון הביתה, או עונים מהנייד"],
      ["העברה, תור והקלטה", "תלוי במרכזייה הישנה", "בכל טלפון"],
      ["שינוי שלוחה", "טכנאי", "מהדפדפן"],
    ],
  },
  { type: "h3", text: "עוברים ממרכזייה ישנה?" },
  {
    type: "p",
    text: "טלפונים אנלוגיים ישנים לא מתחברים ישירות למרכזיה בענן. כשעוברים, מחליפים אותם בטלפוני IP, או עוברים לנייד ולמחשב. המספר של העסק נשאר. איך עושים את זה בלי לאבד שיחות, בדף [מעבר ממרכזייה ישנה](/pbx-migration).",
  },
];

const faq = [
  {
    question: "מה זה טלפון IP?",
    answer:
      "טלפון שולחני שמתחבר לאינטרנט במקום לקו טלפון. הוא עובד מול מרכזיה בענן, וכל טלפון הוא שלוחה עם העברה, תור והקלטה.",
  },
  {
    question: "אתם מוכרים טלפונים?",
    answer:
      "כן. אנחנו מספקים טלפוני IP, כולל Grandstream, ומגדירים אותם מראש כך שהם עובדים מיד כשמחברים אותם.",
  },
  {
    question: "אפשר להשתמש בטלפונים שכבר יש לנו?",
    answer:
      "טלפוני IP קיימים אפשר לחבר ברוב המקרים. טלפונים אנלוגיים ישנים לא מתחברים ישירות, ואז מחליפים אותם או עונים מהנייד ומהמחשב.",
  },
  {
    question: "צריך טכנאי להתקנה?",
    answer:
      "לא. הטלפון מגיע מוגדר, מחברים אותו לרשת והוא עולה. שינויים אחר כך עושים מהדפדפן.",
  },
  {
    question: "הטלפון עובד גם מהבית?",
    answer:
      "כן. טלפון IP עובד מכל מקום שיש בו אינטרנט, עם אותה שלוחה ואותו מספר של העסק.",
  },
  {
    question: "חייבים טלפון שולחני לכל עובד?",
    answer:
      "לא. אפשר לענות מאפליקציה בנייד או מהמחשב, ולשים טלפון שולחני רק בעמדות שצריכות אותו.",
  },
];

export default function OfficePhonesPage() {
  return (
    <ProductPage
      href="/office-phones"
      name="טלפונים למשרד"
      serviceType="IP phones / טלפוני IP למשרד"
      badge="טלפונים למשרד"
      title={
        <>
          טלפונים למשרד. <span className="text-gradient">מחברים, וזה עובד.</span>
        </>
      }
      description="טלפוני IP שולחניים שמגיעים מוגדרים למרכזיה בענן שלכם. כל טלפון הוא שלוחה."
      seoDescription={DESCRIPTION}
      points={["מגיעים מוגדרים", "כבל רשת אחד", "שלוחה, תור והקלטה", "גם נייד ומחשב"]}
      visual={<RingAllScene />}
      bareVisual
      featuresTitle="מה מקבלים עם טלפון IP"
      features={features}
      stepsTitle="טלפון על השולחן בארבעה צעדים"
      steps={steps}
      faqTitle="שאלות נפוצות על טלפונים למשרד"
      faq={faq}
      ctaTitle="רוצים טלפונים שמחברים וזה עובד?"
      ctaSubtitle="נבין כמה עמדות יש לכם, ונתאים טלפון לכל אחת."
    >
      <SeoGuide
        eyebrow="המדריך המלא"
        title={
          <>
            טלפון IP למשרד: <span className="text-gradient">מה זה ואיך בוחרים</span>
          </>
        }
        intro="מה צריך לדעת לפני שקונים טלפונים למשרד שעובד עם מרכזיה בענן."
        answer={{
          label: "מה זה טלפון IP?",
          text: "**טלפון IP** הוא טלפון שולחני שמתחבר לרשת האינטרנט במקום לקו טלפון, ועובד מול מרכזיה בענן. כל טלפון הוא שלוחה עם העברה, תור, הקלטה וכרטיס לקוח. בבוטיפון הטלפונים מגיעים מוגדרים מראש: מחברים לרשת, והם עובדים.",
        }}
        blocks={guide}
      />

      <section className="bg-brand-dark py-8">
        <div className="container-site">
          <Link href="/cloud-pbx" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[15px] sm:text-base">
            <span className="text-white/80">הטלפונים עובדים מול מרכזייה מלאה בענן.</span>
            <span className="inline-flex items-center gap-1 font-bold text-brand-accent hover:text-white transition-colors">
              למרכזיה בענן <ArrowLeft className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </ProductPage>
  );
}
