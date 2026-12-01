import React from "react";
import { AbsoluteFill } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";
import { C, CX, FONT_CAP, FONT_KEY } from "../theme";
import { F } from "../lib/time";
import { S } from "../cues";
import { antic, clamp01, easeInCubic, easeInOutCubic, easeOutCubic, mixColor, pop, ramp, wobble } from "../lib/anim";
import { At, Decor, Floor, SceneProps, SceneShell, Stage } from "../components/Shell";
import { Kinetic } from "../components/Kinetic";
import { AlarmPing, ChartMarker, CURVE_DEEP, SleepChart } from "../components/Sets";
import { BrainMeter, Dial } from "../components/Bedroom";
import { BootingPhone } from "../components/Morning";
import { OtakAt } from "../components/SiOtak";
import { AlarmClock, SparkleStar } from "../components/Props";
import { DIM } from "./ScenesA";

/** Rubber stamp that slams down on `at` (with a short lift before it). */
export const Stamp: React.FC<{ f: number; at: number; lines: string[]; color?: string; size?: number; tilt?: number }> = ({
  f,
  at,
  lines,
  color = C.coral,
  size = 96,
  tilt = -6,
}) => {
  if (f < at - 3) return null;
  const u = clamp01((f - (at - 3)) / 3);
  const sc = 2.4 - 1.4 * easeInCubic(u) - 0.12 * antic(f, at - 3, 3);
  const sq = wobble(f, at, 0.16, 0.9, 0.3);
  return (
    <div
      style={{
        transform: `rotate(${tilt}deg) scale(${sc * (1 + sq * 0.5)}, ${sc * (1 - sq)})`,
        border: `12px solid ${color}`,
        outline: `4px solid ${color}`,
        outlineOffset: 8,
        borderRadius: 24,
        padding: "12px 34px 6px",
        fontFamily: FONT_KEY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.98,
        color,
        background: "rgba(255,255,255,0.7)",
        textAlign: "center",
        whiteSpace: "nowrap",
        opacity: f < at ? 0.6 : 1,
      }}
    >
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
};

// "Sebenarnya bukan salah kau sorang. Masa baru bangun, otak kau belum sedar sepenuhnya lagi."
export const S3Head: React.FC<SceneProps> = ({ f, cam }) => {
  const bukan = F("bukan");
  const masa = F("masa");
  const baru = F("baru");
  const bangun = F("bangun");
  const sedar = F("sedar");
  const push = clamp01((f - S.s3) / (S.s4 - S.s3));
  const meterIn = pop(f, masa - 2, { damping: 11, stiffness: 190 });
  // awareness creeps up... and gets stuck at 30%
  const level = f < baru ? 0 : f < sedar ? 0.3 * easeOutCubic(ramp(f, baru, sedar)) : 0.3 + 0.012 * Math.sin(f * 1.9);
  const stuck = f >= sedar;
  const sway = Math.sin(f * 0.09) * 5;
  const bg = mixColor(C.pinkLight, DIM, 0.18);
  return (
    <SceneShell
      bg={bg}
      cam={cam}
      push={push}
      focus={[CX, 920]}
      decor={<Decor seed="s3" f={f} kind="squiggles" colors={[C.pinkDark, C.pink, C.white]} opacity={0.45} />}
      keys={
        <At y={180}>
          <Stamp f={f} at={bukan} lines={["BUKAN SALAH", "KAU SORANG"]} color={C.coral} size={98} />
        </At>
      }
    >
      <Floor y={1176} color={C.pinkDark} />
      <Stage>
        {meterIn > 0.01 ? (
          <g transform={`translate(${CX - 320} 720) scale(${meterIn})`}>
            <BrainMeter level={level} label="TAHAP SEDAR" w={520} blink={stuck && Math.floor(f / 6) % 2 === 0} />
          </g>
        ) : null}
        {stuck ? (
          <text x={CX - 320 + 160} y={650} fontFamily={FONT_KEY} fontWeight={800} fontSize={40} fill={C.ink} opacity={0.6 + 0.4 * Math.sin(f * 0.4)}>
            ...loading
          </text>
        ) : null}
        <OtakAt
          x={CX}
          y={1170}
          s={0.86}
          t={f}
          eyes="open"
          droop={0.62 + 0.08 * Math.sin(f * 0.11)}
          hair={1}
          mouth={f >= bangun && f < bangun + 14 ? "o" : "wavy"}
          brows="none"
          look={[0.1, 0.4]}
          lean={sway}
          lh={[30, 400]}
          rh={[370, 400]}
          lf={[120, 448]}
          rf={[280, 448]}
          squash={1 - 0.05 - wobble(f, bukan, 0.08, 0.9, 0.3)}
        />
      </Stage>
    </SceneShell>
  );
};

// "Saintis panggil benda ni inersia tidur. Senang cerita, otak kau masih mamai. Macam telefon baru hidupkan, semua benda lambat."
export const S4Inertia: React.FC<SceneProps> = ({ f, cam }) => {
  const saintis = F("saintis");
  const inersia = F("inersia");
  const senang = F("senang");
  const otak = F("otak2");
  const mamai = F("mamai");
  const macam = F("macam");
  const telefon = F("telefon");
  const hidupkan = F("hidupkan");
  const semua = F("semua");
  const push = clamp01((f - S.s4) / (S.s5 - S.s4));
  const cardIn = pop(f, inersia, { damping: 10, stiffness: 190 });
  const cardOut = easeInCubic(ramp(f, senang, senang + 6));
  const phoneIn = pop(f, macam, { damping: 11, stiffness: 180 });
  const logoSpin = f < telefon ? 0 : (f - telefon) * 5 + Math.sin(f * 0.7) * 10;
  const loader = f >= hidupkan ? pop(f, hidupkan) : 0;
  // apps pop in one by one, laggy and stuttery
  const appTimes = [4, 13, 15, 26, 31, 40, 43, 52, 55].map((d) => semua + d);
  const apps = appTimes.map((t) => {
    if (f < t) return 0;
    const d = f - t;
    return d < 2 ? 0.45 : d < 4 ? 0.45 : d < 5 ? 1.12 : 1;
  });
  const wob = Math.sin((f - otak) * 0.13) * 4;
  return (
    <SceneShell
      bg={mixColor(C.cream, DIM, 0.24)}
      cam={cam}
      push={push}
      pushAmt={0.04}
      focus={[CX, 920]}
      decor={<Decor seed="s4" f={f} kind="dots" colors={[C.teal]} opacity={0.22} />}
      keys={
        <>
          {/* textbook card */}
          {cardIn > 0.01 && cardOut < 1 ? (
            <At y={170}>
              <div
                style={{
                  transform: `rotate(${-3 + (1 - cardIn) * -10}deg) scale(${cardIn * (1 - cardOut)}, ${cardIn})`,
                  width: 760,
                  padding: "26px 40px 30px",
                  background: `repeating-linear-gradient(180deg, ${C.white} 0px, ${C.white} 54px, #CFE6F7 54px, #CFE6F7 58px)`,
                  border: `9px solid ${C.ink}`,
                  borderRadius: 26,
                  boxShadow: `0 14px 0 ${C.ink}`,
                  position: "relative",
                }}
              >
                <div style={{ position: "absolute", left: 70, top: 0, bottom: 0, width: 5, background: C.coral, opacity: 0.7 }} />
                <div style={{ fontFamily: FONT_CAP, fontWeight: 800, fontSize: 30, color: C.teal, marginLeft: 46, letterSpacing: 3 }}>BAB 1 · SAINS TIDUR</div>
                <div style={{ fontFamily: FONT_KEY, fontWeight: 800, fontSize: 112, lineHeight: 1.05, color: C.ink, marginLeft: 46 }}>INERSIA TIDUR</div>
                <div style={{ fontFamily: FONT_CAP, fontWeight: 700, fontSize: 32, color: C.ink, opacity: 0.75, marginLeft: 46 }}>(sleep inertia): rasa mamai lepas bangun</div>
              </div>
            </At>
          ) : null}
          {/* "OTAK MASIH MAMAI" wobbling sleepily */}
          <At y={175} style={{ rotate: `${wob}deg`, transformOrigin: `${CX}px 260px` }}>
            <Kinetic text="OTAK MASIH" at={otak} f={f} size={120} color={C.white} stroke={C.ink} strokeW={10} depth={8} stagger={1.2} />
          </At>
          <At y={330} style={{ rotate: `${-wob * 1.3}deg` }}>
            <Kinetic text="MAMAI..." at={mamai} f={f} size={170} color={C.pink} stroke={C.ink} strokeW={12} depth={10} stagger={2.2} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {phoneIn < 0.98 ? (
          <g transform={`translate(0 ${-40 * phoneIn}) `} opacity={1}>
            <OtakAt
              x={CX}
              y={1170}
              s={0.86 * (1 - 0.6 * phoneIn)}
              t={f}
              eyes={f >= senang ? "open" : "open"}
              droop={f >= senang ? 0.55 : 0.1}
              glasses={f < senang ? pop(f, saintis + 2, { damping: 9, stiffness: 200 }) : 0}
              hair={0.6}
              mouth={f < senang ? "smile" : "wavy"}
              brows={f < senang ? "raised" : "none"}
              look={f < senang ? [0, -1] : [0, 0.4]}
              rh={f < senang && f >= inersia - 4 ? [330, 60] : [394, 372]}
              rItem={
                f < senang && f >= inersia - 4 ? (
                  <g>
                    <path d="M 0 -4 L 0 -46" stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
                    <path d="M 0 -4 L 0 -46" stroke={C.pink} strokeWidth={10} strokeLinecap="round" />
                  </g>
                ) : undefined
              }
              lean={f >= senang ? Math.sin(f * 0.12) * 5 : 0}
              squash={1 - wobble(f, inersia, 0.08, 0.9, 0.3)}
            />
          </g>
        ) : null}
        {phoneIn > 0.01 ? (
          <g transform={`translate(${CX} 895) scale(${phoneIn}) rotate(${(1 - phoneIn) * -12})`}>
            <BootingPhone t={f} logoSpin={logoSpin} loader={loader} apps={apps} w={300} h={470} />
          </g>
        ) : null}
      </Stage>
    </SceneShell>
  );
};

// [sighs] "Lagi teruk kalau alarm bunyi masa kau tengah tidur nyenyak. Biasanya dalam setengah jam baru mamai tu hilang."
export const S5Deep: React.FC<SceneProps> = ({ f, cam }) => {
  const lagi = F("lagi4");
  const teruk = F("teruk");
  const alarm = F("alarm2");
  const masa = F("masa2");
  const tengah = F("tengah");
  const nyenyak = F("nyenyak");
  const biasanya = F("biasanya");
  const setengah = F("setengah");
  const jam = F("jam");
  const baru = F("baru3");
  const mamai = F("mamai2");
  const hilang = F("hilang");
  const push = clamp01((f - S.s5) / (S.s6 - S.s5));
  const len = getLength(CURVE_DEEP);
  let pTrough = 0.45;
  for (let k = 0; k <= 200; k++) {
    const pt = getPointAtLength(CURVE_DEEP, (len * k) / 200);
    if (pt && pt.x >= 420) {
      pTrough = k / 200;
      break;
    }
  }
  const p = easeInOutCubic(ramp(f, lagi, nyenyak)) * pTrough;
  const troughPt = getPointAtLength(CURVE_DEEP, len * p) ?? { x: 420, y: 1090 };
  const chartIn = pop(f, S.s5, { damping: 13, stiffness: 190 });
  const chartOut = easeInCubic(ramp(f, biasanya - 4, biasanya + 3));
  // the alarm lurks from "alarm bunyi", pulses on "masa" and "tengah" (dun, dun) and strikes on "nyenyak" (dunnn)
  const lurk = f >= alarm ? pop(f, alarm, { damping: 12, stiffness: 160 }) : 0;
  const dun = Math.max(0, wobble(f, masa, 0.25, 0.9, 0.3)) + Math.max(0, wobble(f, tengah, 0.3, 0.9, 0.3));
  const jolt = f >= nyenyak ? Math.exp(-(f - nyenyak) * 0.08) : 0;
  // zombie -> refreshed
  const zIn = pop(f, biasanya, { damping: 12, stiffness: 170 });
  const fresh = easeInOutCubic(ramp(f, baru, hilang + 12));
  const minutes = f < setengah ? 0 : 30 * easeOutCubic(ramp(f, setengah, jam));
  const handSpin = f >= setengah && f < jam + 2 ? (f - setengah) * 40 : 0;
  const shuffle = Math.sin(f * 0.35) * (1 - fresh);
  const flash = f >= nyenyak && f < nyenyak + 6 ? 1 - (f - nyenyak) / 6 : 0;
  return (
    <SceneShell
      bg={mixColor(C.cream, DIM, 0.34)}
      cam={cam}
      push={push}
      pushAmt={0.03}
      focus={[CX, 920]}
      decor={<Decor seed="s5" f={f} kind="squiggles" colors={[C.teal, C.white]} opacity={0.25} />}
      keys={
        <>
          <At y={175}>
            <Kinetic text="LAGI TERUK!" at={teruk} f={f} size={140} mode="slam" color={C.coral} stroke={C.ink} strokeW={11} depth={9} tilt={-3} out={biasanya - 4} />
          </At>
          <At y={175} style={{ gap: 22 }}>
            <Kinetic text="MAMAI" at={mamai} f={f} size={130} color={C.pink} stroke={C.ink} strokeW={11} depth={9} />
            <Kinetic text="HILANG" at={hilang} f={f} size={130} color={C.white} stroke={C.ink} strokeW={10} depth={8} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {chartOut < 1 ? (
          <g transform={`translate(${-1000 * chartOut} 0)`}>
            <SleepChart
              f={f}
              curve={CURVE_DEEP}
              p={p}
              appear={chartIn}
              deepPulse={f >= nyenyak ? 0.6 : 0}
              marker={(pt) => <ChartMarker pt={pt} t={f} eyes={f >= nyenyak ? "dizzy" : "closed"} jolt={jolt} />}
              extra={
                <>
                  {lurk > 0.01 && f < nyenyak - 2 ? (
                    <g transform={`translate(${troughPt.x + 120} ${780 + Math.sin(f * 0.3) * 8}) scale(${0.42 * lurk * (1 + dun)}) rotate(${Math.sin(f * 0.9) * 8})`}>
                      <circle r={150} fill={C.coral} opacity={0.25 + 0.25 * dun} />
                      <AlarmClock r={110} sec={f / 6} pulse={0} ring={f} face="angry" />
                    </g>
                  ) : null}
                  <AlarmPing x={troughPt.x} y={troughPt.y - 40} f={f} at={nyenyak} />
                  {flash > 0 ? <rect x={100} y={700} width={760} height={450} fill={C.coral} opacity={0.4 * flash} /> : null}
                </>
              }
            />
          </g>
        ) : null}
        {zIn > 0.01 ? (
          <>
            {/* small corner clock that spins to 30 minutes */}
            <g transform={`translate(190 790) scale(${0.55 * pop(f, setengah - 2, { damping: 10, stiffness: 200 })}) rotate(${Math.sin(handSpin * 0.02) * 3})`}>
              <Dial minutes={minutes} r={140} />
            </g>
            {f >= jam ? (
              <g transform={`translate(190 920) scale(${pop(f, jam, { damping: 9, stiffness: 230 })})`}>
                <rect x={-110} y={-34} width={220} height={64} rx={32} fill={C.yellow} stroke={C.ink} strokeWidth={6} />
                <text x={0} y={14} textAnchor="middle" fontFamily={FONT_KEY} fontWeight={800} fontSize={40} fill={C.ink}>
                  ±30 MINIT
                </text>
              </g>
            ) : null}
            <OtakAt
              x={560 + shuffle * 24}
              y={1170}
              s={0.86 * zIn}
              t={f}
              eyes="open"
              droop={0.7 * (1 - fresh)}
              bags={1 - fresh}
              hair={1 - fresh}
              mouth={fresh > 0.8 ? "grin" : fresh > 0.4 ? "smile" : "o"}
              brows={fresh > 0.8 ? "raised" : "none"}
              look={[0, 0.2 * (1 - fresh)]}
              lh={[-40 + 46 * fresh, 260 + 112 * fresh]}
              rh={[440 - 46 * fresh, 260 + 112 * fresh]}
              lf={[150 + shuffle * 20, 446]}
              rf={[250 - shuffle * 20, 446]}
              lean={shuffle * 6}
              squash={1 - 0.06 * (1 - fresh) + 0.04 * Math.max(0, wobble(f, hilang + 12, 1, 0.8, 0.3))}
            />
            {fresh > 0.9
              ? [0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${560 + Math.cos(i * 2.1) * 200} ${820 + Math.sin(i * 2.1) * 120}) rotate(${f * 6}) scale(${pop(f, hilang + 10 + i * 2) * 0.8})`}>
                    <SparkleStar r={22} />
                  </g>
                ))
              : null}
          </>
        ) : null}
      </Stage>
      {/* subtle "dun dun dunnn" vignette */}
      {dun > 0.01 || flash > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 45%, rgba(27,27,58,${0.25 * Math.min(1, dun + flash)}) 100%)` }} /> : null}
    </SceneShell>
  );
};
