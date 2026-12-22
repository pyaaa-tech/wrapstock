import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, random, Sequence, staticFile } from "remotion";
import { Bulat, clamp, Coret, FONT, Foto, gegar, Ik, INOUT, K, k, Konfeti, LOCENG, P, pegas, Petak, ramp, Sepanduk, sin, Sinar, useT } from "./gaya";
import { Halaman } from "./Halaman";
import { Teks } from "./Teks";
import { Budak, jalan, lambai, Maskot, MURID, sorak, type Pose } from "./Watak";

export const Intro: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#04110d" }}><Sequence durationInFrames={175}><OffthreadVideo src={staticFile("video/logo-intro.mp4")} playbackRate={1.68} muted style={{ width: 1920, height: 1080 }} /></Sequence></AbsoluteFill>
);
export const Salam1: React.FC = () => { const t = useT(), a = 4.85; return (
  <Halaman seed={1} rona={K.pudina}>
    <Bulat x={470} y={560} r={345} at={a + 0.05} />
    <Ik n="sekolah" x={215} y={300} w={230} at={k(3)} rot={-8} /><Ik n="buku" x={770} y={860} w={215} at={k(4)} rot={8} /><Ik n="kilau" x={745} y={300} w={150} at={k(6)} rot={6} />
    <P x={470} y={575} at={a + 0.15} masuk="bawah" apung={0} z={2}><Maskot j="pensel" t={t} tinggi={760} p={lambai(t)} /></P>
    <Teks dari={0} x={985} y={545} w={880} saiz={98} s="$Selamat $kembali / ke *sekolah, / murid-murid yang #dikasihi," />
  </Halaman>); };
export const Warga: React.FC = () => (
  <Halaman seed={2} panel="kanan" rona={K.lemon}>
    <Foto src="01-pagar" x={1325} y={560} w={960} h={610} at={k(7) - 0.05} rot={2.2} label="PINTU PAGAR SEKOLAH" fokus={[0.72, 0.36, 1.72]} ke={[0.7, 0.56, 1.9]} tempoh={3.4} />
    <Ik n="tepuk" x={760} y={880} w={200} at={k(11)} rot={-8} />
    <Teks dari={7} x={70} y={520} w={720} saiz={92} s="warga / #Sekolah / #Kebangsaan / $Sri $Gunung / $Pulai." />
    <Coret at={k(12) + 0.3} d="M80 800Q230 770 330 800T560 790" w={11} />
  </Halaman>);
const Kalendar: React.FC<{ x: number; y: number; at: number; buka: number }> = ({ x, y, at, buka }) => { const t = useT(), q = ramp(t, buka, buka + 0.55, Easing.in(Easing.cubic)); const muka = (n: string, c: string) => <div style={{ position: "absolute", inset: "96px 0 0 0", background: "#fffdf6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 196, letterSpacing: -8, color: c, borderRadius: "0 0 22px 22px" }}>{n}</div>; return (
  <P x={x} y={y} at={at} rot={-4} masuk="atas" apung={4}><div style={{ position: "relative", width: 590, height: 430, borderRadius: 24, background: K.merah, boxShadow: "0 26px 40px rgba(0,0,0,.3)" }}>
    <div style={{ height: 96, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 46, letterSpacing: 10 }}>TAHUN</div>{muka("2027", K.hijau)}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "80% 0%", transform: `translate(${q * 260}px, ${q * 900}px) rotate(${q * 46}deg)`, opacity: q >= 1 ? 0 : 1 }}>{muka("2026", "#8b918b")}</div>
    {[110, 480].map((lx) => <div key={lx} style={{ position: "absolute", left: lx, top: -34, width: 22, height: 74, borderRadius: 12, background: "#dfe4e0", boxShadow: "inset -5px 0 0 #aab1ab" }} />)}
  </div></P>); };
export const TahunBaharu: React.FC = () => (
  <Halaman seed={3} latar="hijau" panel="tiada" sinar={[960, 560]}>
    <Kalendar x={470} y={560} at={k(13) - 0.12} buka={k(14)} />
    <Sepanduk x={1290} y={420} at={k(13) - 0.08} rot={-4} c="#fff" warna={K.dakwat} bawah={K.emas} saiz={106}>TAHUN BAHARU,</Sepanduk>
    <Sepanduk x={1290} y={660} at={k(15) - 0.08} rot={3} c={K.merah} saiz={88}>SEMANGAT BAHARU!</Sepanduk>
    <Ik n="api" x={1770} y={900} w={210} at={k(16)} rot={8} /><Ik n="roket" x={900} y={890} w={230} at={k(15) + 0.2} rot={-6} apung={14} />
    <Konfeti x={960} y={980} at={k(16) - 0.05} n={60} kuat={1.25} />
  </Halaman>);
