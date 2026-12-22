import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, random, Sequence, staticFile } from "remotion";
import { Awan } from "./Babak1";
import { Buih, Bulat, clamp, FONT, Ik, INOUT, K, k, Konfeti, OUT, P, pegas, Petak, ramp, Sepanduk, sin, Sinar, Sub, useT } from "./gaya";
import { Halaman } from "./Halaman";
import { Teks } from "./Teks";
import { Budak, jalan, lambai, Maskot, MURID, sorak, type Jenis, type Pose, type Rupa } from "./Watak";

export const Beradab: React.FC = () => { const t = useT(), a = k(121) - 0.12, b = ramp(t, k(125) - 0.15, k(125) + 0.3, INOUT) - ramp(t, k(125) + 0.8, k(125) + 1.2, INOUT); return (
  <Halaman seed={19} rona={K.lemon}>
    <Bulat x={470} y={570} r={355} at={a} />
    <P x={470} y={590} at={a + 0.05} masuk="bawah" apung={0}><Maskot j="hati" t={t} tinggi={720} p={{ tn: [-64, -60], tk: [-14, 10], miring: 17 * b, mata: b > 0.4 ? "pejam" : "biasa" }} /></P>
    <Petak n="2" x={150} y={210} at={a + 0.25} s={170} c={K.hijau} /><Ik n="tanganhati" x={800} y={870} w={210} at={k(125)} rot={8} />
    <Teks dari={121} x={985} y={540} w={880} saiz={104} s="$Kedua, / jadilah / murid yang / #beradab." />
  </Halaman>); };
export const TuturKata: React.FC = () => { const a = k(126) - 0.1; return (
  <Halaman seed={20} rona={K.langit}>
    <Bulat x={470} y={620} r={345} at={a} c={K.emas} />
    <Sub n="kawan" x={470} y={670} w={500} at={a + 0.08} z={2} />
    <Buih x={385} y={165} at={k(131)} saiz={46} ekor="kanan">Assalamualaikum!</Buih>
    <Buih x={740} y={300} at={k(134)} saiz={42} c={K.lemon} rot={3}>Terima kasih!</Buih>
    <Buih x={185} y={400} at={k(136)} saiz={40} c={K.pudina} ekor="kanan" rot={-5}>Maaf ya</Buih>
    <Buih x={815} y={520} at={k(138)} saiz={40} c={K.pic} rot={4}>Tolong</Buih>
    <Teks dari={126} x={1010} y={555} w={880} saiz={68} s="Di mana pun / kita berada, / jagalah #adab dan / $tutur $kata dengan / setiap insan / di sekeliling kita." />
  </Halaman>); };
/** jalur panjang: kamera bergerak dari satu warga sekolah ke warga seterusnya */
const STESEN: { d: number; s: string; c: string; sub?: string; w?: number; y?: number; ik: string }[] = [
  { d: 142, s: "Sama ada / #guru yang / mendidik,", c: K.emas, sub: "cikgu", w: 330, ik: "epal" },
  { d: 147, s: "^anggota / ^kumpulan / ^pelaksana,", c: K.langit, ik: "folder" },
  { d: 150, s: "#staf #kebersihan / yang menjaga / *keceriaan sekolah,", c: "#7fd6a8", sub: "pakcik", w: 440, ik: "bunga2" },
  { d: 156, s: "!staf / !keselamatan,", c: "#ff9f7a", sub: "pengawal", w: 300, ik: "perisai" },
  { d: 158, s: "$pekerja / $kantin,", c: "#ffb3c4", sub: "kantin", w: 860, y: 640, ik: "kedai" },
  { d: 160, s: "mahupun / #rakan-rakan / kita sendiri.", c: "#b9a8ff", ik: "belon" },
];
export const Warga6: React.FC = () => { const t = useT(), L = 1920; let pos = 0; STESEN.forEach((s, i) => { if (i) pos += ramp(t, k(s.d) - 0.24, k(s.d) + 0.2, INOUT); }); const laju = Math.abs(pos - Math.round(pos)); return (
  <AbsoluteFill style={{ overflow: "hidden", background: K.kertas }}><AbsoluteFill style={{ transform: `translateX(${-pos * L}px) skewX(${laju * -5}deg)` }}>
    {STESEN.map((s, i) => { if (Math.abs(pos - i) > 1.02) return null; const a = i ? k(s.d) - 0.16 : k(s.d) - 0.1; return <div key={i} style={{ position: "absolute", left: i * L, top: 0, width: L + 2, height: 1080, overflow: "hidden" }}>
      <Halaman seed={30 + i} rona={[K.lemon, "#fff", K.pudina, K.pic, "#fff", K.lila][i]}>
        <Bulat x={490} y={590} r={360} at={a} c={s.c} />
        {s.sub ? <Sub n={s.sub} x={490} y={s.y ?? 620} w={s.w!} at={a} z={2} /> : i === 1 ? <><Ik n="kerani" x={490} y={560} w={620} at={a} masuk="bawah" /><Ik n="komputer" x={490} y={850} w={380} at={a + 0.12} masuk="bawah" z={3} /></> : <>{([["kumar", 250], ["aisyah", 490], ["danial", 730]] as const).map(([n, x], q) => <P key={n} x={x} y={630 + (q === 1 ? 20 : 0)} at={a + q * 0.08} masuk="bawah" apung={0} z={q === 1 ? 3 : 2}><Budak r={MURID[n]} seed={n} t={t} tinggi={560} p={sorak(t, 1.3, q / 3)} /></P>)}</>}
        <Ik n={s.ik} x={830} y={250} w={190} at={a + 0.3} rot={10} />
        <Teks dari={s.d} s={s.s} x={1000} y={545} w={890} saiz={i === 2 ? 76 : 100} />
      </Halaman></div>; })}
  </AbsoluteFill></AbsoluteFill>); };
