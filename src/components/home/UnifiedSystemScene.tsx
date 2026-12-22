"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Home hero animation: separate grey tools (PBX, CRM, leads, calendar, WhatsApp, rep management,
 * personal assistant, campaigns) float apart joined by messy links, then fly into one ring around a
 * gold AI core. The cards dissolve into clean round gold icons, gold lines draw from the core, and
 * light flows calmly along them. 11 s loop.
 *
 * Drawn once into a fixed 360x520 stage and scaled to the container (no layout shift: the wrapper
 * keeps a fixed aspect ratio). Runs only while on screen; prefers-reduced-motion shows the final frame.
 */

const D = 11;
const W = 360;
const H = 520;
const CX = 180;
const CY = 262;
const R = 132;
const CROP_TOP = 12; // visible window: y 12..478 of the stage
const VIEW_H = 466;

const ICON: Record<string, string> = {
  phone:
    '<path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .7-.3 1z"/>',
  crm: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 19c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6z"/><circle cx="17.2" cy="9" r="2.6" opacity=".7"/><path d="M15.8 13.6c2.9-.3 5.2 1.4 5.7 4.6h-4" opacity=".7"/>',
  lead: '<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="7" y="13" width="4" height="4" rx="1"/>',
  wa: '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 8.5c.3-.6.7-.6 1-.5l.9 2c.1.3 0 .6-.2.8l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.3.8-.2l2 .9c.3.2.3.6 0 1-.6 1-1.6 1.4-2.6 1.1-2.6-.8-4.6-2.8-5.4-5.4-.3-.9 0-1.8.6-2.6z"/>',
  rep: '<path d="M12 3a8 8 0 0 0-8 8v4a2 2 0 0 0 2 2h1v-6H6a6 6 0 0 1 12 0h-1v6h1.5a5 5 0 0 1-4.5 3h-1v2h1a7 7 0 0 0 7-6.5V11a8 8 0 0 0-8-8z"/>',
  asst: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5c.3 2 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1 3-3z"/>',
  camp: '<path d="M3 10v4c0 .6.4 1 1 1h2l5 4V5L6 9H4c-.6 0-1 .4-1 1z"/><path d="M15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  spark:
    '<path d="M12 2c.7 5.2 2.8 7.3 8 8-5.2.7-7.3 2.8-8 8-.7-5.2-2.8-7.3-8-8 5.2-.7 7.3-2.8 8-8z"/><path d="M19 15c.3 2 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1 3-3z" opacity=".8"/>',
};
const icon = (k: string, s: number, c: string) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}" style="color:${c}" aria-hidden="true">${ICON[k]}</svg>`;

