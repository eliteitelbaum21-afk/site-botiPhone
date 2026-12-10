import { Bot, ContactRound, Laptop, ListTree, Phone, PhoneIncoming, Smartphone } from "lucide-react";

export function VoiceBotVisual() {
  return (
    <div className="relative z-10 text-center w-full max-w-sm">
      <div className="w-24 h-24 mx-auto bg-brand-primary/20 rounded-full flex items-center justify-center mb-8 relative">
        <div className="absolute inset-0 rounded-full border-2 border-brand-primary hero-ring" />
        <Bot className="w-12 h-12 text-brand-primary" />
      </div>
      <div className="space-y-4">
        <div className="bg-white/10 p-4 rounded-2xl rounded-tr-none border border-white/20 text-right me-8">
          <p className="text-sm text-white/80">לקוח: &quot;היי, אני רוצה לקבוע פגישת ייעוץ למחר בבוקר&quot;</p>
        </div>
        <div className="bg-brand-primary/20 p-4 rounded-2xl rounded-tl-none border border-brand-primary/30 text-right ms-8">
          <p className="text-sm font-medium text-white">בוט: &quot;בשמחה! יש לי פנוי מחר ב-10:00 או ב-11:30. מה נוח לך יותר?&quot;</p>
        </div>
      </div>
      <p className="mt-4 text-[11px] text-white/50">הדגמה</p>
    </div>
  );
}

/** Cloud PBX: incoming call → menu → rings desk, browser and mobile → the card pops. Static, no numbers. */
export function PbxVisual() {
  const devices = [
    { icon: Phone, label: "שולחני" },
    { icon: Laptop, label: "דפדפן" },
    { icon: Smartphone, label: "נייד", on: true },
  ];
  return (
    <div className="relative z-10 w-full max-w-sm text-center">
      <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-sm text-white/85">
        <PhoneIncoming className="w-4 h-4 text-brand-accent" /> שיחה נכנסת
      </div>
      <div className="mx-auto my-2 h-5 w-px bg-brand-primary/40" />
      <div className="inline-flex items-center gap-2 rounded-xl bg-brand-primary/15 border border-brand-primary/40 px-4 py-2 text-sm text-white">
        <ListTree className="w-4 h-4 text-brand-accent" /> &quot;לשירות הקישו 1&quot;
      </div>
      <div className="mx-auto my-2 h-5 w-px bg-brand-primary/40" />
      <div className="grid grid-cols-3 gap-3">
        {devices.map((d) => (
          <div
            key={d.label}
            className={`rounded-xl p-3 border ${d.on ? "bg-brand-primary/20 border-brand-primary/50" : "bg-white/5 border-white/10"}`}
          >
            <d.icon className={`w-6 h-6 mx-auto mb-1.5 ${d.on ? "text-brand-accent" : "text-white/60"}`} />
            <div className="text-xs text-white/75">{d.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-right">
        <ContactRound className="w-5 h-5 text-brand-accent shrink-0" />
        <div className="min-w-0">
          <div className="text-sm font-bold text-white">משה כהן · כרטיס לקוח</div>
          <div className="text-[11px] text-white/55">קפץ עם השיחה</div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-white/50">הדגמה</p>
    </div>
  );
}