const Bukit: React.FC<{ y: number; c: string; f?: number }> = ({ y, c, f = 0 }) => <svg style={{ position: "absolute", left: 0, top: y, overflow: "visible", filter: "drop-shadow(0 -8px 10px rgba(20,24,20,.2))" }} width={1920} height={600}><path fill={c} stroke="#fff" strokeWidth={8} d={`M-60 ${150 + f}Q240 ${-60 + f} 620 ${110 - f}T1240 ${70 + f}T1980 ${90 - f}V700H-60Z`} /></svg>;
export const Awan: React.FC<{ x: number; y: number; w: number; v?: number }> = ({ x, y, w, v = 14 }) => { const t = useT(); return <Img src={staticFile("ik/awan.webp")} style={{ position: "absolute", left: x + ((t * v) % 60), top: y, width: w, filter: "drop-shadow(0 8px 8px rgba(20,24,20,.16))" }} />; };
export const Pagi: React.FC = () => { const t = useT(), a = k(17) - 0.15, p = pegas(t, a + 0.05, 14, 60); return (
  <Halaman seed={4} panel="atas" rona={K.langit}>
    <Sinar x={520} y={620 - 270 * p} c={K.lemon} o={0.75} r={1100} n={16} laju={12} />
    <div style={{ position: "absolute", left: 520, top: 760 - 330 * p, transform: `translate(-50%,-50%) rotate(${6 * sin(t, 0.3)}deg)`, width: 520 }}><Img src={staticFile("ik/matahari.webp")} style={{ width: "100%" }} /></div>
    <Awan x={90} y={130} w={250} /><Awan x={735} y={100} w={200} v={-10} /><Bukit y={690} c="#5cc08d" /><Bukit y={800} c={K.hijauM} f={36} />
    <Ik n="rama" x={230} y={830} w={130} at={a + 0.5} apung={22} /><Ik n="bunga" x={770} y={880} w={190} at={a + 0.6} />
    <Teks dari={17} x={985} y={400} w={880} saiz={104} s="Pagi yang / $segar ini / menandakan" />
  </Halaman>); };
export const Lembaran: React.FC = () => { const t = useT(), a = k(22) - 0.1, D = ["abc", "bintang", "nombor", "seni", "dunia", "mikro", "bola", "muzik"]; return (
  <Halaman seed={5} rona={K.lila}>
    <Bulat x={470} y={600} r={330} at={a} c="#b9a8ff" />
    <Ik n="bukuterbuka" x={470} y={720} w={600} at={a + 0.1} apung={3} z={2} masuk="bawah" />
    {D.map((n, i) => { const s = k(24) + i * 0.36, q = t - s; if (q < 0) return null; const u = Math.min(1, q / 0.9), e = 1 - Math.pow(1 - u, 3), ang = -2.55 + (i / 7) * 1.95; return <Img key={n} src={staticFile(`ik/${n}.webp`)} style={{ position: "absolute", left: 470 + Math.cos(ang) * 390 * e - 75, top: 660 + Math.sin(ang) * 470 * e - 75 + sin(t, 0.4, i / 5) * 10, width: 150, transform: `scale(${Math.min(1, q * 4)}) rotate(${(1 - e) * 200 + gegar(t, n, 2)}deg)`, filter: "drop-shadow(0 10px 10px rgba(20,24,20,.2))" }} />; })}
    <Teks dari={22} x={985} y={560} w={880} saiz={76} s="bermulanya satu lagi / $lembaran $indah / dalam perjalanan / *ilmu kita." />
  </Halaman>); };
