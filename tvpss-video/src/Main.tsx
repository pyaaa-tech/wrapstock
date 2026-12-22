import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { AzamPanel, Bug, LowerThirds, Subtitles } from "./Overlays";
import { Azam5Scene, KembaliScene, LogoScene, OutroScene, PeringatanScene, TajukScene } from "./Scenes";
import { Icon3D, INOUT, KenBurns, clamp, ramp, useSec } from "./lib";
import { C, FONT } from "./theme";
import { DURATION, FPS, SHOTS, Shot, f } from "./timeline";

const startOf = (s: Shot) => s.at - s.d / 2;
const endOf = (i: number) => (i + 1 < SHOTS.length ? SHOTS[i + 1].at + SHOTS[i + 1].d / 2 : DURATION / FPS);

const Content: React.FC<{ s: Shot; start: number; end: number }> = ({ s, start, end }) => {
  const t = useSec();
  switch (s.scene) {
    case "logo": return <LogoScene />;
    case "tajuk": return <TajukScene />;
    case "peringatan": return <PeringatanScene />;
    case "azam5": return <Azam5Scene />;
    case "kembali": return <KembaliScene />;
    case "outro": return <OutroScene start={start} />;
  }
  if (s.video) {
    return (
      <Sequence from={f(start)} layout="none">
        <OffthreadVideo muted src={s.video} style={{ width: 1920, height: 1080 }} />
      </Sequence>
    );
  }
  const p = interpolate(t, [start, end], [0, 1], clamp);
  const ring = s.shake ? ramp(t, s.at, s.at + 0.08) * (1 - ramp(t, 77.0, 77.5, Easing.linear)) : 0;
  const j = ring * 7;
  return (
    <AbsoluteFill style={ring ? { transform: `translate(${Math.sin(t * 118) * j}px, ${Math.cos(t * 97) * j * 0.7}px) rotate(${Math.sin(t * 109) * ring * 0.35}deg) scale(1.02)` } : undefined}>
      <KenBurns src={s.img as string} from={s.from!} to={s.to!} p={p} square={s.square} accel={s.accel} anchorX={s.azam ? 0.715 : 0.5} leftEdge={s.azam ? 0.36 : 0} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,30,23,.16) 0%, rgba(5,30,23,0) 18%, rgba(5,30,23,0) 66%, rgba(5,30,23,.5) 100%)" }} />
      {s.azam ? <AzamPanel {...s.azam} at={s.at} /> : null}
    </AbsoluteFill>
  );
};

/** Peralihan masuk pada syot baharu + tolakan keluar pada syot lama */
const ShotLayer: React.FC<{ i: number }> = ({ i }) => {
  const t = useSec();
  const s = SHOTS[i];
  const nx = SHOTS[i + 1];
  const start = startOf(s);
  const end = endOf(i);
  if (t < start || t >= end) return null;
  const p = s.d ? ramp(t, start, start + s.d, s.tr === "dissolve" ? Easing.inOut(Easing.quad) : INOUT) : 1;
  const q = nx && nx.d ? ramp(t, startOf(nx), startOf(nx) + nx.d, INOUT) : 0;
  const style: React.CSSProperties = {};
  if (p < 1) {
    if (s.tr === "dissolve") style.opacity = p;
    if (s.tr === "slide") style.transform = `translateX(${(1 - p) * 100}%)`;
    if (s.tr === "zoom") { style.opacity = Math.min(1, p * 1.6); style.transform = `scale(${1 + (1 - p) * 0.35})`; }
    if (s.tr === "wipe") { const x = -24 + p * 124; style.clipPath = `polygon(0 0, ${x + 24}% 0, ${x}% 100%, 0 100%)`; }
  }
  if (q > 0 && nx.tr === "slide") style.transform = `translateX(${-q * 28}%)`;
  if (q > 0 && nx.tr === "wipe") style.transform = `translateX(${q * 6}%) scale(${1 + q * 0.03})`;
  const x = -24 + p * 124;
  return (
    <>
      <AbsoluteFill style={style}><Content s={s} start={start} end={end} /></AbsoluteFill>
      {s.tr === "wipe" && p > 0 && p < 1 ? (
        <>
          <AbsoluteFill style={{ clipPath: `polygon(${x + 23.8}% 0, ${x + 30}% 0, ${x + 6}% 100%, ${x - 0.2}% 100%)`, background: C.emerald }} />
          <AbsoluteFill style={{ clipPath: `polygon(${x + 23.6}% 0, ${x + 24.8}% 0, ${x + 0.8}% 100%, ${x - 0.4}% 100%)`, background: C.gold }} />
        </>
      ) : null}
      {s.tr === "slide" && p > 0 && p < 1 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: `calc(${(1 - p) * 100}% - 7px)`, width: 7, background: C.gold }} /> : null}
    </>
  );
};

const BellFx: React.FC = () => {
  const t = useSec();
  if (t < 74.55 || t > 77.6) return null;
  const o = 1 - ramp(t, 77.0, 77.5, Easing.linear);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const u = (t - 74.65 - k * 0.46) / 1.05;
        if (u < 0 || u > 1) return null;
        const r = 260 + u * 760;
        return <div key={k} style={{ position: "absolute", left: 936 - r, top: 408 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", border: `${7 * (1 - u) + 1}px solid ${C.goldSoft}`, opacity: (1 - u) * 0.62 }} />;
      })}
      <Icon3D name="jam" at={74.8} size={330} wobble={0} style={{ position: "absolute", left: 120, top: 620, rotate: `${Math.sin(t * 74) * 9}deg` }} />
    </AbsoluteFill>
  );
};

const TigaKata: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < 119 || t > 122.95) return null;
  const out = ramp(t, 122.3, 122.6, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 190, fontFamily: FONT, opacity: 1 - out }}>
      <div style={{ display: "flex", gap: 34 }}>
        {[{ w: "Aman", at: 119.25 }, { w: "Selesa", at: 120.27 }, { w: "Harmoni", at: 121.4 }].map((k) => {
          const s = t < k.at ? 0 : spring({ frame: frame - k.at * FPS, fps: FPS, config: { damping: 13, stiffness: 140 } });
          return <div key={k.w} style={{ fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: "-0.03em", color: C.forest, background: C.gold, borderRadius: 26, padding: "24px 48px 32px", transform: `translateY(${(1 - s) * 70}px) scale(${0.7 + 0.3 * s})`, opacity: Math.min(1, s * 2.5) }}>{k.w}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const HatiMontaj: React.FC = () => {
  const t = useSec();
  if (t < 174.9 || t > 176.1) return null;
  return <Icon3D name="hati-emas" at={175.0} until={176.05} size={280} style={{ position: "absolute", left: 180, top: 560 }} />;
};

export const Main: React.FC<{ audio?: boolean }> = ({ audio = true }) => (
  <AbsoluteFill style={{ backgroundColor: C.forest }}>
    {SHOTS.map((s, i) => <ShotLayer key={s.id} i={i} />)}
    <BellFx />
    <TigaKata />
    <HatiMontaj />
    <LowerThirds />
    <Bug />
    <Subtitles />
    {audio ? <Audio src={staticFile("audio/mix.wav")} /> : null}
  </AbsoluteFill>
);
