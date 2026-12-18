"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChevronDown, LogIn, Menu, Phone, X } from "lucide-react";
import { useContactModal } from "./ContactModalProvider";
import { site } from "@/lib/site";
import { industries, productGroups, productsIn, products } from "@/lib/products";

const navLinks = [
  { href: "/crm", label: "CRM" },
  { href: "/campaigns", label: "קמפיינים" },
  { href: "/blog", label: "מרכז ידע" },
  { href: "/about", label: "מי אנחנו" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { openModal } = useContactModal();
  const pathname = usePathname();
  const productActive =
    products.some((p) => p.href === pathname && !navLinks.some((l) => l.href === p.href)) || industries.some((n) => n.href === pathname);

  useEffect(() => {
    setIsOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const linkClass = (active: boolean) =>
    `transition-colors font-medium ${active ? "text-white" : "text-gray-300 hover:text-white"}`;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-brand-dark/80 backdrop-blur-xl border-b border-white/10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="בוטיפון, דף הבית">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/botiphone-logo-white.svg" alt="botiPhone" width={211} height={37} className="h-9 w-auto" />
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 ${linkClass(productActive || menuOpen)}`}
              >
                המערכת
                <ChevronDown className={`w-4 h-4 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
              </button>

              {menuOpen && (
                <div className="absolute top-full right-1/2 translate-x-1/2 mt-5 w-[760px] rounded-2xl border border-white/10 bg-brand-deep/95 backdrop-blur-xl shadow-2xl shadow-black/50 p-5">
                  <div className="grid grid-cols-[1fr_1.35fr_1fr] gap-4">
                    {productGroups.map((g) => (
                      <div key={g.id}>
                        <div className="text-xs font-semibold tracking-[0.14em] text-brand-accent px-3 mb-2">{g.label}</div>
                        {productsIn(g.id).map((p) => (
                          <Link key={p.href} href={p.href} className="block rounded-xl px-3 py-2 hover:bg-white/5 transition-colors">
                            <div className={`font-semibold ${pathname === p.href ? "text-brand-accent" : "text-white"}`}>{p.label}</div>
                            <div className="text-xs text-white/55">{p.short}</div>
                          </Link>
                        ))}
                        {g.id === "bot" && (
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <div className="text-xs font-semibold tracking-[0.14em] text-brand-accent px-3 mb-1">לפי ענף</div>
                            {industries.map((n) => (
                              <Link
                                key={n.href}
                                href={n.href}
                                className={`block rounded-xl px-3 py-1.5 text-sm font-semibold hover:bg-white/5 transition-colors ${pathname === n.href ? "text-brand-accent" : "text-white/85"}`}
                              >
                                {n.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between px-3 text-sm">
                    <span className="font-bold text-white">הטלפון, הלקוחות והבוט. מערכת אחת.</span>
                    <Link href="/examples" className="inline-flex items-center gap-1 text-brand-accent hover:text-white transition-colors">
                      לפי סוג עסק <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(pathname === link.href)}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a href={site.appUrl} className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors font-medium">
              <LogIn className="w-4 h-4" />
              כניסה למערכת
            </a>
            <button
              onClick={() => openModal({ intent: "demo", source: "navbar", title: "קבעו הדגמה", subtitle: "15 דקות. השאירו פרטים ונתאם מועד." })}
              className="btn-gold !h-11 !text-base !px-6"
            >
              קבעו הדגמה
            </button>
          </div>

          {/* Mobile: phone + hamburger */}
          <div className="flex lg:hidden items-center gap-1">
            <a href={`tel:${site.phoneIntl}`} className="p-2 text-brand-accent" aria-label={`התקשרו ${site.phone}`}>
              <Phone className="w-6 h-6" />
            </a>
            <button className="text-white p-2" onClick={() => setIsOpen(true)} aria-label="פתיחת תפריט">
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] bg-brand-deep flex flex-col" role="dialog" aria-modal="true" aria-label="תפריט">
          <div className="h-20 shrink-0 border-b border-white/10 flex items-center justify-between px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/botiphone-logo-white.svg" alt="botiPhone" width={183} height={32} className="h-8 w-auto" />
            <button
              onClick={() => setIsOpen(false)}
              aria-label="סגירת תפריט"
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white"
            >
              <X size={26} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-4">
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { href: "/crm", label: "CRM" },
                { href: "/campaigns", label: "קמפיינים" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`h-14 rounded-2xl card-lux flex items-center justify-center text-lg font-bold ${pathname === l.href ? "text-brand-accent" : "text-white"}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            {productGroups.map((g) => (
              <div key={g.id}>
                <div className="text-xs font-semibold tracking-[0.14em] text-brand-accent mb-1 mt-4 px-3">{g.label}</div>
                {productsIn(g.id).map((p) => (
                  <MobileLink key={p.href} href={p.href} active={pathname === p.href} label={p.label} />
                ))}
              </div>
            ))}
            <div className="text-xs font-semibold tracking-[0.14em] text-brand-accent mb-1 mt-4 px-3">לפי ענף</div>
            {industries.map((n) => (
              <MobileLink key={n.href} href={n.href} active={pathname === n.href} label={n.label} />
            ))}
            <div className="h-px bg-white/10 my-4" />
            <MobileLink href="/examples" active={pathname === "/examples"} label="לפי סוג עסק" />
            <MobileLink href="/blog" active={pathname.startsWith("/blog")} label="מרכז ידע" />
            <MobileLink href="/about" active={pathname === "/about"} label="מי אנחנו" />
            <a href={site.appUrl} className="flex items-center gap-3 py-3.5 px-3 text-lg font-semibold text-gray-300">
              <LogIn size={20} />
              כניסה למערכת
            </a>
          </nav>

          <div className="px-5 pt-3 pb-8 shrink-0 grid grid-cols-2 gap-3">
            <a
              href={`tel:${site.phoneIntl}`}
              className="py-4 rounded-2xl border border-white/15 text-white font-bold text-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-brand-accent" /> חייגו
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                openModal({ intent: "demo", source: "navbar-mobile", title: "קבעו הדגמה", subtitle: "15 דקות. השאירו פרטים ונתאם מועד." });
              }}
              className="py-4 rounded-2xl bg-gradient-to-b from-[#dcb664] to-brand-primary text-brand-navy font-bold text-lg"
            >
              קבעו הדגמה
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function MobileLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`block py-2.5 px-3 rounded-xl text-[17px] font-semibold ${active ? "bg-brand-primary/15 text-white" : "text-gray-200"}`}
    >
      {label}
    </Link>
  );
}
