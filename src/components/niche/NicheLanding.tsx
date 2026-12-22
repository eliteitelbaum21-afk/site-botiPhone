import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, CheckCircle2, Mic, PhoneOutgoing, UserRound } from "lucide-react";
import ProductPage, { type ProductFeature, type ProductStep } from "@/components/ProductPage";
import DemoSection from "@/components/DemoSection";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/blocks/SectionHead";
import StepsRail from "@/components/blocks/StepsRail";
import type { FaqItem } from "@/components/FaqSection";

/**
 * Commercial niche landing page under /voice-bot/... (real estate, law firm, clinic).
 * One config per niche; the rhythm reuses ProductPage (hero, features, steps, FAQ, related, CTA)
 * and adds niche blocks: intro, pain, screening questions, CRM card, recorded voice, outbound.
 */

export interface CallLine {
  who: "bot" | "caller";
  text: string;
}

export interface NicheConfig {
  href: string;
  /** breadcrumb + Service name, e.g. 'בוט טלפוני למתווכי נדל"ן' */
  name: string;
  crumb: string;
  serviceType: string;
  badge: string;
  h1: ReactNode;
  heroLine: string;
  seoDescription: string;
  points: string[];
  /** hero visual: a short call and what happened in the system */
  call: { business: string; lines: CallLine[]; result: string[] };
  /** first paragraph, links to /voice-bot */
  intro: ReactNode;
  /** second short paragraph under the intro */
  introMore: string;
  painTitle: string;
  pains: { icon: ReactNode; title: string; text: string }[];
  featuresTitle: ReactNode;
  features: ProductFeature[];
  stepsTitle: ReactNode;
  steps: ProductStep[];
  questionsTitle: ReactNode;
  questionsLead: string;
  questions: { q: string; why: string }[];
  crmTitle: ReactNode;
  crmText: ReactNode;
  crmCard: { title: string; subtitle: string; fields: { label: string; value: string }[]; summary: string; next: string };
  extrasTitle: ReactNode;
  recorded: { title: string; text: string };
  outbound: { title: string; text: string };
  /** optional extra card (e.g. discretion for lawyers) */
  extra?: { icon: ReactNode; title: string; text: ReactNode };
  faqTitle: string;
  faq: FaqItem[];
  /** three steps to go live */
  start: ProductStep[];
  contactTitle: string;
  contactText: string;
  ctaTitle: string;
  ctaSubtitle: string;
  /** demo section heading + more demos (ids) after this niche's own call */
  demoTitle?: string;
  demoMore?: string[];
}

