import React from "react";
import { cancelRender, continueRender, delayRender, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import data from "./words.json";

export const K = {
  kertas: "#f3f2ec", dakwat: "#131713", hijau: "#0b6b4b", hijauM: "#1fa571", emas: "#f4b62c", merah: "#d22c38", biru: "#1f4fa3",
  langit: "#8fd0f2", pudina: "#bfe8d3", lemon: "#ffe99c", pic: "#ffcfb5", lila: "#d9d2fb", putih: "#ffffff",
} as const;
export const FONT = "Montserrat, sans-serif";
const h = delayRender("Memuatkan fon Montserrat");
new FontFace("Montserrat", `url(${staticFile("fonts/Montserrat.woff2")}) format("woff2")`, { weight: "100 900" }).load()
  .then((f) => { document.fonts.add(f); continueRender(h); }).catch((e) => cancelRender(e));

export type Kata = [string, number, number];
export const KATA = data.kata as unknown as Kata[];
export const LOCENG = data.loceng;
export const VO_TAMAT = data.voTamat;
/** masa mula perkataan ke-i (saat mutlak) */
export const k = (i: number) => KATA[i][1];

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.7, 0, 0.25, 1);
export const useT = () => useCurrentFrame() / useVideoConfig().fps;
export const ramp = (t: number, a: number, b: number, e: (n: number) => number = OUT) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: e });
export const pegas = (t: number, at: number, damping = 11, stiffness = 190) => spring({ frame: Math.max(0, (t - at) * 30), fps: 30, config: { damping, stiffness, mass: 0.75 } });
export const sin = (t: number, f = 1, p = 0) => Math.sin((t * f + p) * Math.PI * 2);
/** getaran gaya stop-motion: nilai baharu 7 kali sesaat */
export const gegar = (t: number, seed: string, a = 1) => (random(`${seed}${Math.floor(t * 7)}`) - 0.5) * 2 * a;