export const Balang: React.FC = () => { const t = useT(), a = k(164) - 0.1, W = ["hati", "hatimerah", "hatihijau", "hatibiru"], n = 22; const penuh = t > k(170); return (
  <Halaman seed={21} rona={K.pic} panel="kanan">
    <Bulat x={1430} y={600} r={370} at={a} c={K.lemon} />
    {new Array(n).fill(0).map((_, i) => { const s = k(165) + i * 0.135, q = t - s; if (q < 0) return null; const kol = i % 5, brs = Math.floor(i / 5), X = 1430 + (kol - 2 + (brs % 2 ? 0.28 : -0.22)) * 88, Y = 880 - brs * 84 - random(`b${i}`) * 14; const y0 = -120, g = 2600, tj = Math.sqrt((2 * (Y - y0)) / g), y = q < tj ? y0 + 0.5 * g * q * q : Y - Math.abs(Math.sin((q - tj) * 14)) * 34 * Math.exp(-(q - tj) * 7); return <Img key={i} src={staticFile(`ik/${W[i % 4]}.webp`)} style={{ position: "absolute", left: X - 62, top: y - 62, width: 124, transform: `rotate(${(random(`r${i}`) - 0.5) * 60}deg)` }} />; })}
    <P x={1430} y={650} at={a + 0.05} masuk="bawah" apung={0} asal="50% 100%"><svg width={620} height={700} viewBox="-310 -350 620 700" style={{ overflow: "visible" }}><path d="M-190-270H190Q262-220 262-140V240Q262 318 184 318H-184Q-262 318-262 240V-140Q-262-220-190-270Z" fill="rgba(190,232,255,.3)" stroke="#fff" strokeWidth={16} /><path d="M-214-120V180" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.8} /><rect x={-206} y={-318} width={412} height={60} rx={20} fill="none" stroke="#fff" strokeWidth={14} />
      <g transform={`translate(0 170) scale(${1.55 * pegas(t, k(170) - 0.1, 9, 170)})`}><path d="M-52-6Q-34-30-16-6M16-6Q34-30 52-6" fill="none" stroke={K.dakwat} strokeWidth={9} strokeLinecap="round" /><path d="M-30 14Q0 60 30 14Z" fill="#7c1420" stroke={K.dakwat} strokeWidth={6} strokeLinejoin="round" /></g></svg></P>
    {penuh ? <Ik n="kilau" x={1760} y={330} w={170} at={k(170)} /> : null}
    <Teks dari={164} x={70} y={545} w={890} saiz={80} s="Setiap daripada / mereka adalah / #penyumbang / kepada / $kebahagiaan / kita di sini." />
  </Halaman>); };
export const HormatM: React.FC = () => { const t = useT(), a = k(174) - 0.12, s = sin(t, 1.5) * (t > k(177) ? 1 : 0.2); return (
  <Halaman seed={22} rona={K.langit}>
    <Bulat x={480} y={560} r={360} at={a} c="#7fb4ff" />
    <P x={255} y={640} at={a + 0.05} masuk="kiri" apung={0}><Maskot j="buku" t={t} tinggi={560} p={{ tn: [82 + 8 * s, 6], tk: [-24, 20], mulut: "buka" }} /></P><P x={700} y={640} at={a + 0.1} masuk="kanan" apung={0}><Maskot j="beg" t={t} tinggi={560} p={{ tk: [-82 - 8 * s, -6], tn: [24, -20], mulut: "buka" }} /></P>
    <Ik n="salam" x={480} y={330 + s * 12} w={330} at={k(177) - 0.1} masuk="hentak" z={3} />
    <Petak n="3" x={150} y={190} at={a + 0.25} s={170} c={K.emas} />
    <Teks dari={174} x={985} y={540} w={900} saiz={90} s="$Ketiga, / budayakan / amalan / ^hormat-menghormati." />
  </Halaman>); };
