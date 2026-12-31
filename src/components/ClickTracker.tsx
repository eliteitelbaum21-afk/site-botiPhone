"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

/** Where on the page the link sits: an explicit data-track value, else the nearest landmark. */
function locationOf(el: Element): string {
  const tagged = el.closest("[data-track]");
  if (tagged) return tagged.getAttribute("data-track") || "unknown";
  if (el.closest("header, nav")) return "header";
  if (el.closest("footer")) return "footer";
  const section = el.closest("main > *, main section");
  if (section && section === document.querySelector("main")?.firstElementChild) return "hero";
  if (el.closest("[id*='faq' i]")) return "faq";
  return "content";
}

/**
 * One listener for the whole site: every tel: link sends GA4 "phone_click",
 * every WhatsApp link sends "whatsapp_click", with page_path, location and phone_number.
 */
export default function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      let name: string | null = null;
      let phone = "";
      if (href.startsWith("tel:")) {
        name = "phone_click";
        phone = href.slice(4).replace(/[^\d+]/g, "").replace(/^0/, "+972");
      } else {
        const wa = href.match(/^https?:\/\/(?:wa\.me|api\.whatsapp\.com\/send\?phone=)\/?(\d+)/);
        if (wa) {
          name = "whatsapp_click";
          phone = wa[1];
        }
      }
      if (!name) return;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag !== "function") return;
      gtag("event", name, {
        page_path: window.location.pathname,
        location: locationOf(link),
        phone_number: phone,
        transport_type: "beacon",
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
