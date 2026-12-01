import React from "react";
import { AbsoluteFill } from "remotion";
import { C, CX, FONT_CAP } from "../theme";
import { F } from "../lib/time";
import { S } from "../cues";
import { antic, backOut, clamp01, easeOutCubic, mixColor, pop, ramp, wobble } from "../lib/anim";
import { At, Decor, Floor, SceneProps, SceneShell, Stage } from "../components/Shell";
import { Kinetic } from "../components/Kinetic";
import { InBed } from "../components/Sets";
import { Zzz } from "../components/Bedroom";
import { AlarmClock, SparkleStar } from "../components/Props";
import { Heart, Pillow } from "../components/Morning";
import { Pt } from "../components/SiOtak";

export const DIM = "#6F86C9"; // sleepy bluish morning tint (scenes 1-5)

const Moon: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 0.03) * 4})`}>
    <path d="M 30 -70 A 76 76 0 1 0 30 70 A 58 58 0 1 1 30 -70 Z" fill={C.yellow} stroke={C.ink} strokeWidth={7} />
  </g>
);

/** Hearts drifting up from (x, y). */
const Hearts: React.FC<{ f: number; x: number; y: number; burstAt?: number }> = ({ f, x, y, burstAt }) => (
  <g>
    {Array.from({ length: 4 }, (_, i) => {
      const ph = ((f * 0.9 + i * 14) % 56) / 56;
      return (
        <g key={i} transform={`translate(${x + Math.sin(f * 0.12 + i * 2) * 30 + (i - 1.5) * 40} ${y - ph * 220}) scale(${0.5 + 0.5 * Math.sin(Math.PI * ph)})`} opacity={Math.sin(Math.PI * ph)}>
          <Heart r={18} color={i % 2 ? C.coral : C.pink} />
        </g>
      );
    })}
    {burstAt !== undefined && f >= burstAt && f < burstAt + 24
      ? Array.from({ length: 7 }, (_, i) => {
          const d = f - burstAt;
          const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
          const r = 40 + 160 * (1 - Math.exp(-d * 0.18));
          return (
            <g key={`b${i}`} transform={`translate(${x + Math.cos(a) * r} ${y - 60 + Math.sin(a) * r * 0.7}) scale(${pop(f, burstAt + i * 0.4) * clamp01(1 - (d - 14) / 10)})`}>
              <Heart r={22} color={i % 2 ? C.coral : C.yellow} />
            </g>
          );
        })
      : null}
  </g>
);

// HOOK: "Kenapa lima minit lagi tu rasa sedap sangat?"
export const S1Hook: React.FC<SceneProps> = ({ f, cam }) => {
  const fl = Math.max(f, 0);
  const lima = F("lima");
  const lagi = F("lagi");
  const sedap = F("sedap");
  const push = clamp01(fl / (S.s2 - S.s1));
  // zoom punch on "lima": stage snaps in, keywords punch from big to rest
  const punch = 1 + 0.12 * backOut(ramp(fl, lima, lima + 4), 2.6);
  const keyPunch = fl < lima ? 1 : 1 + 0.4 * (1 - easeOutCubic(ramp(fl, lima, lima + 7)));
  const squeeze = Math.max(0, wobble(fl, sedap, 1, 0.5, 0.12));
  const bx = CX;
  const by = 1040;
  return (
    <SceneShell
      bg={mixColor(C.cream, DIM, 0.3)}
      cam={cam}
      push={push}
      focus={[CX, 940]}
      decor={
        <>
          <Decor seed="s1" f={fl} kind="dots" colors={[C.white]} opacity={0.18} />
          <svg width={1080} height={1920} style={{ position: "absolute" }}>
            <Moon x={140} y={700} t={fl} />
            {[
              [80, 540],
              [860, 520],
              [820, 1000],
              [60, 1080],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${fl * 2 + i * 20}) scale(${0.55 + 0.25 * Math.sin(fl * 0.15 + i)})`}>
                <SparkleStar r={20} color={C.white} />
              </g>
            ))}
          </svg>
        </>
      }
      keys={
        <AbsoluteFill style={{ transform: `scale(${keyPunch})`, transformOrigin: `${CX}px 330px` }}>
          <At y={170}>
            <Kinetic text="5 MINIT" at={lima} f={fl} size={200} color={C.yellow} stroke={C.ink} strokeW={13} depth={11} tilt={-3} stagger={1.2} />
          </At>
          <At y={395}>
            <Kinetic text="LAGI..." at={lagi} f={fl} size={130} color={C.white} stroke={C.ink} strokeW={10} depth={8} stagger={1.8} tilt={2} />
          </At>
        </AbsoluteFill>
      }
    >
      <AbsoluteFill style={{ transform: `scale(${punch})`, transformOrigin: `${CX}px 950px` }}>
        <Floor y={1176} />
        <Stage>
          <InBed
            x={bx}
            y={by}
            t={fl}
            otakDy={-30}
            eyes="happy"
            mouth="grin"
            blush={1}
            nightcap={1}
            handsOnBlanket={false}
            otakLean={Math.sin(fl * 0.15) * 3}
            squash={1 - wobble(fl, 0, 0.1, 0.7, 0.18) - 0.06 * squeeze + 0.015 * Math.sin(fl * 0.3)}
          />
          {/* hugging the pillow */}
          <g transform={`translate(${bx} ${by - 8}) rotate(${Math.sin(fl * 0.15) * 3})`}>
            <Pillow w={300} h={150} squeeze={squeeze} />
          </g>
          {[-1, 1].map((side) => (
            <circle key={side} cx={bx + side * (142 - 10 * squeeze)} cy={by - 20} r={18} fill={C.pink} stroke={C.ink} strokeWidth={7} />
          ))}
          <g transform={`translate(${bx + 150} 790)`}>
            <Zzz t={fl} s={1.1} />
          </g>
          <Hearts f={fl} x={bx - 150} y={860} burstAt={sedap} />
        </Stage>
      </AbsoluteFill>
    </SceneShell>
  );
};

