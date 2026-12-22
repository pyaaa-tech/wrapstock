import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Bokeh, Icon3D, Rise, clamp, goldText, ramp, useSec } from "./lib";
import { C, FONT } from "./theme";
import { DURATION, FPS, f } from "./timeline";

const BlurBg: React.FC<{ name: string; tint?: number; seed: string }> = ({ name, tint = 0.8, seed }) => {
  const t = useSec();
  return (
    <AbsoluteFill style={{ backgroundColor: C.forest }}>
      <Img src={staticFile(`img/${name}-blur.jpg`)} style={{ position: "absolute", width: "112%", height: "112%", left: "-6%", top: "-6%", objectFit: "cover", transform: `translateX(${Math.sin(t * 0.18) * 40}px) scale(1.04)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(150deg, ${C.emerald} 0%, ${C.forest} 60%, ${C.navy} 100%)`, opacity: tint }} />
      <Bokeh seed={seed} />
    </AbsoluteFill>
  );
};

const center: React.CSSProperties = { alignItems: "center", justifyContent: "center", fontFamily: FONT, textAlign: "center" };

export const TajukScene: React.FC = () => {
  const t = useSec();
  const line = ramp(t, 15.0, 16.1);
  return (
    <AbsoluteFill>
      <BlurBg name="01-pagar" seed="tajuk" />
      <AbsoluteFill style={center}>
        <div style={{ transform: `scale(${interpolate(t, [14.3, 17.8], [0.97, 1.03])})` }}>
          <Rise at={14.5} style={{ fontWeight: 700, fontSize: 40, color: C.goldSoft }}>SK Sri Gunung Pulai 2027</Rise>
          <Rise at={14.62} dur={0.7} style={{ fontWeight: 800, fontSize: 168, lineHeight: 1.06, letterSpacing: "-0.04em", color: C.cream }}>Tahun Baharu</Rise>
          <div style={{ height: 6, width: 760 * line, margin: "-6px auto 4px", borderRadius: 3, background: `linear-gradient(90deg, ${C.red}, ${C.gold})` }} />
          <Rise at={15.92} dur={0.7} style={{ fontWeight: 800, fontSize: 168, lineHeight: 1.06, letterSpacing: "-0.04em", ...goldText }}>Semangat Baharu</Rise>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PeringatanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const flip = ramp(t, 49.35, 49.95, Easing.inOut(Easing.cubic));
  const up = ramp(t, 51.5, 52.3, Easing.inOut(Easing.cubic));
  const cards = [
    { at: 53.3, icon: "jam", label: "Disiplin", c: C.red },
    { at: 53.84, icon: "tangan-hati", label: "Adab", c: C.gold },
    { at: 54.38, icon: "bersalaman", label: "Hormat", c: C.green },
  ];
  return (
    <AbsoluteFill>
      <BlurBg name="02-perhimpunan" seed="tiga" />
      <AbsoluteFill style={{ fontFamily: FONT }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330 - up * 232, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 34, transform: `scale(${1 - up * 0.42})`, transformOrigin: "50% 0" }}>
          <Rise at={47.9} style={{ fontWeight: 700, fontSize: 120, letterSpacing: "-0.03em", color: C.cream }}>Melangkah ke</Rise>
          <Rise at={48.2} style={{ fontWeight: 800, fontSize: 220, lineHeight: 1, letterSpacing: "-0.05em", display: "flex" }}>
            <span style={goldText}>202</span>
            <span style={{ display: "inline-block", height: 220, overflow: "hidden", width: "0.68em" }}>
              <span style={{ display: "block", transform: `translateY(${-flip * 220}px)` }}>
                <span style={{ display: "block", height: 220, ...goldText }}>6</span>
                <span style={{ display: "block", height: 220, ...goldText }}>7</span>
              </span>
            </span>
          </Rise>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center" }}>
          <Rise at={52.55} style={{ fontWeight: 700, fontSize: 52, color: C.goldSoft }}>Tiga peringatan ringkas</Rise>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 56 }}>
          {cards.map((k, i) => {
            const s = t < k.at ? 0 : spring({ frame: frame - k.at * FPS, fps: FPS, config: { damping: 13, stiffness: 120 } });
            return (
              <div key={k.label} style={{ width: 440, height: 500, borderRadius: 36, background: C.cream, transform: `translateY(${(1 - s) * 160}px) scale(${0.7 + 0.3 * s}) rotate(${(1 - s) * (i - 1) * 8}deg)`, opacity: Math.min(1, s * 2.2), overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, background: k.c }} />
                <div style={{ position: "absolute", left: 34, top: 22, fontWeight: 800, fontSize: 76, letterSpacing: "-0.04em", color: C.emerald }}>{i + 1}</div>
                <Icon3D name={k.icon} at={k.at + 0.08} size={270} style={{ position: "absolute", left: 85, top: 84 }} />
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, textAlign: "center", fontWeight: 800, fontSize: 66, letterSpacing: "-0.03em", color: C.forest }}>{k.label}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Azam5Scene: React.FC = () => {
  const t = useSec();
  const p = ramp(t, 127.05, 127.75);
  return (
    <AbsoluteFill>
      <BlurBg name="09-gotong-royong" seed="lima" />
      <AbsoluteFill style={{ ...center, flexDirection: "row", gap: 70, paddingBottom: 60, transform: `scale(${interpolate(t, [126.7, 133], [0.98, 1.04])})` }}>
        <div style={{ fontWeight: 800, fontSize: 660, lineHeight: 0.9, letterSpacing: "-0.06em", paddingRight: 40, ...goldText, transform: `scale(${1.5 - 0.5 * p})`, opacity: p }}>5</div>
        <div style={{ textAlign: "left" }}>
          <Rise at={127.6} dur={0.7} style={{ fontWeight: 800, fontSize: 190, lineHeight: 1, letterSpacing: "-0.04em", color: C.cream }}>azam murid</Rise>
          <div style={{ height: 6, width: 860 * ramp(t, 128.0, 129.1), margin: "-8px 0 18px", borderRadius: 3, background: `linear-gradient(90deg, ${C.red}, ${C.gold})` }} />
          <Rise at={128.25} style={{ fontWeight: 700, fontSize: 66, letterSpacing: "-0.02em", color: C.goldSoft }}>SK Sri Gunung Pulai</Rise>
          <Rise at={130.0} style={{ fontWeight: 700, fontSize: 66, letterSpacing: "-0.02em", color: C.goldSoft }}>Tahun 2027</Rise>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const KembaliScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <BlurBg name="01-pagar" seed="kembali" tint={0.7} />
      <AbsoluteFill style={{ ...center, flexDirection: "row", gap: 60 }}>
        <Icon3D name="sekolah" at={178.42} size={330} />
        <div style={{ textAlign: "left" }}>
          <Rise at={178.45} dur={0.6} style={{ fontWeight: 800, fontSize: 158, lineHeight: 1.04, letterSpacing: "-0.04em", color: C.cream }}>Selamat kembali</Rise>
          <Rise at={179.0} dur={0.6} style={{ fontWeight: 800, fontSize: 158, lineHeight: 1.04, letterSpacing: "-0.04em", ...goldText }}>ke sekolah!</Rise>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const LogoScene: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.forest }}>
    <OffthreadVideo muted src={staticFile("video/logo-intro.mp4")} style={{ width: 1920, height: 1080 }} />
  </AbsoluteFill>
);

export const OutroScene: React.FC<{ start: number }> = ({ start }) => {
  const t = useSec();
  const local = t - start;
  // teks kecil asal dalam klip mengecil bersama logo; topeng mengikutnya supaya slogan besar jelas
  const src = 3.35 + local * 0.62;
  const edge = interpolate(src, [3.35, 4, 4.5, 5, 5.5, 6, 6.5, 7.9], [80, 78.4, 76.8, 75.2, 73.8, 72.3, 71.7, 70.8], clamp);
  const glow = 0.5 + 0.5 * Math.sin(local * 1.5);
  return (
    <AbsoluteFill style={{ backgroundColor: "#04151a", fontFamily: FONT }}>
      <AbsoluteFill style={{ transform: `translateY(-46px) scale(${interpolate(t, [start, DURATION / FPS], [1, 1.04])})`, transformOrigin: "50% 40%" }}>
        <Sequence from={f(start)} layout="none">
          <OffthreadVideo muted src={staticFile("video/logo-outro.mp4")} style={{ width: 1920, height: 1080 }} />
        </Sequence>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 47%, rgba(251,227,163,.34) 0%, rgba(239,191,77,.12) 26%, rgba(239,191,77,0) 46%)", opacity: ramp(t, start + 4, start + 7) * (0.45 + 0.4 * glow), mixBlendMode: "screen" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(4,21,26,0) ${edge - 7}%, rgba(4,21,26,.4) ${edge - 3}%, rgba(4,21,26,.94) ${edge}%, #04151a ${edge + 5}%)` }} />
      <Bokeh seed="outro" n={20} opacity={0.8} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 776, textAlign: "center" }}>
        <Rise at={182.95} dur={0.8} style={{ fontWeight: 800, fontSize: 60, letterSpacing: "-0.015em", ...goldText }}>Sekolah Kebangsaan Sri Gunung Pulai</Rise>
        <Rise at={183.45} dur={0.8} style={{ fontWeight: 700, fontSize: 38, color: C.cream, marginTop: -8 }}>TVPSS • Langkah Sederap Menggapai Kecemerlangan</Rise>
      </div>
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: ramp(t, DURATION / FPS - 0.9, DURATION / FPS - 0.05, Easing.linear) }} />
    </AbsoluteFill>
  );
};