const sukan = (r: Rupa, baju: string): Rupa => ({ ...r, baju, bawah: "#20242c", kain: false, pinafore: false, panjang: r.rambut === "tudung", rambut: r.rambut === "songkok" ? "pendek" : r.rambut });
export const Sukan: React.FC = () => { const t = useT(), a = k(178) - 0.1, u = (t - a) / 0.8, i = Math.floor(u), f = u - i, ke = i % 2 === 0, bx = ke ? 320 + 410 * f : 730 - 410 * f, by = 905 - Math.sin(f * Math.PI) * 120; const v = (t - a) / 0.95 + 0.3, vi = Math.floor(v), vf = v - vi, kk = vi % 2 === 0, sx = kk ? 1310 + 280 * vf : 1590 - 280 * vf, sy = 560 - Math.sin(vf * Math.PI) * 250; const tendang = (on: boolean, s: number): Pose => ({ kn: s > 0 ? [on ? 58 * Math.max(0, 1 - f * 3) : 4, 0] : [4, 0], kk: s < 0 ? [on ? -58 * Math.max(0, 1 - f * 3) : -4, 0] : [-4, 0], tk: [-46, 20], tn: [46, -20], mulut: "buka", lompat: on ? 0 : 10 * Math.abs(sin(t, 1.6)) }); const pukul = (on: boolean, s: number): Pose => { const q = on ? Math.max(0, 1 - vf * 3) : 0; return { [s > 0 ? "tn" : "tk"]: [s * (128 - 60 * q), s * 12], [s > 0 ? "tk" : "tn"]: [-s * 34, s * 20], mulut: "buka", lompat: 34 * q } as Pose; };
  return (
  <Halaman seed={23} panel="atas" rona={K.langit}>
    <Awan x={1600} y={150} w={220} /><Awan x={60} y={330} w={170} v={-9} />
    <svg style={{ position: "absolute", left: 0, top: 560 }} width={1920} height={520}><path d="M-20 90Q320-30 760 70T1500 40T1960 80V540H-20Z" fill="#5cc08d" stroke="#fff" strokeWidth={8} /><path d="M-20 240H1960V540H-20Z" fill={K.hijauM} /><path d="M-20 246H1960M960 246V540" stroke="#fff" strokeWidth={8} opacity={0.8} /><ellipse cx={960} cy={420} rx={170} ry={70} fill="none" stroke="#fff" strokeWidth={8} opacity={0.8} /></svg>
    <Teks dari={178} x={80} y={215} w={1700} saiz={76} s="Saling *menghormati dan / #bertolak #ansurlah sesama kita," />
    <P x={200} y={740} at={a + 0.05} masuk="bawah" apung={0}><Budak r={sukan(MURID.kumar, "#f4b62c")} seed="k" t={t} tinggi={480} p={tendang(ke, 1)} /></P><P x={850} y={740} at={a + 0.12} masuk="bawah" apung={0}><Budak r={sukan(MURID.adam, "#d22c38")} seed="d" t={t} tinggi={480} p={tendang(!ke, -1)} /></P>
    <Img src={staticFile("ik/bola.webp")} style={{ position: "absolute", left: bx - 52, top: by - 52, width: 104, transform: `rotate(${(ke ? 1 : -1) * f * 400}deg)`, zIndex: 4 }} />
    <P x={1190} y={740} at={a + 0.18} masuk="bawah" apung={0}><Budak r={sukan(MURID.sofia, "#1fa571")} seed="s" t={t} tinggi={480} p={pukul(kk, 1)} raket="n" /></P><P x={1730} y={740} at={a + 0.24} masuk="bawah" apung={0}><Budak r={sukan(MURID.meiling, "#1f4fa3")} seed="l" t={t} tinggi={480} p={pukul(!kk, -1)} raket="k" /></P>
    <svg width={60} height={70} viewBox="-30 -20 60 70" style={{ position: "absolute", left: sx - 30, top: sy - 30, transform: `rotate(${(kk ? 1 : -1) * (vf * 150 - 160)}deg)`, zIndex: 4, overflow: "visible" }}><path d="M-10 0L-26 44H26L10 0Z" fill="#fff" stroke={K.dakwat} strokeWidth={4} strokeLinejoin="round" /><circle r={13} fill={K.merah} stroke={K.dakwat} strokeWidth={4} /></svg>
  </Halaman>); };
