import React from "react";
import { random } from "remotion";
import { K, sin } from "./gaya";

const R = Math.PI / 180;
/** sudut: 0 = ke bawah, + = ke kanan. [pangkal, tambahan di siku/lutut] */
export type Sudut = [number, number];
const hujung = (x: number, y: number, [a, b]: Sudut, l1: number, l2: number) => { const x1 = x + Math.sin(a * R) * l1, y1 = y + Math.cos(a * R) * l1; return { x1, y1, x2: x1 + Math.sin((a + b) * R) * l2, y2: y1 + Math.cos((a + b) * R) * l2, r: a + b }; };
export type Pose = { tk?: Sudut; tn?: Sudut; kk?: Sudut; kn?: Sudut; mulut?: "senyum" | "buka" | "o"; mata?: "biasa" | "pejam"; pandang?: [number, number]; miring?: number; lompat?: number };
/** kitaran berjalan/berlari */
export const jalan = (t: number, laju = 1.6, luas = 1): Pose => { const s = sin(t, laju), c = sin(t, laju, 0.25); return { kk: [30 * s * luas, -Math.max(0, c) * 46 * luas], kn: [-30 * s * luas, -Math.max(0, -c) * 46 * luas], tk: [-30 - 26 * s * luas, 34], tn: [30 - 26 * s * luas, 34], lompat: Math.abs(c) * 12 * luas, miring: 2.5 * s }; };
export const sorak = (t: number, f = 1.5, p = 0): Pose => { const j = Math.abs(sin(t, f / 2, p)); return { tk: [-150 - 12 * sin(t, f, p), -14], tn: [150 + 12 * sin(t, f, p), 14], kk: [-10 - 14 * j, 12 * j], kn: [10 + 14 * j, -12 * j], lompat: 62 * j, mulut: "buka" }; };
export const lambai = (t: number, p = 0): Pose => ({ tn: [138 + 20 * sin(t, 1.7, p), 18 + 18 * sin(t, 1.7, p)], tk: [-26, 30], mulut: "buka", miring: 2 * sin(t, 0.8, p) });
const kelip = (t: number, seed: string) => { const g = (t + random(seed) * 3) % 2.9; return g < 0.13 ? 0.1 : 1; };

const Muka: React.FC<{ x?: number; y?: number; s?: number; t: number; seed: string; p: Pose; c?: string; pipi?: string }> = ({ x = 0, y = 0, s = 1, t, seed, p, c = "#16181a", pipi = "#ff7d8f" }) => {
  const b = p.mata === "pejam" ? 0.1 : kelip(t, seed), [px, py] = p.pandang ?? [sin(t, 0.13, random(seed)) * 3, 0];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-30, 30].map((ex) => p.mata === "pejam" ? <path key={ex} d={`M${ex - 14} 3Q${ex} -14 ${ex + 14} 3`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" /> : (
        <g key={ex} transform={`translate(${ex} 0) scale(1 ${b})`}><ellipse rx={15} ry={19} fill="#fff" /><ellipse cx={px} cy={py + 1} rx={10} ry={13} fill={c} /><circle cx={px + 4} cy={py - 5} r={4} fill="#fff" /></g>))}
      <ellipse cx={-50} cy={24} rx={12} ry={8} fill={pipi} opacity={0.6} /><ellipse cx={50} cy={24} rx={12} ry={8} fill={pipi} opacity={0.6} />
      {p.mulut === "buka" ? <g><path d="M-20 22Q0 18 20 22Q20 50 0 50Q-20 50-20 22Z" fill="#7c1420" /><path d="M-12 42Q0 34 12 42Q8 50 0 50Q-8 50-12 42Z" fill="#ff7d8f" /></g> : p.mulut === "o" ? <ellipse cy={33} rx={9} ry={11} fill="#7c1420" /> : <path d="M-17 25Q0 44 17 25" fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};
