import type { ReactNode, Ref } from "react";

/**
 * The fixed-size premium frame every hero scene lives in.
 * Height never changes: h-[420px] on mobile, h-[480px] from sm.
 */
export default function SceneFrame({
  label,
  children,
  className = "",
  ref,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      dir="rtl"
      role="img"
      aria-label={label}
      className={`relative w-full h-[420px] sm:h-[480px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#0f2747] to-brand-deep shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] select-none isolate ${className}`}
    >
      {/* soft gold glow + inner hairline for a premium finish */}
      <span aria-hidden className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-[80%] rounded-full bg-brand-primary/10 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/[0.04]" />
      <div aria-hidden className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