/** pokok impian: benih tumbuh jadi bintang */
export const Impian: React.FC = () => { const t = useT(), a = k(31) - 0.1, jatuh = k(32), g = 0.52 * ramp(t, jatuh + 0.45, k(37) + 0.2, Easing.inOut(Easing.quad)) + 0.48 * ramp(t, k(38) - 0.25, k(39) + 0.5, Easing.inOut(Easing.cubic)), d = (n: number) => pegas(t, [k(33) + 0.2, k(35), k(38), k(38) + 0.35][n], 9, 160), biji = ramp(t, jatuh, jatuh + 0.42, Easing.in(Easing.quad)), b = pegas(t, k(39) + 0.25, 8, 150); const Y = 780 - 420 * g, sw = sin(t, 0.35) * 8 * g; return (
  <Halaman seed={6} rona={K.pudina} panel="kanan">
    <Bulat x={1430} y={560} r={350} at={a} c={K.langit} />
    <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={1920} height={1080}><g filter="url(#pelekat)">
      <path d={`M1430 800Q${1420 - sw} ${(800 + Y) / 2} ${1430 + sw} ${Y}`} stroke="#239a58" strokeWidth={22} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => { const y = 740 - i * 92, s = i % 2 ? 1 : -1; return y > Y - 10 ? <g key={i} transform={`translate(${1430 + (i / 4) * sw} ${y}) scale(${s * d(i)} ${d(i)}) rotate(${sin(t, 0.6, i / 4) * 5})`}><path d="M0 0Q40-74 142-62Q118 24 0 0Z" fill="url(#gHijau)" /><path d="M8-4Q60-34 120-52" stroke="#0a4d37" strokeWidth={4} fill="none" opacity={0.4} /></g> : null; })}
      <path d="M1290 792H1570L1540 960Q1536 976 1518 976H1342Q1324 976 1320 960Z" fill="url(#gJingga)" /><rect x={1272} y={764} width={316} height={50} rx={14} fill="#ee6a1c" /></g></svg>
    {t > jatuh && biji < 1 ? <Img src={staticFile("ik/bintang.webp")} style={{ position: "absolute", left: 1430 - 55, top: 180 + 540 * biji, width: 110, transform: `rotate(${biji * 320}deg)` }} /> : null}
    <div style={{ position: "absolute", left: 1430 + sw, top: Y - 30, transform: `translate(-50%,-50%) scale(${b}) rotate(${(1 - b) * 180 + sw}deg)`, width: 330 }}><Img src={staticFile("ik/bintang.webp")} style={{ width: "100%" }} /></div>
    <Ik n="kilau" x={1720} y={330} w={140} at={k(39) + 0.5} /><Ik n="matahari" x={1130} y={250} w={210} at={k(34)} rot={-8} />
    <Teks dari={31} x={70} y={540} w={880} saiz={74} s="Selamat datang kembali / ke tempat di mana / $impian #disemai," />
  </Halaman>); };
export const Sahabat: React.FC = () => { const t = useT(), a = k(40) - 0.12, tepuk = Math.max(0, sin(t - a, 1.4)); const A: Pose = { tn: [100 + 24 * tepuk, 6], tk: [-24, 26], mulut: "buka", lompat: 14 * tepuk }, B: Pose = { tk: [-100 - 24 * tepuk, -6], tn: [24, -26], mulut: "buka", lompat: 14 * tepuk }; return (
  <Halaman seed={7} rona={K.pic}>
    <Bulat x={480} y={580} r={370} at={a} c="#ff9f7a" />
    <P x={300} y={620} at={a + 0.06} masuk="kiri" apung={0}><Budak r={MURID.adam} t={t} tinggi={650} p={A} seed="a" /></P><P x={665} y={620} at={a + 0.12} masuk="kanan" apung={0}><Budak r={MURID.meiling} t={t} tinggi={630} p={B} seed="m" /></P>
    <Ik n="hatimerah" x={482} y={230} w={170} at={k(41)} apung={12} /><Teks dari={40} x={985} y={540} w={900} saiz={96} s="$persahabatan / #terjalin" />
  </Halaman>); };
