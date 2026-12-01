import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const C = {
  cream: "#FFF4E0",
  ink: "#1B1B3A",
  coral: "#FF6FA0", // hot pink accent (Soyaa Soy palette)
  teal: "#4FB6F0", // sky blue (Soyaa Soy palette)
  sky: "#BFE6FB",
  brandPink: "#EF85A0",
  yellow: "#FFD23F",
  pink: "#FF9EB5",
  pinkDark: "#E9708F",
  pinkLight: "#FFC4D3",
  white: "#FFFFFF",
  paper: "#FFFDF7",
  gray: "#B9B4C7",
} as const;

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const OUTRO_START = 1514; // 50.47 s: programme ends, brand outro lands (voiceover is 50.44 s, never trimmed)
export const DURATION = 1558; // 51.93 s = voice + ~1.5 s logo outro

// Safe zones (Shorts UI): keep the bottom 20% and the right 12% clear.
export const SAFE = {
  left: 64,
  right: Math.floor(W * 0.85), // 918: right 15% kept clear for the like/comment buttons
  keyTop: 150,
  keyBottom: Math.floor(H * 0.35), // 672
  capCenter: Math.round(H * 0.66), // 1267 (captions sit at ~62-70%)
  bottomClear: Math.floor(H * 0.8), // 1536
};
export const CX = Math.round((SAFE.left + SAFE.right) / 2); // horizontal centre of the safe area

export const FONT_KEY = "Baloo2";
export const FONT_CAP = "Poppins";

loadFont({ family: FONT_KEY, url: staticFile("fonts/baloo-2-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: FONT_CAP, url: staticFile("fonts/poppins-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: FONT_CAP, url: staticFile("fonts/poppins-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: FONT_CAP, url: staticFile("fonts/poppins-latin-800-normal.woff2"), weight: "800" });