function CallCard({ call }: { call: NicheConfig["call"] }) {
  return (
    <div
      className="card-lux overflow-hidden p-4 sm:p-5"
      role="img"
      aria-label={`שיחה לדוגמה עם הבוט: ${call.business}`}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3 py-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-primary/50 bg-gradient-to-b from-brand-card to-brand-deep shadow-[0_0_30px_-8px_rgba(201,154,62,0.6)]">
          <Bot className="h-5 w-5 text-brand-accent" strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold text-white">סוכן AI · בשיחה</div>
          <div className="truncate text-[11px] text-white/50">{call.business}</div>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> חי
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {call.lines.map((l, i) => (
          <li key={i} className={`flex ${l.who === "bot" ? "justify-start" : "justify-end"}`}>
            <span
              className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] sm:text-sm leading-snug ${
                l.who === "bot"
                  ? "rounded-ss-md bg-brand-primary/15 text-white ring-1 ring-inset ring-brand-primary/30"
                  : "rounded-se-md bg-white/[0.07] text-white/85"
              }`}
            >
              {l.text}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
        {call.result.map((r) => (
          <div key={r} className="flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold text-brand-accent">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {r}
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadCard({ card }: { card: NicheConfig["crmCard"] }) {
  return (
    <div className="card-ivory p-5 sm:p-6 text-brand-dark" role="img" aria-label={`כרטיס לקוח לדוגמה: ${card.title}`}>
      <div className="flex items-center gap-3 pb-4 border-b border-brand-dark/10">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-dark text-brand-accent">
          <UserRound className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-bold truncate">{card.title}</div>
          <div className="text-[12px] text-brand-dark/55 truncate">{card.subtitle}</div>
        </div>
        <span className="shrink-0 rounded-full bg-[#a77b25]/12 px-2.5 py-1 text-[11px] font-bold text-[#8a6418]">ליד חדש</span>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 py-4">
        {card.fields.map((f) => (
          <div key={f.label} className="min-w-0">
            <dt className="text-[11px] font-semibold text-brand-dark/45">{f.label}</dt>
            <dd className="text-[14px] font-bold leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="rounded-xl bg-brand-ivory p-3.5">
        <div className="text-[11px] font-bold text-[#8a6418] mb-1">סיכום השיחה (AI)</div>
        <p className="text-[13px] leading-relaxed text-brand-dark/80">{card.summary}</p>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[13px] font-semibold text-brand-dark/75">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#a77b25]" /> {card.next}
      </div>
    </div>
  );
}

export default function NicheLanding({ c }: { c: NicheConfig }) {
  return (
    <ProductPage
      href={c.href}
      name={c.name}
      crumb={c.crumb}
      parents={[{ name: "סוכן AI טלפוני", href: "/voice-bot" }]}
      serviceType={c.serviceType}
      badge={c.badge}
      title={c.h1}
      description={c.heroLine}
      seoDescription={c.seoDescription}
      points={c.points}
      visual={<CallCard call={c.call} />}
      bareVisual
      afterHero={
        <>
          <section className="bg-brand-deep py-12 sm:py-16 border-y border-white/5">
            <div className="container-site max-w-3xl">
              <Reveal>
                <p className="text-base sm:text-xl text-white/80 leading-relaxed [&_a]:font-bold [&_a]:text-brand-accent [&_a]:underline [&_a]:decoration-brand-primary/40 [&_a]:underline-offset-4 hover:[&_a]:text-white">
                  {c.intro}
                </p>
                <p className="mt-4 text-[15px] sm:text-lg text-white/60 leading-relaxed">{c.introMore}</p>
              </Reveal>
            </div>
          </section>

          <DemoSection page={c.href} id="demo" title={c.demoTitle} more={c.demoMore ?? ["after-hours-service", "recorded-voice"]} />

          <section className="section-pad bg-brand-dark">
            <div className="container-site">
              <SectionHead eyebrow="מכירים את זה?" title={c.painTitle} />
              <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
                {c.pains.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.05} className="h-full">
                    <div className="card-lux h-full p-5 sm:p-6 flex gap-4 md:block">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/25 to-brand-primary/5 ring-1 ring-inset ring-brand-primary/30 text-brand-accent md:mb-4 [&_svg]:h-5 [&_svg]:w-5">
                        {p.icon}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug">{p.title}</h3>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-white/60 leading-relaxed">{p.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </>
      }
      featuresTitle={c.featuresTitle}
      features={c.features}
      stepsTitle={c.stepsTitle}
      steps={c.steps}
      faqTitle={c.faqTitle}
      faq={c.faq}
      ctaTitle={c.ctaTitle}
      ctaSubtitle={c.ctaSubtitle}
    >
      {/* screening questions */}
      <section className="section-pad bg-brand-deep">
        <div className="container-site">
          <SectionHead eyebrow="שאלות הסינון" title={c.questionsTitle} lead={c.questionsLead} />
          <ol className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.questions.map((q, i) => (
              <Reveal key={q.q} delay={i * 0.04} className="h-full">
                <li className="card-lux h-full p-5 flex gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary text-brand-navy text-sm font-black">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-white leading-snug">&quot;{q.q}&quot;</p>
                    <p className="mt-1 text-sm text-white/55 leading-relaxed">{q.why}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* what lands in the CRM */}
      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-14 items-center">
          <div className="min-w-0">
            <SectionHead eyebrow="מה נכנס ל-CRM" title={c.crmTitle} tone="ivory" />
            <Reveal>
              <div className="-mt-4 sm:-mt-8 space-y-3 text-base sm:text-lg text-brand-dark/70 leading-relaxed [&_a]:font-bold [&_a]:text-[#8a6418] [&_a]:underline [&_a]:underline-offset-4">
                {c.crmText}
              </div>
            </Reveal>
          </div>
          <Reveal y={24} className="min-w-0">
            <LeadCard card={c.crmCard} />
          </Reveal>
        </div>
      </section>

      {/* recorded voice + outbound (+ niche extra) */}
      <section className="section-pad bg-brand-dark">
        <div className="container-site">
          <SectionHead title={c.extrasTitle} />
          <div className={`grid gap-3 sm:gap-4 ${c.extra ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {[
              { icon: <Mic />, title: c.recorded.title, text: c.recorded.text as ReactNode, href: undefined as string | undefined },
              { icon: <PhoneOutgoing />, title: c.outbound.title, text: c.outbound.text as ReactNode, href: "/campaigns" },
              ...(c.extra ? [{ ...c.extra, href: undefined }] : []),
            ].map((x, i) => (
              <Reveal key={x.title} delay={i * 0.05} className="h-full">
                <div className="card-lux h-full p-5 sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-accent mb-4 [&_svg]:h-5 [&_svg]:w-5">
                    {x.icon}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{x.title}</h3>
                  <p className="mt-2 text-[15px] text-white/65 leading-relaxed">{x.text}</p>
                  {x.href && (
                    <Link href={x.href} className="mt-4 inline-flex items-center gap-2 font-bold text-brand-accent hover:text-white transition-colors">
                      לקמפיינים ולחדרי תיאום <ArrowLeft className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 sm:mt-24">
            <SectionHead eyebrow="איך מתחילים" title="מתסריט אחד לבוט שעונה" />
            <StepsRail steps={c.start} />
          </div>

          <Reveal>
            <div className="mt-12 sm:mt-16 card-lux ring-1 ring-brand-primary/40 p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">{c.contactTitle}</h2>
                <p className="mt-2 text-base text-white/70 leading-relaxed">{c.contactText}</p>
              </div>
              <Link href="/contact" className="btn-gold shrink-0 w-full sm:w-auto">
                לתיאום שיחת היכרות <ArrowLeft className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </ProductPage>
  );
}