export const Gilap: React.FC = () => { const t = useT(), a = k(42) - 0.12, g = k(45), s = t > g ? sin(t - g, 1.7) : 0; return (
  <Halaman seed={8} rona={K.lemon} panel="kanan">
    <Bulat x={1430} y={570} r={350} at={a} c={K.langit} /><Sinar x={1430} y={560} c="#fff" r={560} o={ramp(t, g, g + 0.5) * 0.7} n={12} laju={24} />
    <P x={1430} y={580} at={a + 0.08} masuk="putar" apung={0}><Maskot j="bintang" t={t} tinggi={700} p={t > g ? { tk: [-20, 24], tn: [62 + 16 * s, 190 + 22 * s], miring: 3 * s, mata: "pejam", mulut: "buka" } : { ...lambai(t), mulut: "buka" }} pegang={t > g ? <g transform={`rotate(${s * 16 - 10})`}><path d="M-44-24Q-20-40 6-32Q34-44 46-22Q54 4 42 26Q18 40-6 30Q-32 40-46 20Q-54-2-44-24Z" fill="#fff" stroke={K.biru} strokeWidth={4} strokeLinejoin="round" /><path d="M-34-14Q-12-24 8-18Q26-26 36-12" fill="none" stroke={K.langit} strokeWidth={4} strokeDasharray="7 6" /></g> : undefined} /></P>
    {[0, 1, 2, 3].map((i) => <Ik key={i} n="kilau" seed={`g${i}`} x={[1160, 1720, 1700, 1180][i]} y={[320, 300, 850, 820][i]} w={[130, 160, 120, 110][i]} at={g + 0.15 + i * 0.28} />)}
    <Teks dari={42} x={70} y={540} w={880} saiz={92} s="dan *potensi diri / #digilap / setiap hari." />
  </Halaman>); };
export const Langkah: React.FC = () => { const t = useT(), n = 6, mula = k(52), sela = 0.34, W = 1920; const L = Math.max(0, Math.min(n, (t - mula) / sela)), i = Math.floor(L), f = L - i, X = (q: number) => 250 + q * 218, Yy = (q: number) => 965 - q * 82; const x = X(i) + (i < n ? 218 * INOUT(f) : 0), y = Yy(i) - (i < n ? 82 * f + Math.sin(f * Math.PI) * 74 : 0), tiba = t > mula + n * sela; return (
  <Halaman seed={9} panel="atas" rona={K.langit}>
    <Teks dari={48} x={80} y={265} w={1240} saiz={80} s="Ingatlah, setiap #kejayaan / #besar bermula dengan / $satu $langkah $kecil." />
    {new Array(n + 1).fill(0).map((_, q) => { const p = pegas(t, k(48) + q * 0.09, 13, 150); return <div key={q} style={{ position: "absolute", left: X(q) - 109, top: Yy(q) + (1 - p) * 500, width: q === n ? W - X(q) + 120 : 219, height: 700, background: [K.merah, "#ee7a2b", K.emas, K.hijauM, K.biru, "#7a5cd6", K.hijau][q], borderTop: "10px solid #fff", borderLeft: "8px solid #fff", boxShadow: "-10px 0 18px rgba(20,24,20,.16)" }} />; })}
    <Ik n="piala" x={1770} y={360} w={240} at={k(50)} z={3} rot={4} />
    <div style={{ position: "absolute", left: x, top: y + 8, transform: "translate(-50%,-100%)", zIndex: 4 }}><Maskot j="pensel" t={t} tinggi={330} bayang={false} p={tiba ? sorak(t) : i < n && t > mula ? { ...jalan(t, 2.6), mulut: "o" } : lambai(t)} /></div>
    <Konfeti x={1640} y={520} at={mula + n * sela + 0.05} n={40} />
  </Halaman>); };
export const DiSini: React.FC = () => { const a = k(57) - 0.1; const J = [[180, 930], [330, 850], [250, 740], [420, 670], [560, 740], [690, 650]]; return (
  <Halaman seed={10} rona={K.pudina}>
    <Bulat x={620} y={420} r={250} at={k(60)} c={K.emas} />
    {J.map(([x, y], i) => <Ik key={i} seed={`j${i}`} n="kasut" x={x} y={y} w={120} at={a + 0.1 + i * 0.2} rot={i % 2 ? -50 : -10} apung={0} />)}
    <Ik n="pin" x={620} y={370} w={420} at={k(61)} masuk="atas" apung={8} />
    <Teks dari={57} x={985} y={540} w={860} saiz={98} s="Dan langkah itu / bermula di #sini, / $hari $ini," />
    <Coret at={k(62) + 0.25} d="M480 610Q620 660 770 606" c={K.merah} w={12} />
  </Halaman>); };
