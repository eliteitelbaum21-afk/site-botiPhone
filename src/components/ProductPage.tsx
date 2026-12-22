import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ServiceHero from "./ServiceHero";
import FaqSection, { type FaqItem } from "./FaqSection";
import CtaSection from "./CtaSection";
import JsonLd from "./JsonLd";
import VideoSection from "./VideoSection";
import UseCaseCard from "./UseCaseCard";
import Reveal from "./Reveal";
import ReadMoreRow from "./ReadMoreRow";
import FeatureGrid from "./blocks/FeatureGrid";
import StepsRail from "./blocks/StepsRail";
import SectionHead from "./blocks/SectionHead";
import { useCasesFor } from "@/lib/examples";
import { demosFor } from "@/lib/demos";
import DemoSection from "./DemoSection";
import { productArticles, relatedProducts } from "@/lib/products";
import { absoluteUrl, site } from "@/lib/site";

export interface ProductFeature {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface ProductStep {
  title: string;
  description: string;
}

interface ProductPageProps {
  href: string;
  name: string;
  serviceType: string;
  badge: string;
  title: ReactNode;
  description: string;
  /** JSON-LD description; defaults to `description` */
  seoDescription?: string;
  points?: string[];
  visual?: ReactNode;
  /** render the visual without the glass frame (scenes with their own SceneFrame) */
  bareVisual?: boolean;
  heroExtraAction?: ReactNode;
  /** sections right after the hero (e.g. the demo) */
  afterHero?: ReactNode;
  featuresTitle: ReactNode;
  features: ProductFeature[];
  stepsTitle?: ReactNode;
  steps?: ProductStep[];
  /** extra sections between steps and examples */
  children?: ReactNode;
  faqTitle: string;
  faq: FaqItem[];
  ctaTitle: string;
  ctaSubtitle: string;
  /** intermediate breadcrumb levels between home and this page (e.g. the hub page of a niche page) */
  parents?: { name: string; href: string }[];
  /** breadcrumb label of this page; defaults to `name` */
  crumb?: string;
}

/**
 * Product page rhythm: hero (dark) → features (ivory) → steps (dark) → extras →
 * one example → FAQ (deep) → related → CTA band.
 */
export default function ProductPage(props: ProductPageProps) {
  const example = useCasesFor(props.href)[0];
  /** niche pages render their own DemoSection after the intro */
  const hasDemo = !props.href.startsWith("/voice-bot") && demosFor(props.href).length > 0;
  const related = relatedProducts(props.href);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: props.name,
    serviceType: props.serviceType,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "IL",
    description: props.seoDescription ?? props.description,
    url: absoluteUrl(props.href),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "דף הבית", item: site.url },
      ...(props.parents ?? []).map((p) => ({ name: p.name, item: absoluteUrl(p.href) })),
      { name: props.crumb ?? props.name, item: absoluteUrl(props.href) },
    ].map((el, i) => ({ "@type": "ListItem", position: i + 1, ...el })),
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <ServiceHero
        badge={props.badge}
        title={props.title}
        description={props.description}
        points={props.points}
        visual={props.visual}
        bareVisual={props.bareVisual}
        extraAction={props.heroExtraAction}
        source={`hero${props.href}`}
        breadcrumb={
          props.parents && props.parents.length > 0 ? (
            <nav aria-label="פירורי לחם" className="mb-5 text-[13px] text-white/50">
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                <li>
                  <Link href="/" className="hover:text-brand-accent transition-colors">
                    בית
                  </Link>
                </li>
                {props.parents.map((p) => (
                  <li key={p.href} className="flex items-center gap-1.5">
                    <span aria-hidden>›</span>
                    <Link href={p.href} className="hover:text-brand-accent transition-colors">
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li className="flex items-center gap-1.5">
                  <span aria-hidden>›</span>
                  <span aria-current="page" className="text-white/75">
                    {props.crumb ?? props.name}
                  </span>
                </li>
              </ol>
            </nav>
          ) : undefined
        }
      />

      {props.afterHero}

      <section className="section-pad bg-brand-ivory text-brand-dark">
        <div className="container-site">
          <SectionHead title={props.featuresTitle} tone="ivory" />
          <FeatureGrid items={props.features} tone="ivory" />
        </div>
      </section>

      {props.steps && props.steps.length > 0 && (
        <section className="section-pad bg-brand-dark bg-[radial-gradient(60%_50%_at_50%_0%,rgba(59,99,167,0.22),transparent_70%)]">
          <div className="container-site">
            <SectionHead title={props.stepsTitle ?? "איך זה עובד"} />
            <StepsRail steps={props.steps} />
          </div>
        </section>
      )}

      {props.children}

      {hasDemo && (
        <DemoSection
          page={props.href}
          id="demo"
          className="bg-brand-dark"
          title="ככה זה נשמע אצל עסק כמו שלכם"
          more={["ivr-menu", "cloud-pbx-ring", "call-center-queue", "call-recording-summary", "after-hours-voicemail", "realestate-viewing"]}
        />
      )}

      {example && !hasDemo && (
        <section className="section-pad bg-brand-dark">
          <div className="container-site">
            <Reveal>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <p className="eyebrow mb-3">דוגמה מהשטח</p>
                  <h2 className="text-[1.5rem] sm:text-3xl font-extrabold tracking-tight">ככה זה נשמע אצל עסק כמו שלכם</h2>
                </div>
                <Link href="/examples" className="hidden sm:inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors font-medium shrink-0">
                  לפי סוג עסק <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <div className="max-w-3xl">
                <UseCaseCard useCase={example} showProducts={false} />
              </div>
            </Reveal>
            <Link href="/examples" className="sm:hidden mt-5 inline-flex items-center gap-2 text-brand-accent font-medium">
              לפי סוג עסק <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      <VideoSection page={props.href} />

      <FaqSection items={props.faq} title={props.faqTitle} />

      <section className="bg-brand-deep pb-14">
        <div className="container-site">
          <h2 className="text-sm font-semibold tracking-[0.14em] text-white/50 mb-4">באותה מערכת</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group card-lux !rounded-xl px-4 py-3.5 flex items-center justify-between gap-4 hover:border-brand-primary/35 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-bold text-white">{p.label}</div>
                  <div className="text-[13px] text-white/55 truncate">{p.short}</div>
                </div>
                <ArrowLeft className="w-5 h-5 text-brand-accent shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ReadMoreRow slugs={productArticles[props.href] ?? []} />

      <CtaSection title={props.ctaTitle} subtitle={props.ctaSubtitle} />
    </>
  );
}