export const AmanSelesa: React.FC = () => { const t = useT(), a = k(185) - 0.1, D = [[191, "perisai", "#7fb4ff"], [192, "sofa", K.emas], [194, "pelangi", "#ffb3c4"]] as const; return (
  <Halaman seed={24} panel="atas" rona={K.pudina}>
    <Teks dari={185} x={90} y={210} w={1740} saiz={70} s="agar suasana sekolah kita / sentiasa terasa / ^aman, $selesa dan !harmoni." />
    {D.map(([i, n, c], q) => <React.Fragment key={n}><Bulat x={380 + q * 580} y={690} r={230} at={a + 0.12 + q * 0.16} c="#fff" penuh /><Bulat x={380 + q * 580} y={690} r={230} at={k(i) - 0.12} c={c} penuh />
      {t < k(i) ? <P x={380 + q * 580} y={690} at={a + 0.3 + q * 0.16} masuk="pop" apung={6}><Img src={staticFile(`ik/${n}.webp`)} style={{ width: 300, filter: "grayscale(1) brightness(1.15)", opacity: 0.32, transform: `rotate(${sin(t, 0.7, q / 3) * 7}deg)` }} /></P> : null}<Ik n={n} x={380 + q * 580} y={690} w={370} at={k(i) - 0.05} masuk="hentak" apung={9} /></React.Fragment>)}
    <P x={1660} y={330} at={k(186)} masuk="kanan" apung={5} z={3}><Maskot j="loceng" t={t} tinggi={300} p={lambai(t)} /></P><Ik n="merpati" x={670} y={500} w={170} at={k(189)} masuk="kiri" apung={18} /><Ik n="muzik" x={1290} y={850} w={140} at={k(194) + 0.2} rot={10} />
  </Halaman>); };
export const RumahKedua: React.FC = () => { const a = k(195) - 0.1; return (
  <Halaman seed={25} rona={K.lemon} panel="kanan">
    <Bulat x={1440} y={520} r={360} at={a} c="#ff9f7a" /><Ik n="rumah" x={1440} y={390} w={560} at={a + 0.05} masuk="atas" />
    <Sub n="sapu" x={1430} y={760} w={600} at={k(197)} z={3} /><Ik n="hatimerah" x={1750} y={210} w={140} at={k(199)} apung={14} /><Ik n="hatimerah" seed="h2" x={1660} y={110} w={90} at={k(199) + 0.2} apung={16} />
    <Teks dari={195} x={70} y={545} w={880} saiz={104} s="Bak $rumah / $kedua untuk / kita semua." />
  </Halaman>); };
export const LimaAzam: React.FC = () => { const t = useT(), W = [K.merah, K.emas, "#1f4fa3", "#ee7a2b", K.hijauM]; return (
  <Halaman seed={26} latar="biru" panel="tiada" sinar={[960, 760]}>
    <Teks dari={201} x={110} y={265} w={1500} saiz={84} gelap s="Seterusnya, inilah $lima $azam / murid SK Sri Gunung Pulai / bagi tahun #2027." />
    {W.map((c, i) => <Petak key={i} n={i + 1} x={330 + i * 315} y={i % 2 ? 760 : 690} at={k(203) + i * 0.2} c={c === "#1f4fa3" ? "#7a5cd6" : c} s={235} rot={[-7, 5, -4, 6, -5][i] + sin(t, 0.6, i / 5) * 3} masuk="atas" />)}
    <Ik n="kilau" x={1720} y={330} w={170} at={k(204)} /><P x={1690} y={900} at={k(205)} masuk="bawah" apung={0} z={4}><Maskot j="pensel" t={t} tinggi={330} p={sorak(t)} /></P>
  </Halaman>); };
