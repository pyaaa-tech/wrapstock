import React from "react";
import { C, FONT_KEY } from "../theme";
import { clamp01 } from "../lib/anim";
import { OtakAt } from "./SiOtak";

const INK = { stroke: C.ink, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Fluffy pillow. Origin centre. */
export const Pillow: React.FC<{ w?: number; h?: number; squeeze?: number }> = ({ w = 300, h = 150, squeeze = 0 }) => {
  const sw = w * (1 - 0.08 * squeeze);
  const sh = h * (1 + 0.1 * squeeze);
  return (
    <g>
      <path
        d={`M ${-sw / 2} ${-sh / 2 + 20} Q ${-sw / 2 - 20} 0 ${-sw / 2} ${sh / 2 - 20} Q 0 ${sh / 2 + 18} ${sw / 2} ${sh / 2 - 20} Q ${sw / 2 + 20} 0 ${sw / 2} ${-sh / 2 + 20} Q 0 ${-sh / 2 - 18} ${-sw / 2} ${-sh / 2 + 20} Z`}
        fill={C.white}
        {...INK}
        strokeWidth={9}
      />
      <path d={`M ${-sw / 2 + 30} ${-sh / 2 + 30} Q 0 ${-sh / 2 + 10} ${sw / 2 - 30} ${-sh / 2 + 30}`} stroke={C.sky} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M ${-sw / 2 + 40} ${sh / 2 - 34} Q 0 ${sh / 2 - 16} ${sw / 2 - 40} ${sh / 2 - 34}`} stroke={C.ink} strokeWidth={4} fill="none" strokeDasharray="10 10" opacity={0.35} />
    </g>
  );
};

/** Little heart. Origin centre. */
export const Heart: React.FC<{ r?: number; color?: string }> = ({ r = 24, color = C.coral }) => (
  <path
    d={`M 0 ${r * 0.9} C ${-r * 1.6} ${-r * 0.1}, ${-r * 0.9} ${-r * 1.3}, 0 ${-r * 0.4} C ${r * 0.9} ${-r * 1.3}, ${r * 1.6} ${-r * 0.1}, 0 ${r * 0.9} Z`}
    fill={color}
    stroke={C.ink}
    strokeWidth={Math.max(3, r * 0.2)}
    strokeLinejoin="round"
  />
);

/** Flat four-point sparkle without outline (brand style). */
export const FlatSparkle: React.FC<{ r?: number; color?: string }> = ({ r = 20, color = C.brandPink }) => {
  const k = r * 0.13;
  return <path d={`M 0 ${-r} Q ${k} ${-k} ${r} 0 Q ${k} ${k} 0 ${r} Q ${-k} ${k} ${-r} 0 Q ${-k} ${-k} 0 ${-r} Z`} fill={color} />;
};

/** Smartphone that is booting: spinning Si Otak logo -> slow loader -> laggy app icons. Origin = screen centre. */
export const BootingPhone: React.FC<{ t: number; logoSpin: number; loader: number; apps: number[]; w?: number; h?: number }> = ({
  t,
  logoSpin,
  loader,
  apps,
  w = 320,
  h = 580,
}) => {
  const icons = [C.coral, C.yellow, C.teal, C.pink, C.white, C.yellow, C.teal, C.coral, C.pink];
  return (
    <g>
      <rect x={-w / 2 - 22} y={-h / 2 - 50} width={w + 44} height={h + 100} rx={54} fill={C.teal} {...INK} strokeWidth={10} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#22264A" {...INK} strokeWidth={6} />
      <rect x={-40} y={-h / 2 - 34} width={80} height={14} rx={7} fill={C.ink} />
      {/* boot logo: mini Si Otak, spinning slowly */}
      {apps.length === 0 || apps.every((a) => a <= 0) ? (
        <g transform={`translate(0 ${-60}) rotate(${logoSpin})`}>
          <OtakAt x={0} y={78} s={0.36} t={t} eyes="closed" mouth="flat" />
        </g>
      ) : null}
      {loader > 0 ? (
        <g transform={`translate(0 ${h / 2 - 130}) rotate(${t * 4}) scale(${loader})`}>
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={0} cy={-34} r={7} fill={C.white} opacity={0.2 + (i / 8) * 0.8} transform={`rotate(${i * 45})`} />
          ))}
        </g>
      ) : null}
      {/* app grid */}
      {apps.map((a, i) => {
        if (a <= 0) return null;
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = -w / 2 + 58 + col * ((w - 116) / 2);
        const y = -h / 2 + 90 + row * 120;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${a})`}>
            <rect x={-38} y={-38} width={76} height={76} rx={20} fill={icons[i % icons.length]} stroke={C.ink} strokeWidth={5} />
            {i % 3 === 0 ? <circle r={16} fill={C.white} /> : i % 3 === 1 ? <path d="M -16 10 L 0 -14 L 16 10 Z" fill={C.white} /> : <rect x={-14} y={-14} width={28} height={28} rx={6} fill={C.white} />}
          </g>
        );
      })}
    </g>
  );
};