export const Penapis: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}><defs>
    <filter id="pelekat" x="-12%" y="-12%" width="124%" height="126%"><feMorphology in="SourceAlpha" operator="dilate" radius={7} result="d" /><feGaussianBlur in="d" stdDeviation={0.8} result="d2" /><feFlood floodColor="#fff" /><feComposite in2="d2" operator="in" result="p" /><feOffset in="d2" dy={9} result="o" /><feFlood floodColor="#141814" floodOpacity={0.2} /><feComposite in2="o" operator="in" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="p" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    {([["gKuning", "#ffd65a", "#f0a51c"], ["gMerah", "#f4525d", "#c21f2c"], ["gHijau", "#32bd86", "#0d7a55"], ["gBiru", "#4d8df0", "#1f4fa3"], ["gJingga", "#ffa24d", "#ee6a1c"], ["gPink", "#ff9db2", "#ee5b7c"]] as const).map(([i, a, b]) => <linearGradient key={i} id={i} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>)}
  </defs></svg>
);
export type Jenis = "pensel" | "jam" | "buku" | "bintang" | "hati" | "beg" | "tong" | "loceng";
const BINTANG = "M0-128Q10-124 18-104L40-52Q46-42 58-41L112-36Q136-32 122-12L80 26Q72 36 74 48L88 104Q90 128 68 118L14 88Q0 82-14 88L-68 118Q-90 128-88 104L-74 48Q-72 36-80 26L-122-12Q-136-32-112-36L-58-41Q-46-42-40-52L-18-104Q-10-124 0-128Z";
const BADAN: Record<Jenis, { lebar: number; ty: number; kx: number; ky: number; muka: [number, number, number]; g: (t: number, p: Pose) => React.ReactNode }> = {
  pensel: { lebar: 56, ty: 0, kx: 26, ky: 128, muka: [0, -6, 0.88], g: () => <><path d="M-56-86L0-196L56-86Z" fill="#ffdfb3" /><path d="M-19-158L0-196L19-158Q0-148-19-158Z" fill="#2b2b2b" /><path d="M-56-88Q-37-70-19-88Q0-70 19-88Q37-70 56-88V78H-56Z" fill="url(#gKuning)" /><path d="M-19-86V78M19-86V78" stroke="#d98f12" strokeWidth={4} opacity={0.35} /><rect x={-60} y={74} width={120} height={28} fill="#b9c2c9" /><path d="M-60 84H60M-60 93H60" stroke="#8c979f" strokeWidth={3} /><path d="M-56 102H56V118Q56 136 38 136H-38Q-56 136-56 118Z" fill="url(#gPink)" /></> },
  jam: { lebar: 104, ty: 6, kx: 50, ky: 96, muka: [0, -2, 0.98], g: (t) => <><g transform={`rotate(${sin(t, 3) * 2})`}><path d="M-98-70A46 46 0 0 1-30-118Z" fill="url(#gKuning)" /><path d="M98-70A46 46 0 0 0 30-118Z" fill="url(#gKuning)" /><rect x={-7} y={-140} width={14} height={34} rx={6} fill="#8c979f" /><circle cy={-140} r={12} fill="#b9c2c9" /></g><circle r={108} fill="url(#gMerah)" /><circle r={86} fill="#fffaf0" />{new Array(12).fill(0).map((_, i) => <rect key={i} x={-3} y={-80} width={6} height={i % 3 ? 9 : 15} rx={3} fill={i % 3 ? "#c9c3b4" : K.dakwat} transform={`rotate(${i * 30})`} />)}</> },
  buku: { lebar: 88, ty: 4, kx: 42, ky: 112, muka: [8, -10, 1], g: () => <><path d="M-80-116H84V120H-80Z" fill="#fffdf4" /><path d="M76-108V112M69-108V112" stroke="#d8d2c0" strokeWidth={3} /><rect x={-92} y={-124} width={166} height={248} rx={14} fill="url(#gBiru)" /><rect x={-92} y={-124} width={28} height={248} rx={12} fill="#173f86" /><rect x={-40} y={-104} width={92} height={36} rx={7} fill="#fffaf0" /><path d="M-26-86H38" stroke={K.biru} strokeWidth={7} strokeLinecap="round" /></> },
  bintang: { lebar: 92, ty: 4, kx: 40, ky: 92, muka: [0, 0, 0.92], g: () => <><path d={BINTANG} fill="url(#gKuning)" stroke="#ffe796" strokeWidth={6} /></> },
  hati: { lebar: 108, ty: 0, kx: 32, ky: 92, muka: [0, -14, 1], g: () => <><path d="M0 120C-60 76-126 28-126-40C-126-94-84-116-54-112C-26-108-8-88 0-68C8-88 26-108 54-112C84-116 126-94 126-40C126 28 60 76 0 120Z" fill="url(#gMerah)" /><path d="M-92-62Q-84-88-56-90" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} /></> },
  beg: { lebar: 96, ty: 0, kx: 46, ky: 118, muka: [0, -34, 1], g: () => <><path d="M-34-122Q-34-160 0-160Q34-160 34-122" fill="none" stroke="#0a4d37" strokeWidth={15} /><path d="M-104 122V-50Q-104-128-26-128H26Q104-128 104-50V122Q104 134 92 134H-92Q-104 134-104 122Z" fill="url(#gHijau)" /><path d="M-78-66Q-60-104-14-104H14Q60-104 78-66" fill="none" stroke="#0a4d37" strokeWidth={6} strokeDasharray="10 7" opacity={0.6} /><rect x={-72} y={30} width={144} height={84} rx={18} fill="#0d7a55" stroke="#0a4d37" strokeWidth={5} /><path d="M-72 58H72" stroke="#0a4d37" strokeWidth={6} /><rect x={-8} y={52} width={16} height={26} rx={6} fill={K.emas} /></> },
  tong: { lebar: 88, ty: 0, kx: 42, ky: 116, muka: [0, 6, 1], g: (t) => <><g transform={`rotate(${-14 - 10 * Math.max(0, sin(t, 1.2))} -92 -92)`}><rect x={-102} y={-116} width={204} height={28} rx={12} fill="#0a4d37" /><rect x={-26} y={-134} width={52} height={20} rx={9} fill="none" stroke="#0a4d37" strokeWidth={9} /></g><path d="M-94-84H94L78 112Q77 128 62 128H-62Q-77 128-78 112Z" fill="url(#gHijau)" /><path d="M-56-62L-50 104M56-62L50 104" stroke="#0a4d37" strokeWidth={6} opacity={0.35} strokeLinecap="round" /></> },
  loceng: { lebar: 100, ty: 10, kx: 40, ky: 92, muka: [0, -10, 0.98], g: () => <><circle cy={-130} r={16} fill="none" stroke="#c98411" strokeWidth={10} /><path d="M-110 74Q-84 40-84-20Q-84-116 0-116Q84-116 84-20Q84 40 110 74Q112 92 94 92H-94Q-112 92-110 74Z" fill="url(#gKuning)" /><path d="M-104 70H104" stroke="#d98f12" strokeWidth={6} opacity={0.5} /></> },
};
/** maskot: objek sekolah dengan muka, tangan dan kaki getah */
export const Maskot: React.FC<{ j: Jenis; t: number; p?: Pose; tinggi: number; balik?: boolean; bayang?: boolean; pegang?: React.ReactNode }> = ({ j, t, p = {}, tinggi, balik, bayang = true, pegang }) => {
  const B = BADAN[j], naf = 1 + 0.018 * sin(t, 0.9, random(j)), L = "#1c1f1d";
  const tk = hujung(-B.lebar + 8, B.ty, p.tk ?? [-34 + 4 * sin(t, 0.9), 26], 52, 48), tn = hujung(B.lebar - 8, B.ty, p.tn ?? [34 - 4 * sin(t, 0.9), -26], 52, 48);
  const kk = hujung(-B.kx, B.ky, p.kk ?? [-4, 2], 40, 38), kn = hujung(B.kx, B.ky, p.kn ?? [4, -2], 40, 38);
  const garis = (x: number, y: number, h: ReturnType<typeof hujung>, w: number) => <path d={`M${x} ${y}Q${h.x1} ${h.y1} ${h.x2} ${h.y2}`} fill="none" stroke={L} strokeWidth={w} strokeLinecap="round" />;
  const tapak = (h: ReturnType<typeof hujung>, s: number) => <g transform={`translate(${h.x2} ${h.y2}) rotate(${-h.r * 0.7}) scale(${s} 1)`}><path d="M-14-12Q6-16 20-2Q34 4 34 14H-16Q-20 0-14-12Z" fill={K.merah} /><rect x={-17} y={11} width={52} height={8} rx={4} fill="#fff" /></g>;
  const tangan = (h: ReturnType<typeof hujung>) => <g transform={`translate(${h.x2} ${h.y2})`}><circle r={18} fill="#fff" stroke={L} strokeWidth={5} /></g>;
  return (
    <div style={{ position: "relative", width: tinggi * 0.92, height: tinggi }}>
      {bayang ? <div style={{ position: "absolute", left: "22%", right: "22%", bottom: -tinggi * 0.012, height: tinggi * 0.05, borderRadius: "50%", background: "rgba(20,24,20,.22)", transform: `scaleX(${1 - (p.lompat ?? 0) / 160})` }} /> : null}
      <svg viewBox="-212 -218 424 462" width="100%" height="100%" style={{ overflow: "visible", position: "absolute", inset: 0, transform: `translateY(${-((p.lompat ?? 0) * tinggi) / 462}px) rotate(${p.miring ?? 0}deg) scaleX(${balik ? -1 : 1})`, transformOrigin: "50% 95%" }}>
        <g filter="url(#pelekat)">{garis(-B.kx, B.ky, kk, 15)}{garis(B.kx, B.ky, kn, 15)}{tapak(kk, -1)}{tapak(kn, 1)}
          <g transform={`translate(0 ${(1 - naf) * -60}) scale(${2 - naf} ${naf})`}>{B.g(t, p)}<Muka x={B.muka[0]} y={B.muka[1]} s={B.muka[2]} t={t} seed={j} p={p} /></g>
          {garis(-B.lebar + 8, B.ty, tk, 14)}{garis(B.lebar - 8, B.ty, tn, 14)}{tangan(tk)}{pegang ? <g transform={`translate(${tn.x2} ${tn.y2})`}>{pegang}</g> : null}{tangan(tn)}</g>
      </svg>
    </div>
  );
};
export type Rupa = { kulit: string; rambut: "pendek" | "tudung" | "tocang" | "kerinting" | "songkok"; baju: string; bawah: string; kain?: boolean; pinafore?: boolean; panjang?: boolean };
export const MURID: Record<"adam" | "aisyah" | "meiling" | "kumar" | "sofia" | "danial", Rupa> = {
  adam: { kulit: "#d99f6c", rambut: "songkok", baju: "#fdfdfb", bawah: "#1c2f63" },
  aisyah: { kulit: "#dca676", rambut: "tudung", baju: "#fdfdfb", bawah: "#1c2f63", kain: true, panjang: true },
  meiling: { kulit: "#f5cfa8", rambut: "tocang", baju: "#fdfdfb", bawah: "#1c2f63", pinafore: true },
  kumar: { kulit: "#8d5a3a", rambut: "kerinting", baju: "#fdfdfb", bawah: "#1c2f63" },
  sofia: { kulit: "#c98c5d", rambut: "tudung", baju: "#fdfdfb", bawah: "#1c2f63", panjang: true },
  danial: { kulit: "#e3b083", rambut: "pendek", baju: "#fdfdfb", bawah: "#1c2f63" },
};
/** watak murid (badan kecil, kepala besar) */
export const Budak: React.FC<{ r: Rupa; t: number; p?: Pose; tinggi: number; balik?: boolean; seed?: string; raket?: "k" | "n" }> = ({ r, t, p = {}, tinggi, balik, seed = "b", raket }) => {
  const tk = hujung(-46, -104, p.tk ?? [-14 + 3 * sin(t, 0.8), 10], 48, 44), tn = hujung(46, -104, p.tn ?? [14 - 3 * sin(t, 0.8), -10], 48, 44), kk = hujung(-22, 6, p.kk ?? [-2, 0], 50, 48), kn = hujung(22, 6, p.kn ?? [2, 0], 50, 48);
  const naf = 1 + 0.012 * sin(t, 0.9, random(seed)), H = "#20160f";
  const angg = (x: number, y: number, h: ReturnType<typeof hujung>, w: number, kain: string, had: number) => { const d = `M${x} ${y}Q${h.x1} ${h.y1} ${h.x2} ${h.y2}`; return <><path d={d} fill="none" stroke={r.kulit} strokeWidth={w} strokeLinecap="round" /><path d={d} pathLength={1} fill="none" stroke={kain} strokeWidth={w + 5} strokeLinecap={had > 0.9 ? "round" : "butt"} strokeDasharray={`${had} 2`} />{had > 0 ? <circle cx={x} cy={y} r={(w + 5) / 2} fill={kain} /> : null}</>; };
  const kasut = (h: ReturnType<typeof hujung>, s: number) => <g transform={`translate(${h.x2} ${h.y2}) rotate(${-h.r * 0.8}) scale(${s} 1)`}><path d="M-15-9Q2-14 16-2Q31 3 31 13H-17Q-20 0-15-9Z" fill="#1d1f22" /><rect x={-18} y={10} width={50} height={6} rx={3} fill="#e9e9e4" /></g>;
  return (
    <div style={{ position: "relative", width: tinggi * 0.72, height: tinggi }}>
      <div style={{ position: "absolute", left: "20%", right: "20%", bottom: -tinggi * 0.012, height: tinggi * 0.045, borderRadius: "50%", background: "rgba(20,24,20,.22)", transform: `scaleX(${1 - (p.lompat ?? 0) / 160})` }} />
      <svg viewBox="-155 -302 310 430" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible", transform: `translateY(${-((p.lompat ?? 0) * tinggi) / 430}px) rotate(${p.miring ?? 0}deg) scaleX(${balik ? -1 : 1})`, transformOrigin: "50% 95%" }}>
        <g filter="url(#pelekat)">
          {r.rambut === "tocang" ? <>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 72} -222) rotate(${s * (-18 + 6 * sin(t, 1.1))})`}><ellipse cx={s * 14} cy={34} rx={20} ry={44} fill={H} /><circle r={11} fill={K.merah} /></g>)}</> : null}
          {angg(-22, 6, kk, 27, r.pinafore ? "#fff" : r.bawah, r.pinafore ? 0 : 1)}{angg(22, 6, kn, 27, r.pinafore ? "#fff" : r.bawah, r.pinafore ? 0 : 1)}{kasut(kk, -1)}{kasut(kn, 1)}
          {r.kain ? <path d={`M-46-20L-58 86Q0 98 58 86L46-20Z`} fill={r.bawah} /> : null}
          <g transform={`scale(1 ${naf})`}>
            <path d={r.kain ? "M-50-116Q0-136 50-116L56 30Q0 42-56 30Z" : "M-50-116Q0-136 50-116L48 14Q0 22-48 14Z"} fill={r.baju} stroke="#d3d8d2" strokeWidth={3} />
            {r.pinafore ? <path d="M-34-122L-30-64H30L34-122L50-60L64 52Q0 66-64 52L-50-60Z" fill={r.bawah} /> : null}
            {!r.kain && !r.pinafore ? <><path d="M-48 2H48V16Q0 24-48 16Z" fill={r.bawah} /><path d="M0-122V2" stroke="#d9d9d2" strokeWidth={3} /></> : null}
            {r.rambut !== "tudung" ? <path d="M-22-124L0-98L22-124" fill={r.baju} stroke="#d4d4cc" strokeWidth={4} strokeLinejoin="round" /> : null}
            {r.rambut === "tudung" ? <><path d="M-88-200Q-92-298 0-298Q92-298 88-200Q90-140 62-118Q30-70 0-66Q-30-70-62-118Q-90-140-88-200Z" fill="#fbfbf8" stroke="#d3d8d2" strokeWidth={3.5} /><path d="M-62-118Q0-86 62-118" fill="none" stroke="#dcdcd6" strokeWidth={5} /><ellipse cy={-204} rx={66} ry={66} fill={r.kulit} /></> : <>
              <circle cx={-78} cy={-202} r={14} fill={r.kulit} /><circle cx={78} cy={-202} r={14} fill={r.kulit} /><ellipse cy={-206} rx={80} ry={78} fill={r.kulit} />
              {r.rambut === "pendek" ? <path d="M-84-212Q-92-296 0-298Q92-296 84-212Q74-244 52-252Q10-240-26-254Q-66-248-84-212Z" fill={H} /> : null}
              {r.rambut === "tocang" ? <path d="M-84-206Q-94-296 0-298Q94-296 84-206Q78-236 58-246Q30-232 0-246Q-30-232-58-246Q-78-236-84-206Z" fill={H} /> : null}
              {r.rambut === "kerinting" ? <g fill="#17100b">{[-72, -46, -16, 16, 46, 72].map((x, i) => <circle key={x} cx={x} cy={[-242, -270, -284, -284, -270, -242][i]} r={26} />)}<path d="M-82-222Q-70-276 0-280Q70-276 82-222Q60-250 0-252Q-60-250-82-222Z" /></g> : null}
              {r.rambut === "songkok" ? <><path d="M-82-214Q-84-250-70-258H70Q84-250 82-214Q60-236 0-236Q-60-236-82-214Z" fill={H} /><path d="M-76-242Q-74-306-60-312Q0-322 60-312Q74-306 76-242Q0-262-76-242Z" fill="#15171a" /></> : null}</>}
            <Muka y={-206} s={0.92} t={t} seed={seed} p={p} />
          </g>
          {raket ? (() => { const h = raket === "k" ? tk : tn, a = (Math.atan2(h.y2 - h.y1, h.x2 - h.x1) * 180) / Math.PI + 90; return <g transform={`translate(${h.x2} ${h.y2}) rotate(${a})`}><path d="M0 14V-52" stroke={K.dakwat} strokeWidth={8} strokeLinecap="round" /><ellipse cy={-88} rx={27} ry={37} fill="#fffef8" stroke={K.merah} strokeWidth={8} /><path d="M-22-88H22M-18-104H18M-18-72H18M0-120V-56M-11-116V-60M11-116V-60" stroke="#c9cdc6" strokeWidth={2.2} /></g>; })() : null}
          {angg(-46, -104, tk, 20, r.baju, r.panjang ? 0.86 : 0.45)}{angg(46, -104, tn, 20, r.baju, r.panjang ? 0.86 : 0.45)}<circle cx={tk.x2} cy={tk.y2} r={13} fill={r.kulit} /><circle cx={tn.x2} cy={tn.y2} r={13} fill={r.kulit} />
        </g>
      </svg>
    </div>
  );
};