const Angka: React.FC<{ n: number; at: number; c: string; x?: number }> = ({ n, at, c, x = 1000 }) => <P x={x + 90} y={225} at={at} rot={-5} masuk="hentak" apung={4}><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 230, lineHeight: 1, color: c, WebkitTextStroke: "18px #fff", paintOrder: "stroke fill", filter: "drop-shadow(0 14px 12px rgba(20,24,20,.28))" }}>{n}</div></P>;
export const Azam1: React.FC = () => { const t = useT(), a = k(213) - 0.12; return (
  <Halaman seed={27} rona={K.langit}>
    <Bulat x={480} y={560} r={375} at={a} /><Sub n="kelas" x={480} y={590} w={880} at={a + 0.05} z={2} /><Angka n={1} at={a + 0.1} c={K.merah} />
    <Ik n="mentol" x={180} y={210} w={190} at={k(215)} rot={-10} /><Ik n="buku" x={790} y={920} w={200} at={k(214)} rot={6} z={3} />
    <Teks dari={213} x={1000} y={645} w={890} saiz={82} s="*Satu, / #rajin #belajar / dan sentiasa / $dahagakan / $ilmu." />
    <P x={1690} y={215} at={k(218)} apung={5} rot={6}><div style={{ position: "relative", width: 190 }}><Img src={staticFile("ik/jus.webp")} style={{ width: "100%" }} />{["A", "B", "C", "1", "2"].map((c, i) => { const u = ((t - k(218)) * 0.7 + i / 5) % 1; return <div key={c} style={{ position: "absolute", left: 60 + Math.sin(u * 7 + i) * 46, top: 20 - u * 150, opacity: 1 - u, fontFamily: FONT, fontWeight: 900, fontSize: 52, color: [K.merah, K.biru, K.hijau, "#ee7a2b", "#7a5cd6"][i] }}>{c}</div>; })}</div></P>
  </Halaman>); };
export const Azam2: React.FC = () => { const t = useT(), a = k(220) - 0.12, H = ["Isn", "Sel", "Rab", "Kha", "Jum"]; return (
  <Halaman seed={28} rona={K.pudina} panel="kanan">
    <Angka n={2} at={a + 0.1} c={K.hijau} x={70} />
    <P x={1440} y={330} at={a + 0.05} rot={1.5} masuk="atas" apung={3}><div style={{ background: "#fff", padding: 24, borderRadius: 24, boxShadow: "0 22px 36px rgba(20,24,20,.28)", display: "flex", gap: 14 }}>{H.map((d, i) => { const s = pegas(t, k(223) + i * 0.32, 8, 240); return <div key={d} style={{ width: 142, borderRadius: 14, overflow: "hidden", background: "#f3f2ec", textAlign: "center", fontFamily: FONT }}><div style={{ background: [K.merah, "#ee7a2b", K.hijauM, K.biru, "#7a5cd6"][i], color: "#fff", fontWeight: 800, fontSize: 38, padding: "10px 0" }}>{d}</div><div style={{ height: 164, display: "flex", alignItems: "center", justifyContent: "center" }}><Img src={staticFile("ik/semak.webp")} style={{ width: 128, transform: `scale(${s}) rotate(${(1 - s) * -60}deg)` }} /></div></div>; })}</div></P>
    <div style={{ position: "absolute", left: 990, right: -20, top: 930, height: 180, background: "#5cc08d", borderTop: "10px solid #fff" }} />
    <P x={1240} y={760} at={a + 0.1} masuk="kiri" apung={0}><Maskot j="beg" t={t} tinggi={420} p={{ ...jalan(t, 1.9), mulut: "buka" }} /></P><P x={1650} y={770} at={a + 0.2} masuk="kiri" apung={0}><Budak r={MURID.aisyah} seed="a2" t={t} tinggi={430} p={{ ...jalan(t, 1.9, 0.6), mulut: "buka" }} /></P>
    <Teks dari={220} x={70} y={645} w={900} saiz={84} s="*Dua, / #hadir ke sekolah / $setiap $hari / dengan penuh / *kesungguhan." />
  </Halaman>); };
export const Azam3: React.FC = () => { const a = k(229) - 0.12; return (
  <Halaman seed={29} rona={K.lemon}>
    <Bulat x={480} y={570} r={375} at={a} c="#7fd6a8" /><Sub n="salam" x={480} y={590} w={640} at={a + 0.05} z={2} /><Angka n={3} at={a + 0.1} c={K.biru} />
    <Ik n="tanganhati" x={170} y={230} w={200} at={k(234)} rot={-8} apung={10} /><Ik n="hati" x={830} y={300} w={130} at={k(235)} apung={14} />
    <Teks dari={229} x={1000} y={635} w={890} saiz={86} s="*Tiga, / ^hormat ^warga / ^sekolah dengan / seikhlas $hati." />
  </Halaman>); };