export const BumiBertuah: React.FC = () => (
  <Halaman seed={11} panel="kanan" rona={K.pic}>
    <Foto src="02-perhimpunan" x={1310} y={560} w={1000} h={620} at={k(65) - 0.08} rot={-1.8} warna={K.merah} label="PERHIMPUNAN SEKOLAH" fokus={[0.5, 0.42, 1.12]} ke={[0.48, 0.5, 1.4]} tempoh={3.6} />
    <Ik n="gunung" x={640} y={880} w={250} at={k(70)} rot={-4} /><Teks dari={65} x={64} y={470} w={690} saiz={88} s="di $Bumi / $Bertuah / SK *Sri / *Gunung *Pulai." />
  </Halaman>);
export const Menuju: React.FC = () => { const t = useT(), a = k(72) - 0.1; return (
  <Halaman seed={12} panel="atas" rona={K.lemon}>
    <Teks dari={72} x={90} y={260} w={1300} saiz={92} s="Sebagai persediaan / melangkah ke tahun #2027," />
    <div style={{ position: "absolute", left: -40, right: -40, top: 850, height: 280, background: "#4d5a55", borderTop: "12px solid #fff" }}>{new Array(12).fill(0).map((_, i) => <div key={i} style={{ position: "absolute", left: (((i * 190 - t * 300) % 2280) + 2280) % 2280 - 140, top: 110, width: 110, height: 16, background: K.emas, borderRadius: 8 }} />)}</div>
    <P x={560} y={680} at={a} masuk="kiri" apung={0}><Maskot j="beg" t={t} tinggi={520} p={{ ...jalan(t, 1.8), mulut: "buka" }} /></P>
    <P x={1500} y={650} at={k(76)} masuk="bawah" rot={3} apung={2}><div style={{ position: "relative" }}><div style={{ width: 28, height: 260, background: "#8a5a34", position: "absolute", left: 200, top: 180, border: "6px solid #fff" }} /><div style={{ background: K.merah, color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 150, letterSpacing: -4, padding: "14px 40px", border: "12px solid #fff", borderRadius: 26, boxShadow: "0 18px 28px rgba(20,24,20,.3)" }}>2027</div></div></P>
    <Ik n="kasut" x={990} y={760} w={170} at={k(74)} rot={-20} /><Ik n="pembaris" x={1130} y={600} w={150} at={k(73)} rot={12} />
  </Halaman>); };
export const TigaPeringatan: React.FC = () => { const t = useT(), C = [["1", "jam", K.merah], ["2", "tanganhati", K.emas], ["3", "salam", K.biru]] as const; return (
  <Halaman seed={13} panel="atas" rona="#ffffff">
    <Teks dari={78} x={90} y={220} w={1600} saiz={76} s="jom kita $sematkan / #tiga #peringatan / ringkas ini bersama-sama." />
    {C.map(([n, i, c], q) => { const s = k(80) + q * 0.52; return <P key={n} x={400 + q * 560} y={680} at={s} rot={[-4, 2.5, -2][q]} masuk="atas" apung={5}><div style={{ width: 430, height: 520, background: "#fffdf6", boxShadow: "0 24px 36px rgba(20,24,20,.26)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", borderBottom: `22px solid ${c}` }}>
      <div style={{ position: "absolute", left: -26, top: 26, width: 118, height: 118, background: c, color: c === K.emas ? K.dakwat : "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-6deg)" }}>{n}</div>
      <Img src={staticFile(`ik/${i}.webp`)} style={{ width: 330, marginTop: 40, transform: `rotate(${sin(t, 0.5, q / 3) * 5}deg)` }} /></div></P>; })}
    {C.map(([n], q) => <Ik key={n} n="tekan" seed={`tk${n}`} x={420 + q * 560} y={420} w={150} at={k(80) + q * 0.52 + 0.3} masuk="hentak" rot={8} apung={0} z={5} />)}
  </Halaman>); };
