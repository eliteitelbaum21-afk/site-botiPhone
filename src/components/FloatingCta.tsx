"use client";

import { Bot, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export const CHAT_TOGGLE_EVENT = "botiphone:chat-toggle";

const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("היי, אשמח לשמוע על המרכזייה והמערכת של בוטיפון")}`;

/**
 * Desktop: call + WhatsApp in the bottom-left corner (the chat launcher sits bottom-right).
 * Mobile: one bottom dock with call, WhatsApp and the bot, so the corners stay clear.
 */
export default function FloatingCta() {
  return (
    <>
      <div className="hidden md:flex fixed bottom-5 left-5 z-40 flex-col gap-3">
        <a
          data-track="floating" href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="שיחה בוואטסאפ"
          className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/30 hover:brightness-110 transition"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
        <a
          data-track="floating"
                  href={`tel:${site.phoneIntl}`}
          aria-label="חיוג אלינו"
          className="w-14 h-14 rounded-full bg-gradient-to-b from-[#dcb664] to-brand-primary flex items-center justify-center shadow-lg shadow-black/30 hover:brightness-110 transition"
        >
          <Phone className="w-6 h-6 text-brand-navy" />
        </a>
      </div>

      <nav
        aria-label="פעולות מהירות"
        className="md:hidden fixed inset-x-3 bottom-3 z-40 flex h-14 items-center gap-2 rounded-2xl bg-brand-deep/90 backdrop-blur border border-white/10 px-2 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)]"
      >
        <a
          data-track="floating"
                  href={`tel:${site.phoneIntl}`}
          className="flex-1 h-10 rounded-xl bg-gradient-to-b from-[#dcb664] to-brand-primary text-brand-navy font-bold text-[15px] flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" /> חייגו
        </a>
        <a
          data-track="floating" href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-white font-bold text-[15px] flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" /> וואטסאפ
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(CHAT_TOGGLE_EVENT))}
          className="flex-1 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-white font-bold text-[15px] flex items-center justify-center gap-1.5"
        >
          <Bot className="w-4 h-4 text-brand-accent" /> צ׳אט
        </button>
      </nav>
    </>
  );
}