export const Azam4: React.FC = () => { const t = useT(), a = k(236) - 0.12, N = ["kumar", "aisyah", "meiling", "adam"] as const; return (
  <Halaman seed={31} panel="atas" rona={K.lila}>
    <Sinar x={960} y={760} c="#cfc4ff" o={0.45} r={1200} /><Angka n={4} at={a + 0.1} c="#ee7a2b" x={60} />
    <Teks dari={236} x={330} y={245} w={1500} saiz={82} s="*Empat, #sayangi #rakan / tanpa mengira $perbezaan." />
    {N.map((n, i) => <P key={n} x={390 + i * 380} y={740} at={a + 0.08 + i * 0.1} masuk="bawah" apung={0} z={2}><Budak r={MURID[n]} seed={n} t={t} tinggi={590} p={{ tk: [i ? -78 : -140 - 14 * sin(t, 1.6), i ? -6 : -10], tn: [i < 3 ? 78 : 140 + 14 * sin(t, 1.6), i < 3 ? 6 : 10], mulut: i % 2 ? "senyum" : "buka", miring: 4 * sin(t, 0.7), lompat: 8 * Math.abs(sin(t, 0.7)) }} /></P>)}
    {["hatimerah", "hati", "hatibiru"].map((h, i) => <Ik key={h} n={h} x={580 + i * 380} y={470} w={130} at={k(238) + i * 0.16} apung={14} z={3} />)}
  </Halaman>); };
export const Azam5: React.FC = () => { const t = useT(), a = k(242) - 0.12, b = k(249); return (
  <Halaman seed={32} rona={K.pudina}>
    <Bulat x={470} y={570} r={370} at={a} c={K.lemon} /><Sub n="buang_sampah" x={470} y={600} w={660} at={a + 0.05} z={2} /><Angka n={5} at={a + 0.1} c={K.hijau} />
    <Ik n="penyapu" x={160} y={260} w={190} at={k(245)} rot={-6} apung={10} />
    {[["bunga", 130, 930], ["bunga2", 330, 1000], ["bunga", 760, 985], ["rama", 860, 280], ["bunga2", 880, 850]].map(([n, x, y], i) => <Ik key={i} seed={`f${i}`} n={n as string} x={x as number} y={y as number} w={i === 3 ? 140 : 170} at={b + i * 0.13} z={3} apung={i === 3 ? 22 : 4} />)}
    <P x={1700} y={250} at={k(244)} masuk="kanan" apung={0}><Maskot j="tong" t={t} tinggi={290} p={{ ...lambai(t) }} /></P>
    <Teks dari={242} x={1000} y={640} w={880} saiz={78} s="Dan *lima, #jaga / #kebersihan agar / sekolah kita terus / $indah dan $ceria." />
  </Halaman>); };
export const Peganglah: React.FC = () => { const t = useT(), a = k(253) - 0.12, o = ramp(t, k(254) - 0.1, k(254) + 0.35); return (
  <Halaman seed={33} rona={K.pic} panel="kanan">
    <Bulat x={1430} y={570} r={355} at={a} c={K.emas} />
    <P x={1430} y={650} at={a + 0.05} masuk="bawah" apung={0}><Maskot j="buku" t={t} tinggi={640} p={{ tk: [-146, -20], tn: [146, 20], mulut: "buka", miring: 2 * sin(t, 0.8) }} /></P>
    <P x={1430} y={235} at={a + 0.1} masuk="bawah" apung={0} rot={-2} z={4}><div style={{ transform: `scaleX(${0.12 + 0.88 * o})`, background: "#fffdf6", border: "10px solid #fff", boxShadow: "0 18px 28px rgba(20,24,20,.3)", padding: "26px 54px", fontFamily: FONT, fontWeight: 900, fontSize: 82, color: K.hijau, whiteSpace: "nowrap" }}><span style={{ display: "flex", alignItems: "center", gap: 26, height: 100 }}><span style={{ fontSize: 190, height: 130 }}>“</span><Img src={staticFile("ik/hatimerah.webp")} style={{ width: 120 }} /><span style={{ fontSize: 190, height: 130 }}>”</span></span></div></P>
    <Teks dari={253} x={70} y={545} w={880} saiz={104} s="Peganglah / *kata-kata / penuh $makna / ini." />
  </Halaman>); };
