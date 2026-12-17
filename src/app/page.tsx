import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import { CampaignsTeaser, MigrationBanner, PbxBasics } from "@/components/home/HomeSections";
import TrustBar from "@/components/home/TrustBar";
import ClientLogos from "@/components/home/ClientLogos";
import SystemOverview from "@/components/home/SystemOverview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import DemoSection from "@/components/DemoSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import { site } from "@/lib/site";

const homeTitle = `מרכזייה לעסק, CRM ועובד AI — מערכת אחת | ${site.name}`;
const homeDescription =
  "מרכזייה לעסק בענן עם CRM ועובד AI במערכת אחת: כרטיס לקוח קופץ בשיחה, כל שיחה מוקלטת ומתומללת לבד, ובוט שעונה בעברית. בלי חומרה, עם המספר הקיים.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: site.url },
  twitter: { title: homeTitle, description: homeDescription },
};

const homeFaq = [
  {
    question: "מה זה מרכזייה לעסק בענן?",
    answer:
      "מרכזייה בענן (מרכזייה וירטואלית) עושה את כל מה שמרכזייה רגילה עושה: מספר לעסק, פתיח ותפריט קולי, שלוחות לעובדים, תור המתנה והקלטות. ההבדל הוא שהיא לא יושבת בארון במשרד אלא בשרתים מאובטחים, ומנהלים אותה מהדפדפן.",
  },
  {
    question: "אפשר לשמור על המספר שיש לנו היום?",
    answer:
      "כן. מניידים את המספר הקיים, גם ממרכזייה של בזק או מכל ספק אחר. עד שהניוד מסתיים המרכזייה הקיימת ממשיכה לעבוד, כך שאין השבתה.",
  },
  {
    question: "יש במערכת גם CRM?",
    answer:
      "כן, והוא חלק מהמרכזייה. כרטיס הלקוח קופץ בשיחה נכנסת, וכל שיחה נרשמת בו לבד עם הקלטה, תמלול וסיכום. לידים, משימות, יומן ודוחות נמצאים באותו מקום.",
  },
  {
    question: "אנחנו צריכים רק מרכזייה רגילה. חייבים AI?",
    answer:
      "ממש לא. אפשר לעבוד עם מרכזייה פשוטה: תפריט, שלוחות, נציגים, הקלטות ודוחות. היכולות החכמות, כמו בוט קולי וקמפיינים, נשארות כבויות עד שתחליטו להפעיל אותן.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ClientLogos />
      <SystemOverview />
      <CampaignsTeaser />
      <DemoSection page="/" id="demo" more={["clinic-appointment", "law-intake", "recorded-voice", "crm-assistant"]} />
      <PbxBasics />
      <MigrationBanner />
      <TestimonialsSection />
      <HowItWorks />
      <FaqSection items={homeFaq} title="שאלות נפוצות" />
      <CtaSection
        title="רוצים לראות את השיחה שלכם הופכת לכרטיס?"
        subtitle="15 דקות. מתקשרים, הכרטיס קופץ, מנתקים, והכול כתוב."
      />
    </>
  );
}
