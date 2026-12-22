import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

// Palet diambil daripada logo SK Sri Gunung Pulai
export const C = {
  forest: "#06251c",
  emerald: "#0b4a37",
  green: "#1f8a55",
  navy: "#0d1c3a",
  gold: "#efbf4d",
  goldSoft: "#fbe3a3",
  cream: "#fff6e3",
  red: "#c4232e",
} as const;

export const FONT = "'Plus Jakarta Sans', sans-serif";

const handle = delayRender("Memuatkan fon Plus Jakarta Sans");
new FontFace(
  "Plus Jakarta Sans",
  `url(${staticFile("fonts/PlusJakartaSans.woff2")}) format("woff2")`,
  { weight: "200 800" },
)
  .load()
  .then((f) => {
    document.fonts.add(f);
    continueRender(handle);
  })
  .catch((e) => cancelRender(e));