export const Senjata: React.FC = () => { const t = useT(), a = k(258) - 0.12, w = (t - a) * 1.05 - 1.9, X = 500, Y = 580, ox = Math.cos(w) * 420, oy = Math.sin(w) * 300, dep = Math.sin(w) > 0, ang = (Math.atan2(Math.cos(w) * 300, -Math.sin(w) * 420) * 180) / Math.PI; const pensel = <div style={{ position: "absolute", left: X + ox, top: Y + oy, width: 250, transform: `translate(-50%,-50%) rotate(${ang - 135}deg) scale(${pegas(t, k(260) - 0.1) * (0.88 + 0.16 * Math.sin(w))})` }}><Img src={staticFile("ik/pensel.webp")} style={{ width: "100%", transform: "rotate(0deg)" }} /></div>; return (
  <Halaman seed={34} latar="biru" panel="tiada" sinar={[X, Y]}>
    {new Array(26).fill(0).map((_, i) => <div key={i} style={{ position: "absolute", left: random(`q${i}`) * 1920, top: random(`w${i}`) * 1080, width: 8, height: 8, borderRadius: 8, background: "#fff", opacity: 0.3 + 0.6 * Math.abs(sin(t, 0.4, random(`e${i}`))) }} />)}
    <svg style={{ position: "absolute", inset: 0 }} width={1920} height={1080}><ellipse cx={X} cy={Y} rx={420} ry={300} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="4 20" strokeLinecap="round" opacity={0.6} /></svg>
    {dep ? null : pensel}
    <P x={X} y={Y} at={a} masuk="putar" apung={6}><Img src={staticFile("ik/dunia.webp")} style={{ width: 540, transform: `scale(${1 + 0.1 * ramp(t, k(268), k(268) + 0.3) * Math.abs(sin(t, 1.2))})` }} /></P>{dep ? pensel : null}
    <Konfeti x={X} y={Y + 60} at={k(269)} n={44} />
    <Teks dari={258} x={1010} y={530} w={880} saiz={70} gelap s="Pendidikan ialah / $senjata $paling / $berkuasa yang boleh / kita gunakan untuk / !mengubah !dunia." />
    <P x={1175} y={905} at={k(262)} rot={-1.5} masuk="kiri" apung={2}><div style={{ background: "#fff", color: K.dakwat, fontFamily: FONT, fontWeight: 800, fontSize: 32, padding: "10px 24px", letterSpacing: 1 }}>NELSON MANDELA</div></P>
  </Halaman>); };
export const Bersama: React.FC = () => { const t = useT(), a = k(270) - 0.12, L: Jenis[] = ["tong", "loceng", "hati", "jam", "buku", "beg", "bintang", "pensel"]; const x0 = interpolate(t, [a, a + 4.2], [-1500, 62], { ...clamp, easing: Easing.out(Easing.quad) }); return (
  <Halaman seed={35} panel="atas" rona={K.pudina}>
    <Teks dari={270} x={90} y={215} w={1500} saiz={88} s="Jadi, ayuh kita mulakan / #langkah #pertama ini $bersama-sama" />
    <div style={{ position: "absolute", left: -20, right: -20, top: 905, height: 220, background: K.hijauM, borderTop: "12px solid #fff" }} />
    {L.map((j, i) => <div key={j} style={{ position: "absolute", left: x0 + i * 205, top: 588 + (i % 2) * 14, zIndex: i % 2 }}><Maskot j={j} t={t + i * 0.17} tinggi={360} p={{ ...jalan(t + i * 0.17, 1.7), mulut: i % 2 ? "senyum" : "buka" }} /></div>)}
    <Ik n="bendera" x={1700} y={480} w={180} at={k(277)} rot={6} /><Ik n="muzik" x={240} y={480} w={110} at={k(273)} apung={16} />
  </Halaman>); };
export const TigaPesan: React.FC = () => { const t = useT(), D = [[278, K.hijau, "gunung"], [282, K.merah, "hatimerah"], [285, K.emas, "senyum2"]] as const, S = ["dengan $azam / yang tinggi,", "~hati yang / terbuka", "dan #senyuman / yang paling / manis."]; const b = D.map(([i], q) => (q ? ramp(t, k(i) - 0.24, k(i) + 0.22, OUT) : 1)), jum = b[0] + b[1] + b[2]; let kiri = 0; return (
  <AbsoluteFill style={{ background: K.hijau, overflow: "hidden" }}>{D.map(([i, c, n], q) => { const w = (1920 * b[q]) / jum, l = kiri; kiri += w; if (b[q] <= 0) return null; return <div key={n} style={{ position: "absolute", left: l, top: 0, width: w + 2, height: 1080, background: c, overflow: "hidden", borderLeft: q ? "14px solid #fff" : undefined }}><div style={{ position: "absolute", left: w / 2 - 320, top: 0, width: 640, height: 1080 }}>
    <Sinar x={320} y={400} c="rgba(255,255,255,.16)" o={1} r={1300} /><Ik n={n} x={315} y={400} w={430} at={k(i) - 0.1} apung={10} />{q === 0 ? <Ik n="bendera" x={372} y={215} w={150} at={k(281)} rot={4} apung={2} /> : null}{q === 1 ? [0, 1, 2, 3, 4].map((z) => { const u = ((t - k(284)) * 0.6 + z / 5) % 1; return t > k(284) ? <Img key={z} src={staticFile("ik/hatimerah.webp")} style={{ position: "absolute", left: 270 + Math.sin(z * 9) * 210, top: 420 - u * 380, width: 86, opacity: 1 - u }} /> : null; }) : null}
    <Teks dari={i} s={S[q]} x={35} y={800} w={570} saiz={66} gelap={q !== 2} rata="center" /></div></div>; })}</AbsoluteFill>); };
