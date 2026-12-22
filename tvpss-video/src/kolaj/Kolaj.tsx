import React from "react";
import { AbsoluteFill, Easing, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import * as A from "./Babak1";
import * as B from "./Babak2";
import { INOUT, K, k, LOCENG, OUT, ramp, useT, VO_TAMAT } from "./gaya";
import { LabelTV } from "./Halaman";
import { Penapis } from "./Watak";

/** halaman = kertas baharu masuk senget dengan bingkai warna; tolak = halaman menolak; bulat = bukaan bulatan; jalur = tiga jalur warna; zum = zum masuk */
export type Tr = "potong" | "halaman" | "tolak" | "tolakAtas" | "bulat" | "jalur" | "zum";
export type Babak = { id: string; at: number; tr: Tr; c?: string; C: React.FC; label?: boolean };
export const TAMAT = Math.round((VO_TAMAT + 3.9) * 30) / 30;
const m = (i: number, d = 0.2) => k(i) - d;
const MULA_TUTUP = m(299, 0.3);
export const BABAK: Babak[] = [
  { id: "Intro logo", at: 0, tr: "potong", C: A.Intro, label: false },
  { id: "Selamat kembali", at: 4.78, tr: "halaman", c: K.emas, C: A.Salam1 },
  { id: "Warga SK", at: m(7), tr: "halaman", c: K.hijau, C: A.Warga },
  { id: "Tahun Baharu", at: m(13), tr: "jalur", C: A.TahunBaharu },
  { id: "Pagi segar", at: m(17), tr: "tolakAtas", C: A.Pagi },
  { id: "Lembaran indah", at: m(22), tr: "halaman", c: "#7a5cd6", C: A.Lembaran },
  { id: "Impian disemai", at: m(31), tr: "tolak", C: A.Impian },
  { id: "Persahabatan", at: m(40), tr: "halaman", c: K.merah, C: A.Sahabat },
  { id: "Potensi digilap", at: m(42), tr: "halaman", c: K.biru, C: A.Gilap },
  { id: "Satu langkah kecil", at: m(48), tr: "bulat", c: K.emas, C: A.Langkah },
  { id: "Bermula di sini", at: m(57), tr: "halaman", c: K.hijau, C: A.DiSini },
  { id: "Bumi Bertuah", at: m(65), tr: "halaman", c: K.merah, C: A.BumiBertuah },
  { id: "Menuju 2027", at: m(72), tr: "tolak", C: A.Menuju },
  { id: "Tiga peringatan", at: m(78), tr: "halaman", c: K.emas, C: A.TigaPeringatan },
  { id: "1 Disiplin", at: m(86, 0.24), tr: "jalur", C: A.Disiplin },
  { id: "Hadir awal", at: m(91), tr: "halaman", c: K.biru, C: A.HadirAwal },
  { id: "Peraturan", at: m(102), tr: "halaman", c: K.merah, C: A.Peraturan },
  { id: "Insan hebat", at: m(108), tr: "tolak", C: A.InsanHebat },
  { id: "KRINGGG", at: LOCENG - 0.52, tr: "zum", C: A.Kring },
  { id: "2 Adab", at: m(121, 0.24), tr: "jalur", C: B.Beradab },
  { id: "Tutur kata", at: m(126), tr: "halaman", c: K.hijau, C: B.TuturKata },
  { id: "Warga sekolah", at: m(142), tr: "tolak", C: B.Warga6 },
  { id: "Balang bahagia", at: m(164), tr: "halaman", c: K.merah, C: B.Balang },
  { id: "3 Hormat", at: m(174, 0.24), tr: "jalur", C: B.HormatM },
  { id: "Sukan", at: m(178), tr: "tolakAtas", C: B.Sukan },
  { id: "Aman selesa harmoni", at: m(185), tr: "halaman", c: K.emas, C: B.AmanSelesa },
  { id: "Rumah kedua", at: m(195), tr: "halaman", c: K.merah, C: B.RumahKedua },
  { id: "5 azam", at: m(201, 0.24), tr: "bulat", c: K.emas, C: B.LimaAzam },
  { id: "Azam 1", at: m(213, 0.24), tr: "tolak", C: B.Azam1 },
  { id: "Azam 2", at: m(220, 0.24), tr: "tolak", C: B.Azam2 },
  { id: "Azam 3", at: m(229, 0.24), tr: "tolak", C: B.Azam3 },
  { id: "Azam 4", at: m(236, 0.24), tr: "tolak", C: B.Azam4 },
  { id: "Azam 5", at: m(242, 0.24), tr: "tolak", C: B.Azam5 },
  { id: "Kata-kata", at: m(253, 0.24), tr: "halaman", c: K.hijau, C: B.Peganglah },
  { id: "Senjata paling berkuasa", at: m(258, 0.24), tr: "bulat", c: K.emas, C: B.Senjata },
  { id: "Langkah bersama", at: m(270, 0.24), tr: "tolakAtas", C: B.Bersama },
  { id: "Azam, hati, senyuman", at: m(278), tr: "potong", C: B.TigaPesan },
  { id: "Kembali ke sekolah", at: m(290, 0.24), tr: "jalur", C: B.KembaliSekolah },
  { id: "Puncak Kejayaan", at: m(294), tr: "tolakAtas", C: B.Puncak },
  { id: "Penutup", at: MULA_TUTUP, tr: "bulat", c: K.emas, C: () => <B.Penutup mula={MULA_TUTUP} />, label: false },
];
const D: Record<Tr, number> = { potong: 0, halaman: 0.42, tolak: 0.4, tolakAtas: 0.42, bulat: 0.5, jalur: 0.55, zum: 0.3 };
const Isi: React.FC<{ b: Babak; hujung: number }> = ({ b, hujung }) => {
  const t = useT(), u = Math.min(1, Math.max(0, (t - b.at) / Math.max(0.5, hujung - b.at)));
  return <AbsoluteFill><AbsoluteFill style={{ transform: b.id === "Warga sekolah" || b.id === "Penutup" ? undefined : `scale(${1 + 0.022 * u})` }}><b.C /></AbsoluteFill>{b.label === false ? null : <LabelTV />}</AbsoluteFill>;
};
export const Kolaj: React.FC<{ audio?: boolean }> = ({ audio = false }) => {
  const t = useT(); let i = BABAK.length - 1; while (i > 0 && BABAK[i].at > t) i--;
  const b = BABAK[i], lama = i ? BABAK[i - 1] : null, d = D[b.tr], q = d ? (t - b.at) / d : 1, aktif = lama && q < 1, p = ramp(q, 0, 1, b.tr === "bulat" || b.tr === "jalur" ? INOUT : OUT);
  const baru = <Isi b={b} hujung={BABAK[i + 1]?.at ?? TAMAT} />, dulu = lama ? <Isi b={lama} hujung={b.at} /> : null;
  let isi: React.ReactNode = baru;
  if (aktif) {
    const s = i % 2 ? 1 : -1;
    if (b.tr === "halaman") isi = <AbsoluteFill style={{ backgroundColor: b.c }}><AbsoluteFill style={{ transform: `scale(${0.72 + 0.28 * p}) rotate(${(1 - p) * -7 * s}deg)`, boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>{baru}</AbsoluteFill></AbsoluteFill>;
    if (b.tr === "tolak") isi = <><AbsoluteFill style={{ transform: `translateX(${-p * 1920}px)` }}>{dulu}</AbsoluteFill><AbsoluteFill style={{ transform: `translateX(${(1 - p) * 1920}px)`, borderLeft: "16px solid #fff", boxShadow: "-24px 0 40px rgba(20,24,20,.3)" }}>{baru}</AbsoluteFill></>;
    if (b.tr === "tolakAtas") isi = <><AbsoluteFill style={{ transform: `translateY(${-p * 1080}px)` }}>{dulu}</AbsoluteFill><AbsoluteFill style={{ transform: `translateY(${(1 - p) * 1080}px)`, borderTop: "16px solid #fff", boxShadow: "0 -24px 40px rgba(20,24,20,.3)" }}>{baru}</AbsoluteFill></>;
    if (b.tr === "bulat") { const r1 = ramp(q, 0, 0.8, INOUT) * 1160, r2 = ramp(q, 0.2, 1, INOUT) * 1160; isi = <>{dulu}<AbsoluteFill style={{ backgroundColor: b.c, clipPath: `circle(${r1}px at 50% 52%)` }} /><AbsoluteFill style={{ clipPath: `circle(${r2}px at 50% 52%)` }}>{baru}</AbsoluteFill></>; }
    if (b.tr === "jalur") { const J = [K.merah, K.emas, K.hijau], x = (n: number, a: number) => (n - 1.3) * 2500 + a; const masuk = J.map((_, n) => ramp(q, n * 0.09, 0.5 + n * 0.09, Easing.inOut(Easing.cubic))), keluar = J.map((_, n) => ramp(q, 0.42 + (2 - n) * 0.09, 0.82 + (2 - n) * 0.09, Easing.inOut(Easing.cubic))); isi = <>{q < 0.58 ? dulu : baru}{J.map((c, n) => <div key={c} style={{ position: "absolute", left: x(masuk[n], 0) + keluar[n] * 3300, top: -40, width: 3000, height: 1160, background: c, transform: "skewX(-14deg)", borderRight: "14px solid #fff" }} />)}</>; }
    if (b.tr === "zum") isi = <>{q < 0.45 ? <AbsoluteFill style={{ transform: `scale(${1 + 1.4 * Math.pow(q / 0.45, 2)})`, transformOrigin: "50% 50%" }}>{dulu}</AbsoluteFill> : <AbsoluteFill style={{ transform: `scale(${1 + 0.35 * Math.pow(1 - (q - 0.45) / 0.55, 2)})` }}>{baru}</AbsoluteFill>}</>;
  }
  return <AbsoluteFill style={{ backgroundColor: K.kertas }}><Penapis />{isi}{t > TAMAT - 0.6 ? <AbsoluteFill style={{ backgroundColor: "#04110d", opacity: ramp(t, TAMAT - 0.55, TAMAT - 0.05, Easing.linear) }} /> : null}{audio ? <Audio src={staticFile("audio/mix-v3.wav")} /> : null}</AbsoluteFill>;
};
