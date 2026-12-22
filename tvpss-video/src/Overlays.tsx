import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import captions from "./captions.json";
import { Icon3D, OUT, clamp, goldText, ramp, useSec } from "./lib";
import { C, FONT } from "./theme";
import { BUG, LOWERS, NO_SUBS } from "./timeline";

export const Subtitles: React.FC = () => {
  const t = useSec();
  if (NO_SUBS.some(([a, b]) => t >= a && t < b)) return null;
  const c = captions.find((x) => t >= x.start && t < x.end);
  if (!c) return null;
  const p = ramp(t, c.start, c.start + 0.16);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 54 }}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 46, lineHeight: 1.25, letterSpacing: "-0.005em", color: "#fff", textAlign: "center", padding: "13px 34px 16px", borderRadius: 18, backgroundColor: "rgba(5,30,23,.8)", opacity: p, transform: `translateY(${(1 - p) * 10}px)`, whiteSpace: "nowrap" }}>
        {c.words.map((w, i) => {
          const next = c.words[i + 1];
          const on = t >= w.s - 0.04 && t < (next ? next.s - 0.04 : c.end);
          return (
            <span key={i} style={{ color: on ? C.gold : "#fff" }}>
              {w.t}
              {next ? " " : ""}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const LowerThirds: React.FC = () => {
  const t = useSec();
  return (
    <AbsoluteFill>
      {LOWERS.filter((l) => t >= l.from && t < l.to).map((l) => {
        const small = !l.kicker;
        const inn = ramp(t, l.from, l.from + (small ? 0.35 : 0.6));
        const out = ramp(t, l.to - 0.3, l.to, Easing.in(Easing.cubic));
        const tx = ramp(t, l.from + 0.14, l.from + 0.75);
        const iconSize = l.big ? 236 : 168;
        return (
          <div key={l.from} style={{ position: "absolute", left: 96, bottom: 172, display: "flex", alignItems: "center", fontFamily: FONT, opacity: 1 - out, transform: `translateX(${-out * 40}px)` }}>
            {l.icon ? <Icon3D name={l.icon} at={l.from + 0.15} size={iconSize} style={{ marginRight: -iconSize * 0.24, zIndex: 2, flex: "none" }} /> : null}
            <div style={{ clipPath: `inset(0 ${(1 - inn) * 100}% 0 0 round 20px)`, background: `linear-gradient(100deg, ${C.emerald} 0%, ${C.forest} 100%)`, borderRadius: 20, paddingTop: small ? 14 : l.big ? 24 : 20, paddingBottom: small ? 17 : l.big ? 28 : 24, paddingRight: small ? 34 : 50, paddingLeft: l.icon ? iconSize * 0.24 + 30 : small ? 34 : 42 }}>
              {l.kicker ? (
                <div style={{ fontWeight: 700, fontSize: l.big ? 30 : 27, color: C.goldSoft, opacity: tx, transform: `translateX(${(1 - tx) * -24}px)` }}>{l.kicker}</div>
              ) : null}
              <div style={{ fontWeight: 800, fontSize: small ? 40 : l.big ? 78 : 48, lineHeight: 1.12, letterSpacing: "-0.02em", color: small ? C.goldSoft : C.cream, opacity: tx, transform: `translateX(${(1 - tx) * -36}px)`, whiteSpace: "nowrap" }}>{l.title}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Tanda stesen TVPSS di sudut kanan atas */
export const Bug: React.FC = () => {
  const t = useSec();
  const o = Math.max(...BUG.map(([a, b]) => interpolate(t, [a, a + 0.6, b - 0.5, b], [0, 1, 1, 0], clamp)));
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", right: 70, top: 48, display: "flex", alignItems: "center", gap: 16, opacity: o, fontFamily: FONT, padding: "10px 12px 10px 28px", borderRadius: 60, backgroundColor: "rgba(5,30,23,.72)" }}>
      <div style={{ fontWeight: 800, fontSize: 34, letterSpacing: "0.04em", color: C.cream, lineHeight: 1 }}>TVPSS</div>
      <Img src={staticFile("icons/logo-sksgp.png")} style={{ width: 76, height: 76 }} />
    </div>
  );
};

/** Panel kiri bagi babak "lima azam" */
export const AzamPanel: React.FC<{ n: number; title: string; icon: string; at: number }> = ({ n, title, icon, at }) => {
  const t = useSec();
  const p = ramp(t, at + 0.05, at + 0.75);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 47.2% 0, 39.2% 100%, 0 100%)", background: C.gold }} />
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 46.4% 0, 38.4% 100%, 0 100%)", background: `linear-gradient(165deg, ${C.emerald} 0%, ${C.forest} 78%)` }}>
        <div style={{ position: "absolute", left: 90, top: 70, fontWeight: 800, fontSize: 560, lineHeight: 0.86, letterSpacing: "-0.06em", ...goldText, opacity: p, transform: `translateY(${(1 - p) * 90}px)`, paddingRight: 60 }}>{n}</div>
        <Icon3D name={icon} at={at + 0.35} size={270} style={{ position: "absolute", left: 482, top: 296 }} />
        <div style={{ position: "absolute", left: 96, top: 612, width: 640, fontWeight: 800, fontSize: 62, lineHeight: 1.1, letterSpacing: "-0.025em", color: C.cream, textWrap: "balance", opacity: ramp(t, at + 0.25, at + 0.7), transform: `translateX(${(1 - ramp(t, at + 0.25, at + 0.9)) * -50}px)` }}>{title}</div>
        <div style={{ position: "absolute", left: 98, top: 868, display: "flex", gap: 14 }}>
          {[1, 2, 3, 4, 5].map((k) => {
            const w = k === n ? ramp(t, at + 0.2, at + 0.8, OUT) : 0;
            return <div key={k} style={{ height: 12, width: 12 + w * 62, borderRadius: 6, background: k <= n ? C.gold : "rgba(255,246,227,.28)" }} />;
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
