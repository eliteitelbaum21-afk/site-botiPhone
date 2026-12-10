"use client";

import type { ReactNode } from "react";
import { useContactModal } from "./ContactModalProvider";
import type { ContactContext } from "@/lib/contact-context";

interface CtaButtonProps {
  children: ReactNode;
  /** primary = gold; secondary = outline on dark; ink = dark button for ivory sections. "white" is kept as an alias of primary. */
  variant?: "primary" | "secondary" | "ink" | "white";
  className?: string;
  intent?: ContactContext["intent"];
  plan?: string;
  planName?: string;
  planPrice?: number;
  source?: string;
}

const variantClasses: Record<NonNullable<CtaButtonProps["variant"]>, string> = {
  primary: "btn-gold",
  white: "btn-gold",
  secondary: "btn-ghost",
  ink: "btn-ink",
};

export default function CtaButton({
  children,
  variant = "primary",
  className = "",
  intent = "demo",
  plan,
  planName,
  planPrice,
  source = "cta-button",
}: CtaButtonProps) {
  const { openModal } = useContactModal();

  return (
    <button
      type="button"
      onClick={() =>
        openModal({
          intent,
          plan,
          planName,
          planPrice,
          source,
          ...(intent === "demo" ? { title: "קבעו הדגמה", subtitle: "15 דקות. השאירו פרטים ונתאם מועד." } : {}),
        })
      }
      className={`${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