export const KembaliSekolah: React.FC = () => { const t = useT(), a = k(290) - 0.12; return (
  <Halaman seed={36} latar="hijau" panel="tiada" sinar={[960, 620]}>
    <Ik n="sekolah" x={960} y={690} w={640} at={a} masuk="bawah" apung={2} />
    <P x={400} y={760} at={a + 0.1} masuk="kiri" apung={0}><Budak r={MURID.danial} seed="z1" t={t} tinggi={560} p={sorak(t, 1.7)} /></P><P x={1520} y={760} at={a + 0.15} masuk="kanan" apung={0}><Budak r={MURID.sofia} seed="z2" t={t} tinggi={560} p={sorak(t, 1.7, 0.5)} /></P>
    <Sepanduk x={960} y={215} at={k(290) - 0.08} rot={-2} c="#fff" warna={K.hijau} saiz={118}>SELAMAT KEMBALI</Sepanduk><Sepanduk x={960} y={390} at={k(292) - 0.08} rot={2} c={K.merah} saiz={104}>KE SEKOLAH!</Sepanduk>
    <Konfeti x={300} y={1040} at={k(293)} n={48} kuat={1.35} seed="k1" /><Konfeti x={1620} y={1040} at={k(293) + 0.08} n={48} kuat={1.35} seed="k2" />
  </Halaman>); };
export const Puncak: React.FC = () => { const t = useT(), a = k(294) - 0.12, z = ramp(t, a, a + 2.2, Easing.out(Easing.quad)); return (
  <Halaman seed={37} panel="atas" rona={K.langit}>
    <Sinar x={1320} y={330} c={K.lemon} o={0.7} r={1300} /><Awan x={960} y={130} w={230} /><Awan x={1600} y={420} w={240} v={-12} />
    <svg style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - z) * 260}px)`, filter: "drop-shadow(0 -8px 14px rgba(20,24,20,.22))" }} width={1920} height={1080}><path d="M560 1400L1000 760L1090 800L1320 420L1560 790L1640 740L2140 1400Z" fill="#159063" stroke="#fff" strokeWidth={12} strokeLinejoin="round" /><path d="M1320 420L1224 578L1276 556L1318 604L1366 552L1424 580Z" fill="#fff" /><path d="M-60 1140Q400 830 960 990T1980 930V1200H-60Z" fill={K.hijau} stroke="#fff" strokeWidth={10} /></svg>
    <div style={{ position: "absolute", left: 1320, top: 440 + (1 - z) * 260, transform: "translate(-50%,-100%)", zIndex: 3 }}><Maskot j="pensel" t={t} tinggi={330} bayang={false} p={{ ...sorak(t, 1.6), lompat: 20 * Math.abs(sin(t, 0.9)) }} /></div>
    <Ik n="bendera" x={1500} y={330} w={210} at={k(297)} masuk="atas" rot={6} apung={3} /><Ik n="piala" x={1090} y={520} w={200} at={k(298)} rot={-8} />
    <Teks dari={294} x={80} y={420} w={820} saiz={104} s="Jumpa anda / di $Puncak / $Kejayaan!" /><Konfeti x={1320} y={400} at={k(298) + 0.1} n={50} />
  </Halaman>); };
export const Penutup: React.FC<{ mula: number }> = ({ mula }) => { const t = useT(); return (
  <AbsoluteFill style={{ backgroundColor: "#04110d" }}><Sequence from={Math.round(mula * 30)}><OffthreadVideo src={staticFile("video/logo-outro.mp4")} muted style={{ width: 1920, height: 1080, transform: "translateY(-92px)" }} /></Sequence>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 446, background: "linear-gradient(transparent, #04110d 19%)" }} />
    <Sepanduk x={960} y={862} at={k(302) - 0.1} rot={-1.5} c="#fff" warna={K.hijau} saiz={66} masuk="bawah">TVPSS SK SRI GUNUNG PULAI</Sepanduk>
    <Teks dari={299} x={460} y={758} w={1000} saiz={46} gelap rata="center" s="Dibawakan khas oleh" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 955, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: K.emas, opacity: ramp(t, k(304), k(304) + 0.4), letterSpacing: 0.5 }}>TVPSS • Langkah Sederap Menggapai Kecemerlangan</div>
  </AbsoluteFill>); };
