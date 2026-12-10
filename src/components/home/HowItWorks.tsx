import Reveal from "@/components/Reveal";
import StepsRail from "@/components/blocks/StepsRail";

const steps = [
  { title: "שיחת היכרות", description: "מספרים לנו איך הטלפון עובד היום." },
  { title: "מקימים ומניידים", description: "מקימים, בודקים ומניידים את המספר." },
  { title: "באוויר, עם ליווי", description: "מדריכים את הצוות ונשארים זמינים." },
];

export default function HowItWorks() {
  return (
    <section className="section-pad bg-brand-dark bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,99,167,0.22),transparent_70%)]">
      <div className="container-site">
        <Reveal>
          <h2 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-center mb-10 sm:mb-14">
            מתחילים בשיחה. <span className="text-gradient">באוויר תוך ימים.</span>
          </h2>
        </Reveal>
        <div className="max-w-4xl mx-auto">
          <StepsRail steps={steps} />
        </div>
      </div>
    </section>
  );
}