type Masuk = "pop" | "kiri" | "kanan" | "bawah" | "atas" | "putar" | "hentak";
export type PProps = { x: number; y: number; at?: number; w?: number; rot?: number; s?: number; masuk?: Masuk; apung?: number; seed?: string; z?: number; keluar?: number; children?: React.ReactNode; style?: React.CSSProperties; asal?: string };
/** letak kandungan berpusat di (x, y) dengan animasi masuk */
export const P: React.FC<PProps> = ({ x, y, at = 0, w, rot = 0, s = 1, masuk = "pop", apung = 5, seed = "", z, keluar, children, style, asal = "50% 50%" }) => {
  const t = useT();
  if (t < at) return null;
  const p = pegas(t, at), sd = seed || `${x}${y}`;
  let dx = 0, dy = 0, r = 0, sc = 1;
  if (masuk === "pop") { sc = p; r = (1 - p) * -14; }
  if (masuk === "putar") { sc = p; r = (1 - p) * -120; }
  if (masuk === "kiri") dx = (1 - p) * -900;
  if (masuk === "kanan") dx = (1 - p) * 900;
  if (masuk === "bawah") dy = (1 - p) * 800;
  if (masuk === "atas") dy = (1 - p) * -800;
  if (masuk === "hentak") { const q = ramp(t, at, at + 0.2, Easing.in(Easing.quad)); sc = 2.3 - 1.3 * q - 0.06 * Math.sin(Math.min(1, Math.max(0, (t - at - 0.2) / 0.22)) * Math.PI); }
  const o = keluar ? 1 - ramp(t, keluar, keluar + 0.18) : 1;
  if (keluar) sc *= 0.6 + 0.4 * o;
  const f = 0.32 + random(sd) * 0.2;
  dy += sin(t, f, random(sd + "p")) * apung;
  r += gegar(t, sd, apung ? 0.55 : 0);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, zIndex: z, opacity: Math.min(1, (t - at) * 12) * o, transformOrigin: asal, transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${rot + r}deg) scale(${Math.max(0, sc * s)})`, ...style }}>
      {children}
    </div>
  );
};
const BAYANG = "drop-shadow(0 12px 14px rgba(20,24,20,.26))";
/** ikon pelekat 3D */
export const Ik: React.FC<Omit<PProps, "children"> & { n: string; w: number }> = ({ n, ...p }) => <P {...p} seed={p.seed ?? n}><Img src={staticFile(`ik/${n}.webp`)} style={{ width: "100%", display: "block", filter: BAYANG }} /></P>;
/** subjek potongan gambar */
export const Sub: React.FC<Omit<PProps, "children"> & { n: string; w: number; balik?: boolean }> = ({ n, balik, ...p }) => <P apung={3} masuk="bawah" {...p} seed={n}><Img src={staticFile(`sub/${n}.webp`)} style={{ width: "100%", display: "block", filter: BAYANG, transform: balik ? "scaleX(-1)" : undefined }} /></P>;
/** bulatan warna di belakang subjek */
export const Bulat: React.FC<{ x: number; y: number; r: number; c?: string; at?: number; penuh?: boolean }> = ({ x, y, r, c = K.emas, at = 0, penuh }) => {
  const t = useT(); const p = pegas(t, at, 10, 150);
  if (t < at) return null;
  return (
    <>
      <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: c, opacity: penuh ? 1 : 0.96, boxShadow: "inset 0 -14px 40px rgba(20,24,20,.07)", transform: `scale(${p * (1 + 0.012 * sin(t, 0.3))})` }} />
      <svg style={{ position: "absolute", left: x - r - 40, top: y - r - 40, overflow: "visible" }} width={2 * r + 80} height={2 * r + 80}>
        <circle cx={r + 40} cy={r + 40} r={r + 24} fill="none" stroke={K.dakwat} strokeWidth={4} strokeDasharray="3 17" strokeLinecap="round" opacity={0.55 * p} transform={`rotate(${t * 9} ${r + 40} ${r + 40})`} />
      </svg>
    </>
  );
};
const TEPI = "polygon(0 12%,3% 0,6% 9%,10% 0,90% 3%,94% 0,97% 8%,100% 0,99% 88%,96% 100%,92% 91%,88% 100%,9% 97%,5% 100%,2% 92%,0 100%)";
export const Pita: React.FC<{ x: number; y: number; w?: number; rot?: number; c?: string }> = ({ x, y, w = 150, rot = 0, c = K.emas }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 38, background: c, opacity: 0.88, clipPath: TEPI, transform: `translate(-50%,-50%) rotate(${rot}deg)` }} />
);
/** kad gambar berpita, macam keratan buku skrap */
export const Foto: React.FC<{ src: string; x: number; y: number; w: number; h: number; at: number; rot?: number; label?: string; fokus: [number, number, number]; ke: [number, number, number]; tempoh: number; warna?: string }> = ({ src, x, y, w, h: hh, at, rot = -2, label, fokus, ke, tempoh, warna = K.hijau }) => {
  const t = useT(); const q = interpolate(t, [at, at + tempoh], [0, 1], clamp);
  const [cx, cy, z] = fokus.map((v, i) => v + (ke[i] - v) * q); const W = w * z, H = (W * 1512) / 2688;
  const l = Math.min(0, Math.max(w - W, w / 2 - cx * W)), tp = Math.min(0, Math.max(hh - H, hh / 2 - cy * H));
  return (
    <P x={x} y={y} at={at} rot={rot} masuk="atas" apung={3} seed={src}>
      <div style={{ background: "#fff", padding: "20px 20px 58px", boxShadow: "0 22px 40px rgba(20,24,20,.28)", position: "relative" }}>
        <div style={{ width: w, height: hh, overflow: "hidden", position: "relative" }}>
          <Img src={staticFile(`img/${src}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 2688, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${l}px,${tp}px) scale(${W / 2688})` }} />
        </div>
        <Pita x={20} y={12} rot={-38} w={170} /><Pita x={w + 22} y={14} rot={36} w={170} />
        {label ? <div style={{ position: "absolute", left: 40, bottom: 14, transform: `rotate(-1.6deg) scaleX(${ramp(t, at + 0.3, at + 0.6)})`, transformOrigin: "0 50%", background: warna, color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 31, padding: "8px 20px", letterSpacing: 0.5 }}>{label}</div> : null}
      </div>
    </P>
  );
};
/** sepanduk senget besar */
export const Sepanduk: React.FC<{ x: number; y: number; at: number; rot?: number; c?: string; bawah?: string; saiz?: number; warna?: string; children: React.ReactNode; masuk?: Masuk }> = ({ x, y, at, rot = -3, c = K.merah, bawah = K.emas, saiz = 130, warna = "#fff", children, masuk = "hentak" }) => (
  <P x={x} y={y} at={at} rot={rot} masuk={masuk} apung={3}>
    <div style={{ position: "relative", whiteSpace: "nowrap", background: c, color: warna, fontFamily: FONT, fontWeight: 900, fontSize: saiz, lineHeight: 1, padding: "0.2em 0.36em", letterSpacing: -1, boxShadow: `0 0.12em 0 ${bawah}, 0 24px 34px rgba(0,0,0,.25)` }}>
      {children}
      <Pita x={0} y={14} rot={-34} w={130} c={bawah} />
    </div>
  </P>
);
/** petak nombor kertas */
export const Petak: React.FC<{ x: number; y: number; n: React.ReactNode; at: number; c?: string; s?: number; rot?: number; masuk?: Masuk }> = ({ x, y, n, at, c = K.merah, s = 150, rot = -5, masuk = "putar" }) => (
  <P x={x} y={y} at={at} rot={rot} masuk={masuk} apung={6}>
    <div style={{ width: s, height: s, background: c, color: c === K.emas ? K.dakwat : "#fff", fontFamily: FONT, fontWeight: 900, fontSize: s * 0.66, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 14px 22px rgba(20,24,20,.28)" }}>{n}</div>
  </P>
);
/** buih cakap */
export const Buih: React.FC<{ x: number; y: number; at: number; children: React.ReactNode; saiz?: number; rot?: number; ekor?: "kiri" | "kanan"; c?: string; warna?: string; keluar?: number }> = ({ x, y, at, children, saiz = 50, rot = -2, ekor = "kiri", c = "#fff", warna = K.dakwat, keluar }) => (
  <P x={x} y={y} at={at} rot={rot} apung={5} keluar={keluar} asal={ekor === "kiri" ? "15% 100%" : "85% 100%"}>
    <div style={{ position: "relative", background: c, color: warna, border: `6px solid ${K.dakwat}`, borderRadius: 44, padding: "18px 38px", fontFamily: FONT, fontWeight: 800, fontSize: saiz, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(20,24,20,.14)" }}>
      {children}
      <svg width={64} height={58} style={{ position: "absolute", bottom: -52, [ekor === "kiri" ? "left" : "right"]: 52, transform: ekor === "kiri" ? undefined : "scaleX(-1)" }}><path d="M6 0 L6 50 L52 0" fill={c} stroke={K.dakwat} strokeWidth={6} strokeLinejoin="round" /><rect x={0} y={-8} width={64} height={9} fill={c} /></svg>
    </div>
  </P>
);
/** lakaran tangan yang dilukis semasa main */
export const Coret: React.FC<{ d: string; at: number; tempoh?: number; c?: string; w?: number }> = ({ d, at, tempoh = 0.45, c = K.merah, w = 9 }) => {
  const t = useT(); if (t < at) return null;
  return <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={1920} height={1080}><path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - ramp(t, at, at + tempoh, Easing.inOut(Easing.quad))} /></svg>;
};
/** sinar berputar */
export const Sinar: React.FC<{ x: number; y: number; c: string; n?: number; r?: number; o?: number; laju?: number }> = ({ x, y, c, n = 14, r = 1500, o = 0.5, laju = 7 }) => {
  const t = useT();
  return <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: o }} width={1} height={1}><g transform={`rotate(${t * laju})`}>{new Array(n).fill(0).map((_, i) => { const a = (i / n) * Math.PI * 2, b = a + Math.PI / n; return <path key={i} fill={c} d={`M0 0L${Math.cos(a) * r} ${Math.sin(a) * r}L${Math.cos(b) * r} ${Math.sin(b) * r}Z`} />; })}</g></svg>;
};
/** letusan kertas warna */
export const Konfeti: React.FC<{ x: number; y: number; at: number; n?: number; kuat?: number; seed?: string }> = ({ x, y, at, n = 46, kuat = 1, seed = "kf" }) => {
  const t = useT() - at; if (t < 0 || t > 5) return null; const W = [K.emas, K.merah, K.hijauM, K.biru, "#fff", "#ff8fab"];
  return <>{new Array(n).fill(0).map((_, i) => {
    const r = (q: string) => random(`${seed}${q}${i}`), a = -Math.PI / 2 + (r("a") - 0.5) * 2.5, v = (700 + 1100 * r("v")) * kuat, d = 1 - Math.exp(-2.1 * t);
    const px = Math.cos(a) * v * d * 0.55, py = Math.sin(a) * v * d * 0.55 + 210 * t * t + 60 * t;
    return <div key={i} style={{ position: "absolute", left: x + px + sin(t, 0.8, r("s")) * 16, top: y + py, width: 14 + 14 * r("w"), height: i % 3 ? 12 : 22, borderRadius: i % 4 === 0 ? 20 : 2, background: W[i % W.length], transform: `rotate(${t * 420 * (r("o") - 0.5) + 360 * r("q")}deg) scaleY(${Math.cos(t * 9 * (0.5 + r("f")))})` }} />;
  })}</>;
};
