import React from "react";
import { FONT, gegar, K, KATA, OUT, pegas, ramp, useT } from "./gaya";

const KOTAK: Record<string, [string, string]> = { "#": [K.hijau, "#fff"], $: [K.emas, K.dakwat], "!": [K.merah, "#fff"], "^": [K.biru, "#fff"], "~": ["#fff", K.dakwat] };
/**
 * Teks besar yang muncul ikut suara. `s` ialah ayat; awalan perkataan menentukan gaya:
 * # hijau, $ emas, ! merah, ^ biru, ~ putih (kotak, huruf besar); * warna aksen; "/" baris baharu.
 */
export const Teks: React.FC<{ dari: number; s: string; x: number; y: number; w: number; saiz?: number; gelap?: boolean; aksen?: string; rata?: "left" | "center"; tengah?: boolean; tinggi?: number }> = ({ dari, s, x, y, w, saiz = 84, gelap, aksen, rata = "left", tengah = true, tinggi = 1.24 }) => {
  const t = useT(); let i = dari - 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: tengah ? "translateY(-50%)" : undefined, fontFamily: FONT, fontWeight: 800, fontSize: saiz, lineHeight: tinggi, letterSpacing: -saiz * 0.018, color: gelap ? "#fff" : K.dakwat, textAlign: rata }}>
      {s.split(" ").map((tok, n) => {
        if (tok === "/") return <br key={n} />;
        i++; const m = KOTAK[tok[0]], a = tok[0] === "*", teks = m || a ? tok.slice(1) : tok, at = KATA[i][1] - 0.06;
        const p = t < at ? 0 : pegas(t, at, 14, 230), o = ramp(t, at, at + 0.12);
        const ruang = { marginRight: "0.25em", display: "inline-block" } as const;
        if (!m) return <span key={n} style={{ ...ruang, opacity: o, transform: `translateY(${(1 - p) * 34}px)`, color: a ? (aksen ?? (gelap ? K.emas : K.merah)) : undefined }}>{teks}</span>;
        const lebar = ramp(t, at, at + 0.2, OUT);
        return (
          <span key={n} style={{ ...ruang, position: "relative", padding: "0 0.17em", marginRight: "0.2em", transform: `translateY(${(1 - p) * 26}px) rotate(${-0.8 + gegar(t, `t${i}`, 0.35)}deg) scale(${0.9 + 0.1 * p})`, opacity: o > 0 ? 1 : 0, color: m[1], fontWeight: 900 }}>
            <span style={{ position: "absolute", inset: "0.09em 0 0.07em", background: m[0], transform: `scaleX(${lebar})`, transformOrigin: "0 50%", borderRadius: 5, boxShadow: "0 7px 14px rgba(20,24,20,.16)" }} />
            <span style={{ position: "relative", opacity: ramp(t, at + 0.05, at + 0.17), textTransform: "uppercase", letterSpacing: -saiz * 0.01 }}>{teks.length > 16 && teks.includes("-") ? <>{teks.split("-")[0]}-<br />{teks.split("-")[1]}</> : teks}</span>
          </span>
        );
      })}
    </div>
  );
};
/** semak bahawa teks sama dengan suara (dipanggil semasa membina) */
export const semakTeks = (dari: number, s: string) => {
  const b = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
  return s.split(" ").filter((x) => x !== "/").map((x, n) => (b(x) === b(KATA[dari + n]?.[0] ?? "") ? null : `${dari + n}: "${x}" != "${KATA[dari + n]?.[0]}"`)).filter(Boolean);
};
