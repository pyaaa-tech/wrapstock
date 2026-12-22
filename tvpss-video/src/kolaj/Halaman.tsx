import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { FONT, gegar, K, Pita, Sinar, sin, useT } from "./gaya";

export type Latar = "kertas" | "hijau" | "merah" | "biru" | "emas";
const WARNA: Record<Exclude<Latar, "kertas">, [string, string]> = { hijau: [K.hijau, "#0f7c58"], merah: [K.merah, "#dd404b"], biru: ["#173f86", "#1f4fa3"], emas: [K.emas, "#ffc84d"] };
const Titik: React.FC<{ x: number; y: number; c?: string; w?: number; h?: number }> = ({ x, y, c = "rgba(20,24,20,.36)", w = 170, h = 120 }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h, backgroundImage: `radial-gradient(circle, ${c} 2.6px, transparent 3.2px)`, backgroundSize: "17px 17px" }} />;
const Silang: React.FC<{ x: number; y: number; s?: number; c: string }> = ({ x, y, s = 20, c }) => <svg style={{ position: "absolute", left: x - s, top: y - s }} width={2 * s} height={2 * s} viewBox="-20 -20 40 40"><path d="M0-18Q2-2 18 0Q2 2 0 18Q-2 2-18 0Q-2-2 0-18Z" fill="none" stroke={c} strokeWidth={2.6} /></svg>;
export const Halaman: React.FC<{ seed: number; latar?: Latar; panel?: "kiri" | "kanan" | "atas" | "tiada"; rona?: string; children: React.ReactNode; sinar?: [number, number] }> = ({ seed, latar = "kertas", panel = "kiri", rona = "#ffffff", children, sinar }) => {
  const t = useT(), r = (q: string) => random(`h${seed}${q}`), gelap = latar !== "kertas", w = gelap ? WARNA[latar as "hijau"] : null, garis = gelap ? "rgba(255,255,255,.35)" : "rgba(20,24,20,.55)";
  const pan = { kiri: { left: -30, top: -30, width: 960, height: 1140 }, kanan: { left: 990, top: -30, width: 960, height: 1140 }, atas: { left: -30, top: -30, width: 1980, height: 680 }, tiada: null }[panel];
  const pc = latar === "emas" ? K.merah : K.emas;
  return (
    <AbsoluteFill style={{ backgroundColor: w ? w[0] : K.kertas, overflow: "hidden" }}>
      {w ? <Sinar x={sinar?.[0] ?? 960} y={sinar?.[1] ?? 600} c={w[1]} o={1} /> : null}
      <AbsoluteFill style={{ backgroundImage: gelap ? "linear-gradient(rgba(255,255,255,.07) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.07) 1.5px,transparent 1.5px)" : "linear-gradient(rgba(40,60,50,.11) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(40,60,50,.11) 1.5px,transparent 1.5px),linear-gradient(rgba(40,60,50,.13) 2px,transparent 2px),linear-gradient(90deg,rgba(40,60,50,.13) 2px,transparent 2px)", backgroundSize: "40px 40px,40px 40px,200px 200px,200px 200px", backgroundPosition: `${sin(t, 0.05) * 10}px 0` }} />
      {pan ? <div style={{ position: "absolute", ...pan, overflow: "hidden", boxShadow: "0 0 26px rgba(20,24,20,.3)", backgroundColor: rona }}><Img src={staticFile(`kertas/r${seed % 3}.webp`)} style={{ width: "110%", height: "104%", objectFit: "cover", mixBlendMode: "multiply", opacity: 0.62, transform: `translate(${sin(t, 0.06) * 10 - 20}px, ${sin(t, 0.045) * 8 - 10}px) scaleX(${seed % 2 ? 1 : -1})` }} /></div> : null}
      <Titik x={120 + r("tx") * 900} y={r("ty") > 0.5 ? 26 : 920} c={gelap ? "rgba(255,255,255,.4)" : undefined} /><Titik x={1640} y={820} c={gelap ? "rgba(255,255,255,.4)" : undefined} />
      <Pita x={90 + r("a") * 120} y={56 + r("b") * 60} rot={-22 + r("c") * 44} c={pc} /><Pita x={1480 + r("d") * 260} y={1000 + r("e") * 40} rot={-16 + r("f") * 32} c={pc} /><Pita x={260 + r("g") * 300} y={1018} rot={-14 + r("i") * 28} c={pc} />
      <div style={{ position: "absolute", left: seed % 2 ? 0 : undefined, right: seed % 2 ? undefined : 0, top: 300 + r("j") * 380, width: 34, height: 124, backgroundImage: `linear-gradient(90deg,${gelap ? "#fff" : K.dakwat} 62%,transparent 62%)`, backgroundSize: "8.5px 100%" }} />
      {[0, 1, 2, 3].map((i) => <Silang key={i} x={120 + r(`sx${i}`) * 1680 + gegar(t, `s${i}`, 2)} y={(i % 2 ? 70 : 940) + r(`sy${i}`) * 80} s={15 + r(`ss${i}`) * 12} c={garis} />)}
      {children}
    </AbsoluteFill>
  );
};
export const LabelTV: React.FC = () => (
  <div style={{ position: "absolute", right: 44, top: 36, display: "flex", alignItems: "center", gap: 14, background: K.dakwat, color: "#fff", borderRadius: 14, padding: "10px 20px 10px 14px", fontFamily: FONT, fontWeight: 800, fontSize: 25, letterSpacing: 0.4 }}>
    <Img src={staticFile("icons/logo-sksgp.png")} style={{ width: 40, height: 40, objectFit: "contain" }} />TVPSS SK SRI GUNUNG PULAI
  </div>
);