type Mod = { k: string; name: string; sx: number; sy: number; sr: number; col: string; tx: number; ty: number };
const MODS: Mod[] = [
  { k: "phone", name: "מרכזייה", sx: 60, sy: 80, sr: -9, col: "#6b7a8f" },
  { k: "crm", name: "CRM", sx: 300, sy: 110, sr: 7, col: "#7d6f8f" },
  { k: "lead", name: "לידים", sx: 200, sy: 200, sr: -5, col: "#8f6f6f" },
  { k: "cal", name: "יומן", sx: 305, sy: 300, sr: -6, col: "#5f8a7d" },
  { k: "wa", name: "וואטסאפ", sx: 250, sy: 440, sr: 6, col: "#6f8a5f" },
  { k: "rep", name: "ניהול נציגים", sx: 90, sy: 430, sr: 8, col: "#5f6f8f" },
  { k: "asst", name: "עוזר אישי", sx: 55, sy: 270, sr: -7, col: "#7a6f8f" },
  { k: "camp", name: "קמפיינים", sx: 180, sy: 45, sr: 4, col: "#8f7a5f" },
].map((m, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
  return { ...m, tx: CX + R * Math.cos(a), ty: CY + R * Math.sin(a) };
});

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeIO = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const back = (t: number) => {
  t = clamp(t);
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const CSS = `
.uss-stage{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;direction:rtl}
.uss-abs{position:absolute;left:0;top:0}
.uss-mod{width:80px;height:60px;border-radius:14px;border:1px solid;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.35);will-change:transform}
.uss-ic{width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center}
.uss-ic svg{width:55%;height:55%}
.uss-mod span{font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;display:block}
.uss-core{width:88px;height:88px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f6dc9c,#c99a3e 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 40px rgba(226,194,125,.6),inset 0 -6px 14px rgba(0,0,0,.2)}
.uss-core b{font-size:15px;color:#0a1a33;margin-top:-2px;letter-spacing:.5px;font-weight:900}
.uss-pulse{width:12px;height:12px;border-radius:50%;background:#fff3d6;box-shadow:0 0 14px 4px rgba(226,194,125,.9)}
`;

export default function UnifiedSystemScene({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gid = useId().replace(/:/g, "");

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    let html = `<svg width="${W}" height="${H}" style="position:absolute;inset:0;overflow:visible" aria-hidden="true">`;
    html += `<defs><linearGradient id="${gid}g" x1="0" x2="1"><stop offset="0" stop-color="#e2c27d"/><stop offset="1" stop-color="#c99a3e" stop-opacity=".5"/></linearGradient></defs>`;
    MODS.forEach((m, i) => {
      html += `<line data-ln="${i}" x1="${CX}" y1="${CY}" x2="${m.tx}" y2="${m.ty}" stroke="url(#${gid}g)" stroke-width="2" stroke-linecap="round"/>`;
      html += `<line data-fl="${i}" x1="${CX}" y1="${CY}" x2="${m.tx}" y2="${m.ty}" stroke="#fff3d6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 22" opacity="0"/>`;
    });
    html += `<path data-mess d="M60 80 C200 30 260 300 300 110 S120 260 200 200 S330 360 305 300 S100 520 250 440 S40 380 90 430 S20 200 55 270 S260 90 180 45" fill="none" stroke="#8a94a6" stroke-width="1.5" stroke-dasharray="5 6"/>`;
    html += `<circle data-frame cx="${CX}" cy="${CY}" r="${R + 44}" fill="none" stroke="#c99a3e" stroke-width="1.5" stroke-opacity=".55"/>`;
    html += `</svg>`;
    html += `<div data-glow class="uss-abs" style="left:${CX - 90}px;top:${CY - 90}px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(226,194,125,.35),transparent 65%)"></div>`;
    html += `<div data-core class="uss-abs uss-core" style="left:${CX - 44}px;top:${CY - 44}px">${icon("spark", 38, "#0a1a33")}<b>AI</b></div>`;
    MODS.forEach((m, i) => {
      html += `<div data-m="${i}" class="uss-abs uss-mod"><div class="uss-ic">${icon(m.k, 22, "#fff")}</div><span>${m.name}</span></div>`;
    });
    for (let j = 0; j < 2; j++) html += `<div data-o="${j}" class="uss-abs uss-pulse" style="opacity:0"></div>`;
    stage.innerHTML = html;

    const q = <T extends Element>(sel: string) => stage.querySelector(sel) as T;
    const mods = MODS.map((_, i) => {
      const el = q<HTMLElement>(`[data-m="${i}"]`);
      return {
        el,
        ic: el.querySelector(".uss-ic") as HTMLElement,
        sp: el.querySelector("span") as HTMLElement,
        ln: q<SVGLineElement>(`[data-ln="${i}"]`),
        fl: q<SVGLineElement>(`[data-fl="${i}"]`),
      };
    });
    const mess = q<SVGPathElement>("[data-mess]");
    const frame = q<SVGCircleElement>("[data-frame]");
    const core = q<HTMLElement>("[data-core]");
    const glow = q<HTMLElement>("[data-glow]");
    const orbs = [0, 1].map((j) => q<HTMLElement>(`[data-o="${j}"]`));
    const FL = 2 * Math.PI * (R + 44);

    const render = (t: number) => {
      const fin = ease(seg(t, 0, 0.6));
      stage.style.opacity = String(fin * (1 - seg(t, 10.5, 11)));
      const mg = easeIO(seg(t, 3.0, 4.3));
      const cl = easeIO(seg(t, 4.5, 5.5));
      MODS.forEach((m, i) => {
        const o = mods[i];
        const mgi = easeIO(seg(t, 3.0 + i * 0.08, 4.0 + i * 0.08));
        const fl = (1 - mgi) * Math.sin(t * 1.6 + i * 1.3) * 5;
        const x = lerp(m.sx, m.tx, mgi);
        const y = lerp(m.sy, m.ty, mgi) + fl;
        o.el.style.transform = `translate(${x - 40}px,${y - 30}px) rotate(${lerp(m.sr, 0, mgi)}deg)`;
        o.ic.style.background = mg < 0.5 ? m.col : "linear-gradient(180deg,#dcb664,#c99a3e)";
        o.el.style.borderColor = `rgba(201,154,62,${(0.15 + 0.7 * mg) * (1 - cl)})`;
        o.el.style.background = `rgba(${Math.round(lerp(40, 17, mg))},${Math.round(lerp(48, 40, mg))},${Math.round(lerp(62, 74, mg))},${0.92 * (1 - cl)})`;
        o.el.style.boxShadow = cl > 0 ? "none" : "";
        o.sp.style.opacity = String(1 - cl);
        o.sp.style.maxHeight = `${20 * (1 - cl)}px`;
        const sz = 30 + 16 * cl;
        o.ic.style.width = o.ic.style.height = `${sz}px`;
        o.ic.style.borderRadius = `${lerp(10, sz / 2, cl)}px`;
        o.ic.style.boxShadow = `0 0 ${cl * (14 + 8 * Math.sin(t * 2.2 - i * 1.25))}px rgba(226,194,125,${0.55 * cl})`;
        o.ln.setAttribute("stroke-dasharray", String(R));
        o.ln.setAttribute("stroke-dashoffset", String(R * (1 - ease(seg(t, 4.5 + i * 0.05, 5.2 + i * 0.05)))));
        o.ln.style.opacity = String(0.55 + 0.25 * Math.sin(t * 2.2 - i * 1.25));
        o.fl.setAttribute("stroke-dashoffset", String(-(t * 26) % 24));
        o.fl.setAttribute("opacity", String(seg(t, 5.2, 6.0) * (1 - seg(t, 10.3, 10.8)) * 0.85));
      });
      mess.style.opacity = String((1 - seg(t, 2.9, 3.4)) * fin * (0.55 + 0.2 * Math.sin(t * 9)));
      core.style.transform = `scale(${back(seg(t, 4.2, 5.0)) * (1 + 0.04 * Math.sin(t * 2.2) * seg(t, 5, 6))})`;
      core.style.opacity = String(seg(t, 4.2, 4.5));
      glow.style.opacity = String(seg(t, 4.4, 5.2) * (0.7 + 0.3 * Math.sin(t * 2.4)));
      frame.setAttribute("stroke-dasharray", String(FL));
      frame.setAttribute("stroke-dashoffset", String(FL * (1 - easeIO(seg(t, 4.3, 5.4)))));
      orbs.forEach((el, j) => {
        const ang = t * 0.55 + j * Math.PI - Math.PI / 2;
        el.style.transform = `translate(${CX + (R + 44) * Math.cos(ang) - 6}px,${CY + (R + 44) * Math.sin(ang) - 6}px)`;
        el.style.opacity = String(seg(t, 5.4, 6.2) * (1 - seg(t, 10.3, 10.8)));
      });
    };

    const fit = () => {
      const s = wrap.clientWidth / W;
      stage.style.transform = `scale(${s}) translateY(${-CROP_TOP}px)`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      render(7);
      return () => ro.disconnect();
    }

    let raf = 0;
    let visible = true;
    let elapsed = 0;
    let last = performance.now();
    const loop = (now: number) => {
      elapsed = (elapsed + (now - last) / 1000) % D;
      last = now;
      render(elapsed);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) {
        visible = true;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else if (!e.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(wrap);
    render(0);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [gid]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="מרכזייה, CRM, לידים, יומן, וואטסאפ, ניהול נציגים, עוזר אישי וקמפיינים מתאחדים למערכת אחת עם AI במרכז"
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${W} / ${VIEW_H}` }}
    >
      <style>{CSS}</style>
      <div ref={stageRef} className="uss-stage" />
    </div>
  );
}