export const Disiplin: React.FC = () => { const t = useT(), a = k(86) - 0.12, h = t > k(90) - 0.1; return (
  <Halaman seed={14} rona={K.pic}>
    <Bulat x={470} y={570} r={355} at={a} c="#ff9f7a" />
    <P x={470} y={580} at={a + 0.05} masuk="bawah" apung={0}><Maskot j="jam" t={t} tinggi={730} p={h ? { tn: [120, 92], tk: [-6, 4], mulut: "senyum" } : lambai(t)} /></P>
    <Petak n="1" x={150} y={210} at={a + 0.25} s={170} /><Ik n="pingat" x={790} y={890} w={180} at={k(90)} rot={8} />
    <Teks dari={86} x={985} y={540} w={880} saiz={104} s="$Pertama, / jadilah / murid yang / #berdisiplin." />
  </Halaman>); };
export const HadirAwal: React.FC = () => { const t = useT(), a = k(91) - 0.1, j = ramp(t, k(93), k(95) + 0.4, Easing.inOut(Easing.cubic)); const bx = interpolate(t, [k(95), k(98) + 0.9], [-360, 2300], clamp); return (
  <Halaman seed={15} panel="kanan" rona={K.langit}>
    <Bulat x={1430} y={470} r={330} at={a} c={K.lemon} />
    <P x={1430} y={470} at={a + 0.05} masuk="putar" apung={3}><svg width={560} height={560} viewBox="-280 -280 560 560" style={{ overflow: "visible" }}><g filter="url(#pelekat)"><circle r={262} fill="url(#gHijau)" /><circle r={218} fill="#fffdf6" />{new Array(12).fill(0).map((_, i) => <text key={i} x={Math.sin((i * Math.PI) / 6) * 176} y={-Math.cos((i * Math.PI) / 6) * 176 + 17} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={i === 7 ? K.merah : K.dakwat}>{i || 12}</text>)}
      <rect x={-10} y={-104} width={20} height={118} rx={10} fill={K.dakwat} transform={`rotate(${120 + 90 * j})`} /><rect x={-7} y={-158} width={14} height={174} rx={7} fill={K.merah} transform={`rotate(${1080 * j})`} /><circle r={17} fill={K.dakwat} /></g></svg></P>
    <div style={{ position: "absolute", left: -20, right: -20, top: 985, height: 130, background: "#4d5a55", borderTop: "10px solid #fff" }} />
    <Img src={staticFile("ik/bas.webp")} style={{ position: "absolute", left: bx, top: 718 + Math.abs(sin(t, 3)) * -8, width: 330, transform: "scaleX(-1)", filter: "drop-shadow(0 12px 10px rgba(20,24,20,.25))" }} />
    <Ik n="senyum" x={1740} y={820} w={260} at={k(101) - 0.1} apung={10} />
    <Teks dari={91} x={70} y={430} w={890} saiz={82} s="Biasakan diri untuk / #hadir #awal / ke sekolah dengan / wajah yang $ceria," />
  </Halaman>); };
export const Peraturan: React.FC = () => { const t = useT(), a = k(102) - 0.1, I = ["baju", "jam", "buku", "penyapu"]; return (
  <Halaman seed={16} rona={K.lila}>
    <P x={460} y={570} at={a} rot={-3} masuk="bawah" apung={3}><div style={{ width: 620, height: 800, background: "#b9793f", borderRadius: 34, padding: 34, boxShadow: "0 26px 40px rgba(20,24,20,.3)", border: "10px solid #fff", position: "relative" }}>
      <div style={{ position: "absolute", left: 190, top: -46, width: 220, height: 84, background: "#aab3ae", borderRadius: 20, border: "8px solid #fff", zIndex: 2 }} />
      <div style={{ background: "#fffdf6", height: "100%", borderRadius: 12, padding: "58px 40px 20px", display: "flex", flexDirection: "column", gap: 24 }}>{I.map((n, i) => { const c = pegas(t, k(103) + i * 0.5, 8, 220), g = ramp(t, a + 0.25 + i * 0.1, a + 0.6 + i * 0.1); return <div key={n} style={{ display: "flex", alignItems: "center", gap: 26 }}><div style={{ width: 92, height: 92, border: `8px solid ${K.dakwat}`, borderRadius: 16, position: "relative" }}><svg viewBox="0 0 100 100" style={{ position: "absolute", left: -10, top: -34, width: 130, overflow: "visible", transform: `scale(${c})` }}><path d="M12 56L42 84L98 10" fill="none" stroke={K.hijauM} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></svg></div><Img src={staticFile(`ik/${n}.webp`)} style={{ width: 118 }} /><div style={{ height: 26, width: 210 * g, background: "#d9d5c6", borderRadius: 13 }} /></div>; })}</div></div></P>
    <Teks dari={102} x={985} y={540} w={880} saiz={78} s="serta *patuhilah / setiap #peraturan / yang ditetapkan." />
  </Halaman>); };