// "Alarm bunyi je, tangan tu laju je tekan tunda. Alaaa kejap lagi laa.." [chuckles]
export const S2Alarm: React.FC<SceneProps> = ({ f, cam }) => {
  const alarm = F("alarm");
  const bunyi = F("bunyi");
  const tangan = F("tangan");
  const laju = F("laju");
  const tekan = F("tekan");
  const tunda = F("tunda");
  const alaaa = F("alaaa");
  const laa = F("laa");
  const push = clamp01((f - S.s2) / (S.s3 - S.s2));
  const BX = 320;
  const BY = 1040;
  const OS = 0.85;
  const KX = 770; // clock
  const KY = 905;
  const ringing = f < tunda;
  const hop = ringing ? Math.abs(Math.sin((f - alarm) * 0.75)) * 46 : 0;
  const clockSq = wobble(f, tunda, 0.25, 0.9, 0.3);
  // arm: wriggles under the blanket, shoots out like lightning, hovers, slams the snooze button
  const toDesign = (sx: number, sy: number): Pt => [(sx - BX) / OS + 200, (sy - (BY + 40)) / OS + 450];
  const rest: Pt = [200, 440];
  const hover = toDesign(KX, KY - 230);
  const btn = toDesign(KX, KY - 150 - hop);
  let rh: Pt = rest;
  let armOut = false;
  if (f >= laju - 2 && f < tunda + 12) {
    armOut = true;
    if (f < tekan) {
      const u = easeOutCubic(ramp(f, laju - 2, laju + 1)); // 3-frame lightning strike
      rh = [rest[0] + (hover[0] - rest[0]) * u, rest[1] + (hover[1] - rest[1]) * u + Math.sin(f * 1.3) * 6];
    } else if (f < tunda) {
      rh = [hover[0], hover[1] - 40 * antic(f, tunda, 6)];
    } else {
      const u = ramp(f, tunda, tunda + 1);
      const back = easeOutCubic(ramp(f, tunda + 5, tunda + 12));
      rh = [hover[0] + (btn[0] - hover[0]) * u * (1 - back) + (rest[0] - hover[0]) * back, hover[1] + (btn[1] - hover[1]) * u * (1 - back) + (rest[1] - hover[1]) * back];
    }
  }
  // "Alaaa kejap lagi laa": blanket pulled over the face, then giggling under it
  const cover = pop(f, alaaa, { damping: 13, stiffness: 160 });
  const giggle = f >= laa + 14 ? Math.sin((f - laa) * 1.6) * 6 * Math.exp(-Math.max(0, f - laa - 40) * 0.05) : 0;
  const bubbleIn = pop(f, alaaa + 2, { damping: 10, stiffness: 200 });
  const redPulse = ringing ? ((f - alarm) % 8) / 8 : 0;
  const bg = mixColor(mixColor(C.cream, DIM, 0.3), C.coral, ringing ? 0.1 + 0.12 * (1 - redPulse) : 0);
  return (
    <SceneShell
      bg={bg}
      cam={cam}
      push={push}
      focus={[CX, 930]}
      decor={<Decor seed="s2" f={f} kind="dots" colors={[C.white]} opacity={0.16} />}
      keys={
        <>
          <At y={170} style={{ gap: 24 }}>
            <Kinetic text="ALARM" at={alarm} f={f} size={130} mode="slam" color={C.coral} stroke={C.ink} strokeW={11} depth={9} tilt={-3} out={tunda - 5} />
            <Kinetic text="BUNYI!" at={bunyi} f={f} size={130} color={C.white} stroke={C.ink} strokeW={10} depth={8} out={tunda - 5} />
          </At>
          <At y={185}>
            <Kinetic text="TUNDA!" at={tunda} f={f} size={210} mode="slam" color={C.pink} stroke={C.ink} strokeW={13} depth={11} tilt={-4} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {/* nightstand + jumping clock */}
        <g transform={`translate(${KX} ${KY + 110})`}>
          <rect x={-110} y={0} width={220} height={24} rx={8} fill="#C98B5B" stroke={C.ink} strokeWidth={8} />
          <rect x={-90} y={24} width={180} height={122} rx={8} fill="#C98B5B" stroke={C.ink} strokeWidth={8} />
          <circle cx={0} cy={84} r={9} fill={C.ink} />
        </g>
        <g
          transform={`translate(${KX + (ringing ? Math.sin(f * 2.7) * 8 : 0)} ${KY - hop}) scale(${0.85 * (1 + clockSq * 0.6)} ${0.85 * (1 - clockSq)}) rotate(${ringing ? Math.sin(f * 2.1) * 8 : Math.sin(f * 0.3) * 2})`}
        >
          <rect x={-34} y={-150} width={68} height={f >= tunda ? 14 : 26} rx={8} fill={C.yellow} stroke={C.ink} strokeWidth={6} />
          <AlarmClock r={95} sec={f / 15} pulse={ringing ? redPulse : 0} ring={ringing ? f : 0} face={f >= tunda + 3 ? "angry" : "none"} />
        </g>
        {ringing
          ? [0, 1, 2, 3].map((i) => {
              const a = (-70 + i * 46) * (Math.PI / 180);
              const r = 150 + ((f * 4 + i * 9) % 30);
              return (
                <path
                  key={i}
                  d={`M ${KX + Math.sin(a) * r} ${KY - 30 - hop - Math.cos(a) * r} l ${Math.sin(a) * 34} ${-Math.cos(a) * 34}`}
                  stroke={C.ink}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              );
            })
          : null}
        {/* steam from the annoyed clock */}
        {f >= tunda + 10
          ? [0, 1].map((i) => {
              const ph = ((f - tunda + i * 12) % 24) / 24;
              return <circle key={i} cx={KX + (i ? 60 : -60)} cy={KY - 150 - ph * 70} r={10 + ph * 12} fill={C.white} stroke={C.ink} strokeWidth={4} opacity={1 - ph} />;
            })
          : null}
        {/* lightning speed lines on the arm strike */}
        {f >= laju - 1 && f < laju + 6
          ? [0, 1, 2].map((i) => (
              <path key={i} d={`M ${BX + 120 + i * 20} ${880 - i * 26} l ${300 - i * 40} ${-60 - i * 10}`} stroke={C.yellow} strokeWidth={10} strokeLinecap="round" opacity={1 - (f - laju + 1) / 7} />
            ))
          : null}
        <g transform={`translate(${giggle} 0)`}>
          <InBed
            x={BX}
            y={BY}
            t={f}
            blanketTop={-40}
            handsOnBlanket={!armOut && cover < 0.3}
            eyes={f >= alarm && f < tangan + 4 ? "shock" : f >= tangan + 4 && f < alaaa ? "open" : "closed"}
            droop={f >= tangan + 4 && f < alaaa ? 0.5 : 0}
            mouth={f >= alarm && f < tunda ? "grimace" : "smile"}
            brows={f >= alarm && f < tunda ? "worried" : "none"}
            nightcap={1}
            sweat={f >= alarm && f < tunda ? 1 : 0}
            look={armOut ? [1, -0.5] : [0.5, -0.3]}
            rh={armOut ? rh : undefined}
            otakDy={f >= alarm && f < alarm + 6 ? -30 * Math.sin(Math.PI * clamp01((f - alarm) / 6)) : 0}
            squash={1 + 0.08 * (f >= alarm && f < alarm + 6 ? 1 : 0)}
          />
        </g>
        {/* "Alaaa kejap lagi laa": the blanket is pulled up over his head into a cosy lump */}
        {cover > 0.02 ? (
          <g transform={`translate(${BX + giggle} ${BY + 60}) scale(${1 + 0.04 * Math.sin(f * 1.6) * (f >= laa + 14 ? 1 : 0)}, ${cover})`}>
            <path d="M -200 0 C -210 -170, -120 -330, 0 -330 C 120 -330, 210 -170, 200 0 Z" fill={C.yellow} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
            <path d="M -130 -200 Q -60 -290 40 -290" stroke={C.white} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.55} />
            {[
              [-110, -90],
              [0, -150],
              [100, -70],
              [-40, -40],
              [70, -230],
              [-90, -230],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={13} fill={C.coral} opacity={0.85} />
            ))}
          </g>
        ) : null}
        {cover > 0.6 ? (
          <g transform={`translate(${BX + 150 + giggle} ${BY + 60 - 300 * cover + Math.sin(f * 0.2) * 6})`}>
            <circle r={24} fill={C.yellow} stroke={C.ink} strokeWidth={7} />
          </g>
        ) : null}
        {f >= tunda && f < tunda + 10
          ? Array.from({ length: 6 }, (_, i) => {
              const d = f - tunda;
              const a = (i / 6) * Math.PI * 2;
              return (
                <path
                  key={i}
                  d={`M ${KX + Math.cos(a) * (60 + d * 10)} ${KY - 140 + Math.sin(a) * (40 + d * 7)} l ${Math.cos(a) * 26} ${Math.sin(a) * 18}`}
                  stroke={C.ink}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={1 - d / 10}
                />
              );
            })
          : null}
        {/* "hehe" marks while giggling under the blanket */}
        {f >= laa + 16
          ? [0, 1].map((i) => (
              <text key={i} x={BX + 150 + i * 46} y={820 - i * 40 - ((f - laa) % 20)} fontFamily={FONT_CAP} fontWeight={800} fontSize={34} fill={C.white} stroke={C.ink} strokeWidth={6} paintOrder="stroke">
                he
              </text>
            ))
          : null}
      </Stage>
      {/* cute sleepy bubble */}
      {f >= alaaa + 2 ? (
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 76,
              top: 650,
              transform: `scale(${bubbleIn}) rotate(-4deg)`,
              transformOrigin: "60% 100%",
              background: C.white,
              border: `7px solid ${C.ink}`,
              borderRadius: 44,
              padding: "16px 30px",
              fontFamily: FONT_CAP,
              fontWeight: 800,
              fontSize: 42,
              color: C.ink,
              boxShadow: `0 9px 0 ${C.ink}`,
              whiteSpace: "nowrap",
            }}
          >
            Alaaa kejap lagi laa~
          </div>
        </AbsoluteFill>
      ) : null}
    </SceneShell>
  );
};