/** Little map card with a stylised Scandinavia and a pin. Origin centre. */
export const MapCard: React.FC<{ pin: number; t: number }> = ({ pin, t }) => (
  <g>
    <rect x={-190} y={-210} width={380} height={420} rx={30} fill="#BFE6FB" stroke={C.ink} strokeWidth={9} />
    <path
      d="M -40 190 C -90 150, -110 90, -80 40 C -60 0, -70 -40, -40 -80 C -10 -120, 30 -170, 80 -185 C 120 -195, 150 -170, 140 -140 C 120 -100, 90 -80, 80 -40 C 70 0, 40 30, 30 80 C 20 130, 10 170, -40 190 Z"
      fill="#FFE59A"
      stroke={C.ink}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path d="M -120 120 C -150 100, -160 60, -130 40 C -110 30, -100 60, -110 90 Z" fill="#FFE59A" stroke={C.ink} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-170 + i * 30} ${150 - i * 40} q 10 -8 20 0 t 20 0`} stroke={C.white} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
    ))}
    {pin > 0.01 ? (
      <g transform={`translate(10 ${-10 - 40 * (1 - clamp01(pin))}) scale(${pin})`}>
        <ellipse cx={0} cy={4} rx={26} ry={7} fill={C.ink} opacity={0.2} />
        <path d="M 0 0 C -18 -34, -48 -58, -48 -92 A 48 48 0 1 1 48 -92 C 48 -58, 18 -34, 0 0 Z" fill={C.coral} stroke={C.ink} strokeWidth={7} />
        <circle cx={0} cy={-94} r={18} fill={C.white} stroke={C.ink} strokeWidth={5} />
        <g transform="translate(0 -176)">
          <rect x={-104} y={-34} width={208} height={62} rx={31} fill={C.ink} />
          <text x={0} y={13} textAnchor="middle" fontFamily={FONT_KEY} fontWeight={800} fontSize={40} fill={C.yellow}>
            SWEDEN
          </text>
        </g>
      </g>
    ) : null}
    <g opacity={0.5 + 0.5 * Math.sin(t * 0.2)}>
      <circle cx={-150} cy={-170} r={5} fill={C.white} />
    </g>
  </g>
);

/** Giant wagging finger ("tak boleh"). Origin = wrist (bottom), points up. */
export const BigFinger: React.FC = () => (
  <g>
    <path d="M -80 160 L -80 40 Q -80 -10 -40 -10 L 40 -10 Q 80 -10 80 40 L 80 160 Z" fill={C.pink} stroke={C.ink} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -34 -6 L -34 -230 Q -34 -270 0 -270 Q 34 -270 34 -230 L 34 -6" fill={C.pink} stroke={C.ink} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -20 -236 Q 0 -256 20 -236 L 20 -200 Q 0 -190 -20 -200 Z" fill={C.white} opacity={0.75} />
    <path d="M -80 60 Q -40 40 -10 60 M -80 100 Q -40 80 -10 100" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
    <rect x={-100} y={150} width={200} height={70} rx={20} fill={C.teal} stroke={C.ink} strokeWidth={12} />
  </g>
);

/** Comment-bubble icon ("..."). Origin centre. */
export const CommentIcon: React.FC<{ r?: number; color?: string }> = ({ r = 50, color = C.white }) => (
  <g>
    <path d={`M ${-r} ${-r * 0.6} Q ${-r} ${-r} ${-r * 0.6} ${-r} L ${r * 0.6} ${-r} Q ${r} ${-r} ${r} ${-r * 0.6} L ${r} ${r * 0.3} Q ${r} ${r * 0.7} ${r * 0.6} ${r * 0.7} L ${-r * 0.1} ${r * 0.7} L ${-r * 0.5} ${r * 1.1} L ${-r * 0.4} ${r * 0.7} L ${-r * 0.6} ${r * 0.7} Q ${-r} ${r * 0.7} ${-r} ${r * 0.3} Z`} fill={color} stroke={C.ink} strokeWidth={Math.max(5, r * 0.12)} strokeLinejoin="round" />
    {[-1, 0, 1].map((i) => (
      <circle key={i} cx={i * r * 0.42} cy={-r * 0.15} r={r * 0.13} fill={C.ink} />
    ))}
  </g>
);

/** Simple sun icon (used instead of an emoji, which headless Chrome cannot draw). Origin centre. */
export const SunIcon: React.FC<{ r?: number; t?: number }> = ({ r = 46, t = 0 }) => (
  <g>
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M 0 ${-r * 1.25} L 0 ${-r * 1.65}`} transform={`rotate(${i * 36 + t * 2})`} stroke={C.yellow} strokeWidth={r * 0.2} strokeLinecap="round" />
    ))}
    <circle r={r} fill={C.yellow} stroke={C.ink} strokeWidth={r * 0.16} />
    <path d={`M ${-r * 0.4} ${-r * 0.05} q ${r * 0.1} ${-r * 0.16} ${r * 0.2} 0 M ${r * 0.2} ${-r * 0.05} q ${r * 0.1} ${-r * 0.16} ${r * 0.2} 0`} stroke={C.ink} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
    <path d={`M ${-r * 0.3} ${r * 0.25} Q 0 ${r * 0.5} ${r * 0.3} ${r * 0.25}`} stroke={C.ink} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
  </g>
);