export const InsanHebat: React.FC = () => { const t = useT(), a = k(108) - 0.1, L = ["doktor", "bomba", "juruterbang", "saintis", "jurutera", "cikgu", "pelukis", "angkasa"], g = k(113), sl = 0.4, q = Math.max(0, Math.min(L.length - 1, (t - g) / sl)), i = Math.floor(q), f = Math.min(1, (q - i) / 0.42), pos = i + (i < L.length - 1 ? INOUT(f) : 0); const W = ["#ff9f7a", K.emas, K.langit, "#b9a8ff", K.pudina, "#ff9f7a", K.emas, "#7fb4ff"]; return (
  <Halaman seed={17} panel="kanan" rona={K.pudina}>
    <P x={1430} y={560} at={a} apung={0} masuk="bawah"><div style={{ width: 700, height: 760, borderRadius: 40, overflow: "hidden", border: "16px solid #fff", boxShadow: "0 26px 42px rgba(20,24,20,.28)", position: "relative", background: "#fff" }}>{L.map((n, j) => <div key={n} style={{ position: "absolute", left: 0, top: (j - pos) * 730, width: "100%", height: 730, background: W[j], display: "flex", alignItems: "flex-end", justifyContent: "center" }}><Img src={staticFile(`ik/${n}.webp`)} style={{ width: 640, marginBottom: -30 }} /></div>)}</div></P>
    <Ik n="mahkota" x={1130} y={190} w={210} at={k(117)} rot={-16} /><Ik n="kilau" x={1770} y={860} w={170} at={k(117) + 0.15} />
    <Teks dari={108} x={70} y={545} w={900} saiz={80} s="#Disiplin inilah / yang akan / membentuk kita / menjadi insan / yang $hebat / suatu hari nanti." />
  </Halaman>); };
export const Kring: React.FC = () => { const t = useT(), a = LOCENG, on = t >= a, g = on ? Math.sin((t - a) * 78) * Math.exp(-(t - a) * 0.55) : 0; return (
  <Halaman seed={18} latar="emas" panel="tiada" sinar={[600, 540]}>
    <Img src={staticFile("img/04a-koridor.jpg")} style={{ position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover", mixBlendMode: "luminosity", opacity: 0.26, transform: `scale(${1.05 + 0.5 * ramp(t, a - 0.5, a + 0.9)})`, transformOrigin: "58% 34%" }} />
    {on ? [0, 1, 2].map((i) => { const u = ((t - a) * 1.5 + i / 3) % 1; return <div key={i} style={{ position: "absolute", left: 420 - 760 * u, top: 480 - 760 * u, width: 1520 * u, height: 1520 * u, borderRadius: "50%", border: `${16 * (1 - u)}px solid ${K.merah}`, opacity: 1 - u }} />; }) : null}
    <div style={{ position: "absolute", left: 410 + g * 16, top: 545, transform: `translate(-50%,-50%) rotate(${g * 5}deg) scale(${pegas(t, a - 0.45, 10, 170) * (on ? 1.08 : 1)})`, width: 500 }}><Img src={staticFile("sub/loceng.webp")} style={{ width: "100%", filter: "drop-shadow(0 26px 24px rgba(0,0,0,.4))" }} /></div>
    <div style={{ position: "absolute", left: 700, top: 440, display: "flex", fontFamily: FONT, fontWeight: 900, fontSize: 172, letterSpacing: -5 }}>{"KRINGGG!!!".split("").map((c, i) => { const p = pegas(t, a + i * 0.045, 7, 260); return <span key={i} style={{ display: "inline-block", color: i % 2 ? "#fff" : K.merah, transform: `translate(${g * 7 * random(`k${i}`)}px, ${gegar(t * 2, `kr${i}`, 12) - i * 9}px) rotate(${-6 + gegar(t * 2, `kq${i}`, 7)}deg) scale(${p})`, WebkitTextStroke: `9px ${K.dakwat}`, paintOrder: "stroke fill", textShadow: `10px 14px 0 ${K.dakwat}` }}>{c}</span>; })}</div>
  </Halaman>); };
