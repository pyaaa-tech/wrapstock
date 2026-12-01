import React from "react";
import { C, CX, FONT_CAP, FONT_KEY } from "../theme";
import { F } from "../lib/time";
import { S } from "../cues";
import { antic, clamp01, easeInOutCubic, easeOutCubic, hopSquash, hopY, mixColor, pop, ramp, wobble } from "../lib/anim";
import { At, Decor, Floor, SceneProps, SceneShell, Stage } from "../components/Shell";
import { Kinetic, outline } from "../components/Kinetic";
import { DrawPath } from "../components/Fx";
import { AlarmClock, SparkleStar } from "../components/Props";
import { BedBack, Blanket, Window } from "../components/Bedroom";
import { BigFinger, CommentIcon, Heart, MapCard, SunIcon } from "../components/Morning";
import { OtakAt, Pt } from "../components/SiOtak";
import { DIM } from "./ScenesA";

const OX = 650; // Si Otak's spot in scenes 6 and 7 (match cut)
const OS = 0.86;

/** Small source line at the bottom of the keyword area. */
const Source: React.FC<{ f: number; at: number; text: string }> = ({ f, at, text }) => {
  const a = ramp(f, at, at + 10);
  if (a <= 0) return null;
  return (
    <At y={598} style={{ opacity: a, transform: `translateY(${(1 - a) * 10}px)` }}>
      <div
        style={{
          fontFamily: FONT_CAP,
          fontWeight: 700,
          fontSize: 30,
          color: C.ink,
          background: "rgba(255,255,255,0.82)",
          border: `4px solid ${C.ink}`,
          borderRadius: 999,
          padding: "8px 26px",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </At>
  );
};

// "Tapi ada satu kajian kecil kat Sweden. Mereka dapati, tunda alarm sekejap tu takde la teruk sangat pun."
export const S6Study: React.FC<SceneProps> = ({ f, cam }) => {
  const kajian = F("kajian");
  const kecil = F("kecil");
  const sweden = F("sweden");
  const mereka = F("mereka");
  const tunda = F("tunda2");
  const sekejap = F("sekejap");
  const takde = F("takde");
  const push = clamp01((f - S.s6) / (S.s7 - S.s6));
  const mapIn = pop(f, kajian, { damping: 10, stiffness: 190 });
  const pin = f >= sweden ? pop(f, sweden, { damping: 8, stiffness: 240 }) : 0;
  const mapOut = easeInOutCubic(ramp(f, takde - 6, takde + 4));
  const hug = f >= takde;
  const surprised = f >= mereka && !hug;
  const clockIn = pop(f, takde, { damping: 10, stiffness: 200 });
  return (
    <SceneShell
      bg={mixColor(C.cream, C.sky, 0.45)}
      cam={cam}
      push={push}
      focus={[CX, 920]}
      decor={<Decor seed="s6" f={f} colors={[C.sky, C.yellow, C.pinkLight]} opacity={0.35} />}
      keys={
        <>
          <At y={175} style={{ gap: 22 }}>
            <Kinetic text="KAJIAN" at={kajian} f={f} size={130} color={C.teal} stroke={C.ink} strokeW={10} depth={8} out={tunda - 5} />
            <Kinetic text="KECIL" at={kecil} f={f} size={104} color={C.white} stroke={C.ink} strokeW={9} out={tunda - 5} />
          </At>
          <At y={165}>
            <Kinetic text="TUNDA SEKEJAP" at={tunda} f={f} size={104} color={C.pink} stroke={C.ink} strokeW={10} depth={8} stagger={1} />
          </At>
          <At y={320}>
            <Kinetic text="TAKDE LA TERUK!" at={takde} f={f} size={100} color={C.yellow} stroke={C.ink} strokeW={10} depth={8} stagger={0.9} tilt={-2} />
          </At>
          <Source f={f} at={sweden + 4} text="Kajian Stockholm University, 2023 (40 orang)" />
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {mapIn > 0.01 && mapOut < 1 ? (
          <g transform={`translate(${270 - 700 * mapOut} 905) scale(${0.82 * mapIn}) rotate(${-4 + Math.sin(f * 0.1) * 2})`}>
            <MapCard pin={pin} t={f} />
          </g>
        ) : null}
        <OtakAt
          x={OX}
          y={1170 + hopY(f, takde, 50, 10)}
          s={OS}
          t={f}
          eyes={hug ? "sparkle" : surprised ? "shock" : "open"}
          sparkleSpin={f * 4}
          mouth={hug ? "grin" : surprised ? "o" : "smile"}
          brows={surprised || hug ? "raised" : "none"}
          blush={hug ? 1 : 0}
          look={hug ? [0, 0] : [-1, 0.2]}
          lh={hug ? [292, 356] : [6, 372]}
          rh={hug ? [402, 250] : [394, 372]}
          front={
            hug ? (
              <g transform={`translate(345 300) scale(${0.55 * clockIn}) rotate(${12 + Math.sin(f * 0.4) * 6})`}>
                <AlarmClock r={95} sec={f / 15} face="happy" />
              </g>
            ) : undefined
          }
          squash={hopSquash(f, takde, 10) - wobble(f, mereka, 0.08, 0.9, 0.3)}
        />
        {hug
          ? Array.from({ length: 6 }, (_, i) => {
              const d = f - takde;
              const a = (i / 6) * Math.PI * 2;
              const r = 120 + 140 * (1 - Math.exp(-d * 0.15));
              return (
                <g key={i} transform={`translate(${OX + Math.cos(a) * r * 0.9} ${900 + Math.sin(a) * r * 0.7}) rotate(${d * 6}) scale(${pop(f, takde + i) * (i % 2 ? 0.7 : 1)})`}>
                  {i % 2 ? <Heart r={20} /> : <SparkleStar r={24} />}
                </g>
              );
            })
          : null}
        {f >= sekejap && !hug ? (
          <g transform={`translate(${OX + 170} 760) scale(${pop(f, sekejap)})`}>
            <text fontFamily={FONT_KEY} fontWeight={800} fontSize={90} fill={C.yellow} stroke={C.ink} strokeWidth={8} paintOrder="stroke">
              ?!
            </text>
          </g>
        ) : null}
      </Stage>
    </SceneShell>
  );
};

// PUNCHLINE "Haa ni kajian kecil je tau. Jangan jadikan alasan pulak."
export const S7Punch: React.FC<SceneProps> = ({ f, cam }) => {
  const haa = F("haa");
  const ni = F("ni2");
  const jangan = F("jangan");
  const alasan = F("alasan");
  const push = clamp01((f - S.s7) / (S.s8 - S.s7));
  // record scratch: he lets the clock drop
  const fall = ramp(f, haa + 2, haa + 10);
  const clockY = 1170 - 150 * OS + 90 * fall * fall; // from his cheek down to the floor
  const bounced = f >= haa + 10;
  const fingerIn = pop(f, ni, { damping: 12, stiffness: 170 });
  const wag = f >= ni + 6 ? Math.sin((f - ni) * 0.55) * 18 : 0;
  const shakeTxt = f >= alasan ? Math.sin((f - alasan) * 2.4) * 8 * Math.exp(-(f - alasan) * 0.04) : 0;
  return (
    <SceneShell
      bg={mixColor(C.cream, "#B9B4C7", 0.45)}
      cam={cam}
      push={push}
      focus={[CX, 920]}
      decor={<Decor seed="s7" f={f} kind="dots" colors={[C.ink]} opacity={0.08} />}
      keys={
        <>
          <At y={170}>
            <Kinetic text="JANGAN JADIKAN" at={jangan} f={f} size={104} color={C.white} stroke={C.ink} strokeW={10} depth={8} stagger={0.9} />
          </At>
          <At y={320} style={{ transform: `translateX(${shakeTxt}px) rotate(${shakeTxt * 0.4}deg)` }}>
            <Kinetic text="ALASAN!" at={alasan} f={f} size={190} mode="slam" color={C.yellow} stroke={C.ink} strokeW={13} depth={11} tilt={-3} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {/* the dropped clock */}
        <g transform={`translate(${OX + 145 * OS + 30 * fall} ${clockY + (bounced ? hopY(f, haa + 10, 34, 10) : 0)}) rotate(${12 + fall * 60}) scale(${0.55 * OS})`}>
          <AlarmClock r={95} sec={f / 15} face={bounced ? "angry" : "happy"} />
        </g>
        <OtakAt
          x={OX}
          y={1170}
          s={OS}
          t={f}
          eyes={f < haa + 4 ? "shock" : "open"}
          mouth="grimace"
          brows="worried"
          blush={1}
          sweat={1}
          look={f < jangan ? [-0.4, 0.6] : [-1, 0]}
          lh={f < haa + 3 ? [292, 356] : [60, 390]}
          rh={f < haa + 3 ? [402, 250] : [340, 390]}
          squash={1 - wobble(f, haa, 0.1, 0.9, 0.3) - wobble(f, alasan, 0.06, 0.9, 0.3)}
          lean={f >= jangan ? Math.sin(f * 0.3) * 2 : 0}
        />
        {/* giant finger from the left side: "tak boleh" */}
        {fingerIn > 0.01 ? (
          <g transform={`translate(${-260 + 460 * fingerIn} 1075) rotate(${wag}) scale(0.92)`}>
            <BigFinger />
          </g>
        ) : null}
        {fingerIn > 0.5
          ? [0, 1].map((i) => (
              <path key={i} d={`M ${200 + (i ? 110 : -110)} 760 q ${i ? 16 : -16} 30 0 60`} stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.sin((f - ni) * 0.55))} />
            ))
          : null}
      </Stage>
    </SceneShell>
  );
};

// "Nak cepat segar? Bangun je dari tidur, terus buka langsir. Cahaya pagi tolong kejutkan otak kau."
export const S8Curtain: React.FC<SceneProps> = ({ f, cam }) => {
  const nak = F("nak");
  const bangun = F("bangun2");
  const terus = F("terus");
  const buka = F("buka");
  const langsir = F("langsir");
  const cahaya = F("cahaya");
  const pagi = F("pagi");
  const kejut = F("kejutkan");
  const push = clamp01((f - S.s8) / (S.s9 - S.s8));
  const open = f < langsir ? -0.04 * antic(f, langsir, 6) : pop(f, langsir, { damping: 11, stiffness: 170 });
  const day = easeOutCubic(ramp(f, langsir, pagi + 12));
  const jumped = f >= bangun;
  // jump out of bed (arc) then scurry to the window
  const ju = ramp(f, bangun, bangun + 12);
  const runU = easeInOutCubic(ramp(f, terus, buka - 2));
  const BX = 230;
  const BY = 1060;
  let ox = BX;
  let oy = BY + 30;
  if (jumped) {
    ox = BX + (330 - BX) * ju + (350 - 330) * runU;
    oy = BY + 30 + (1170 - (BY + 30)) * ju - 160 * Math.sin(Math.PI * ju);
  }
  const grab = f >= buka - 2 && f < langsir + 10;
  const awake = f >= cahaya;
  const wide = f >= kejut;
  const lh: Pt = grab ? [400 + 90 * clamp01(open), 230] : wide ? [-20, 110] : [6, 372];
  const rh: Pt = grab ? [470 + 90 * clamp01(open), 230] : wide ? [420, 110] : [394, 372];
  const bg = mixColor(mixColor(C.cream, DIM, 0.4), mixColor(C.cream, C.yellow, 0.32), day);
  return (
    <SceneShell
      bg={bg}
      cam={cam}
      push={push}
      focus={[CX, 920]}
      decor={
        <>
          <Decor seed="s8d" f={f} kind="dots" colors={[C.white]} opacity={0.14 * (1 - day)} />
          {day > 0.01 ? <Decor seed="s8" f={f} kind="rays" colors={[C.yellow]} opacity={0.5 * day} cx={640} cy={820} /> : null}
        </>
      }
      keys={
        <>
          <At y={175}>
            <Kinetic text="NAK CEPAT SEGAR?" at={nak} f={f} size={92} color={C.white} stroke={C.ink} strokeW={9} stagger={0.8} out={buka - 6} />
          </At>
          <At x={CX - 30} y={165} style={{ gap: 14, alignItems: "center" }}>
            <Kinetic text="BUKA LANGSIR" at={buka} f={f} size={90} color={C.yellow} stroke={C.ink} strokeW={10} depth={8} stagger={1} />
            {f >= langsir ? (
              <svg width={88} height={88} viewBox="-44 -44 88 88" style={{ overflow: "visible", transform: `scale(${pop(f, langsir + 2, { damping: 8, stiffness: 220 })})` }}>
                <SunIcon r={26} t={f} />
              </svg>
            ) : null}
          </At>
          <At y={320}>
            <Kinetic text="CAHAYA PAGI" at={cahaya} f={f} size={118} color={C.white} stroke={C.ink} strokeW={10} depth={8} stagger={1} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        <g transform="translate(615 880)">
          <Window open={clamp01(open)} day={day} t={f} w={350} h={400} />
        </g>
        {day > 0.02 ? <path d="M 440 680 L 790 680 L 900 1180 L 140 1180 Z" fill={C.yellow} opacity={0.18 * day} /> : null}
        {/* little bed on the left */}
        <g transform={`translate(${BX} ${BY}) scale(0.62)`}>
          <BedBack />
        </g>
        {!jumped ? (
          <OtakAt x={ox} y={oy} s={0.6} t={f} eyes="open" droop={0.6} mouth="wavy" nightcap={1} lh={[200, 440]} rh={[200, 440]} />
        ) : null}
        <g transform={`translate(${BX} ${BY}) scale(0.62)`}>
          <Blanket top={jumped ? 0 : -60} t={f} breathe={jumped ? 0 : 1} />
        </g>
        {jumped ? (
          <OtakAt
            x={ox}
            y={oy + (f >= kejut ? hopY(f, kejut, 40, 9) : 0)}
            s={0.6 + 0.26 * ju}
            t={f}
            eyes={wide ? "shock" : awake ? "happy" : "open"}
            droop={awake ? 0 : 0.3}
            mouth={wide ? "grin" : awake ? "grin" : "o"}
            brows={grab ? "determined" : wide ? "raised" : "none"}
            nightcap={f < langsir ? 1 : 0}
            look={[1, -0.3]}
            lh={lh}
            rh={rh}
            lean={grab ? 8 : jumped && f < terus ? -6 : 0}
            squash={(f < bangun + 12 ? 1 + 0.12 * Math.sin(Math.PI * ju) : 1) - wobble(f, bangun + 12, 0.15, 0.9, 0.3) - wobble(f, langsir, 0.08, 0.9, 0.3) + (f >= kejut ? hopSquash(f, kejut, 9) - 1 : 0)}
          />
        ) : null}
        {wide
          ? [0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${370 + Math.cos(i * 1.6) * 170} ${880 + Math.sin(i * 1.6) * 110}) rotate(${f * 6}) scale(${pop(f, kejut + i * 2) * 0.8})`}>
                <SparkleStar r={24} />
              </g>
            ))
          : null}
      </Stage>
    </SceneShell>
  );
};

const RAINBOW = [C.coral, C.yellow, C.teal, C.pink, C.white];

/** Letters in alternating brand colours. */
const Rainbow: React.FC<{ text: string; at: number; f: number; size: number }> = ({ text, at, f, size }) => {
  let li = 0;
  return (
    <div style={{ fontFamily: FONT_KEY, fontWeight: 800, fontSize: size, lineHeight: 1, whiteSpace: "nowrap" }}>
      {[...text].map((ch, i) => {
        if (ch === " ") return <span key={i} style={{ display: "inline-block", width: size * 0.28 }} />;
        const idx = li++;
        const sp = pop(f, at + idx * 1.1, { damping: 9, stiffness: 210, mass: 0.6 });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: f < at + idx * 1.1 ? 0 : 1,
              transform: `translateY(${(1 - sp) * -size * 0.8 + Math.sin(f * 0.25 + idx) * 4}px) scale(${0.3 + 0.7 * sp}) rotate(${(1 - sp) * (idx % 2 ? 24 : -24)}deg)`,
              color: RAINBOW[idx % RAINBOW.length],
              textShadow: outline(11, C.ink, `0px 19px 0 ${C.ink}`),
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// CTA "Dapat catch up? Sila Komen!"
export const S9Cta: React.FC<SceneProps> = ({ f, cam }) => {
  const dapat = F("dapat");
  const sila = F("sila");
  const komen = F("komen");
  const push = clamp01((f - S.s9) / (S.outro - S.s9));
  const point = pop(f, dapat + 4, { damping: 10, stiffness: 200 });
  return (
    <SceneShell
      bg={mixColor(C.cream, C.pink, 0.3)}
      cam={cam}
      push={push}
      focus={[CX, 900]}
      decor={<Decor seed="s9" f={f} kind="dots" colors={[C.coral]} opacity={0.25} />}
      keys={
        <>
          <At y={170}>
            <Rainbow text="DAPAT CATCH UP?" at={dapat} f={f} size={96} />
          </At>
          <At y={320}>
            <Rainbow text="SILA KOMEN!" at={sila} f={f} size={140} />
          </At>
        </>
      }
    >
      <Floor y={1176} />
      <Stage>
        {/* bouncing comment icons */}
        {[
          [150, 800, 0, C.white],
          [300, 680, 6, C.yellow],
          [820, 720, 12, C.teal],
          [760, 900, 18, C.white],
        ].map(([x, y, d, col], i) => (
          <g key={i} transform={`translate(${x} ${(y as number) + hopY((f - dapat - (d as number)) % 18, 0, 34, 18)}) scale(${pop(f, dapat + (d as number), { damping: 8, stiffness: 230 }) * 0.9}) rotate(${Math.sin(f * 0.2 + i) * 6})`}>
            <CommentIcon r={48} color={col as string} />
          </g>
        ))}
        <OtakAt
          x={380}
          y={1170 + hopY(f, sila, 40, 9)}
          s={0.86}
          t={f}
          eyes={f >= komen ? "wink" : "happy"}
          mouth="grin"
          blush={1}
          brows="raised"
          look={[1, 0]}
          lh={[20, 360]}
          rh={[394 + 150 * point, 300 - 40 * point]}
          rItem={
            point > 0.3 ? (
              <g transform="rotate(90)">
                <path d="M 0 -4 L 0 -46" stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
                <path d="M 0 -4 L 0 -46" stroke={C.pink} strokeWidth={10} strokeLinecap="round" />
              </g>
            ) : undefined
          }
          squash={hopSquash(f, sila, 9)}
        />
        {/* arrow toward the comment button (right side) */}
        <DrawPath d="M 640 1010 C 720 1000, 800 1030, 880 1110" f={f} from={dapat + 8} dur={8} color={C.ink} width={13} head headSize={30} />
      </Stage>
    </SceneShell>
  );
};
