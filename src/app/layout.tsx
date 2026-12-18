import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCta from "@/components/FloatingCta";
import ContactModalProvider from "@/components/ContactModalProvider";
import JsonLd from "@/components/JsonLd";
import ChatWidget from "@/components/ChatWidget";
import { site, withBrand } from "@/lib/site";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#0a1a33" };

const defaultTitle = withBrand("מרכזייה לעסק, CRM ובוט טלפוני AI במערכת אחת");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "מרכזייה לעסק",
    "מרכזיה בענן",
    "מרכזייה וירטואלית",
    "מרכזייה טלפונית",
    "תפריט קולי",
    "מענה קולי לעסק",
    "הקלטת שיחות",
    "מוקד טלפוני",
    "ניהול נציגים",
    "בוט טלפוני",
    "בוט קולי",
    "מענה קולי חכם",
    "קמפיין שיחות אוטומטי",
    "ניתוח שיחות AI",
  ],
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
  },
  // no title/description here: each page's own title and description are inherited
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  alternateName: [site.nameLatin],
  url: site.url,
  logo: `${site.url}/brand/botiphone-app-icon-512.png`,
  email: site.email,
  telephone: site.phoneIntl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "תל אביב",
    addressCountry: "IL",
  },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="min-h-screen bg-brand-dark text-white font-sans pb-20 md:pb-0">
        <JsonLd data={organizationJsonLd} />
        <ContactModalProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingCta />
          <ChatWidget />
        </ContactModalProvider>
      </body>
    </html>
  );
}
