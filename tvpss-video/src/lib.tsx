import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "./theme";
import type { View } from "./timeline";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Masa mutlak video dalam saat */
export const useSec = () => useCurrentFrame() / useVideoConfig().fps;
export const ramp = (t: number, a: number, b: number, ease = OUT) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: ease });

/** Zoom & pan halus pada imej pegun */
export const KenBurns: React.FC<{ src: string; from: View; to: View; p: number; square?: boolean; accel?: boolean; anchorX?: number; leftEdge?: number }> = ({
  src, from, to, p, square, accel, anchorX = 0.5, leftEdge = 0,
}) => {
  const natW = square ? 2048 : 2688;
  const natH = square ? 2048 : 1512;
  const k = accel ? 0.18 * p + 0.82 * Math.pow(p, 3.2) : p;
  const z = Math.exp(Math.log(from[2]) + (Math.log(to[2]) - Math.log(from[2])) * k);
  const cx = from[0] + (to[0] - from[0]) * (accel ? Math.pow(k, 0.5) : k);
  const cy = from[1] + (to[1] - from[1]) * (accel ? Math.pow(k, 0.5) : k);
  const s = (1920 / natW) * z;
  const w = natW * s;
  const h = natH * s;
  const tx = Math.min(leftEdge * 1920, Math.max(1920 - w, anchorX * 1920 - cx * w));
  const ty = Math.min(0, Math.max(1080 - h, 540 - cy * h));
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.forest }}>
      <Img src={src} style={{ position: "absolute", left: 0, top: 0, width: natW, height: natH, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})`, willChange: "transform" }} />
    </AbsoluteFill>
  );
};

/** Zarah emas lembut, sepadan dengan klip logo Flow */
export const Bokeh: React.FC<{ seed: string; n?: number; opacity?: number }> = ({ seed, n = 22, opacity = 1 }) => {
  const t = useSec();
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none" }}>
      {new Array(n).fill(0).map((_, i) => {
        const r = (k: string) => random(`${seed}-${k}-${i}`);
        const size = 5 + Math.pow(r("s"), 3) * 58;
        const y = (((r("y") * 1300 - t * (10 + r("v") * 26)) % 1300) + 1300) % 1300 - 100;
        const x = r("x") * 1920 + Math.sin(t * (0.25 + r("w") * 0.4) + r("p") * 6.28) * 34;
        const o = (0.16 + 0.42 * r("o")) * (0.65 + 0.35 * Math.sin(t * (0.8 + r("b")) + r("q") * 6.28)) * (size > 34 ? 0.45 : 1);
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", opacity: o, background: `radial-gradient(circle, ${C.goldSoft} 0%, ${C.gold} 45%, rgba(239,191,77,0) 72%)` }} />;
      })}
    </AbsoluteFill>
  );
};

/** Ikon 3D dengan animasi spring; `at` saat mutlak */
export const Icon3D: React.FC<{ name: string; at: number; size: number; until?: number; wobble?: number; style?: React.CSSProperties }> = ({ name, at, size, until, wobble = 2.5, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < at) return <div style={{ width: size, height: size, ...style }} />;
  const s = spring({ frame: frame - at * fps, fps, config: { damping: 11, stiffness: 130, mass: 0.8 } });
  const out = until ? ramp(t, until - 0.3, until, Easing.in(Easing.cubic)) : 0;
  return (
    <div style={{ width: size, height: size, ...style, transform: `translateY(${Math.sin((t - at) * 2.2) * size * 0.022}px) rotate(${(1 - s) * -28 + Math.sin((t - at) * 2.6) * wobble}deg) scale(${s * (1 - out)})` }}>
      <Img src={staticFile(`icons/${name}.png`)} style={{ width: "100%", height: "100%", filter: "drop-shadow(0 16px 18px rgba(3,20,15,.42))" }} />
    </div>
  );
};

export const goldText: React.CSSProperties = {
  backgroundImage: `linear-gradient(178deg, ${C.goldSoft} 12%, ${C.gold} 58%, #cf972b 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

/** Baris teks yang naik daripada topeng */
export const Rise: React.FC<{ at: number; children: React.ReactNode; dur?: number; style?: React.CSSProperties }> = ({ at, children, dur = 0.6, style }) => {
  const t = useSec();
  const p = ramp(t, at, at + dur);
  return (
    <div style={{ overflow: "hidden", padding: "0.06em 0.04em 0", margin: "-0.06em -0.04em 0" }}>
      <div style={{ transform: `translateY(${(1 - p) * 112}%)`, opacity: Math.min(1, p * 3), ...style, paddingBottom: "0.2em", marginBottom: "-0.02em" }}>{children}</div>
    </div>
  );
};
