// Ambil banyak bingkai dengan satu pelayar: node tools/sampel.mjs BUNDLE DIR SKALA saat,saat,...
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
const [, , url, dir, skala, senarai] = process.argv; fs.mkdirSync(dir, { recursive: true });
const exe = process.env.REMOTION_BROWSER, T = senarai.split(",").map(Number), N = 4;
const br = await Promise.all(Array.from({ length: N }, () => openBrowser("chrome", { browserExecutable: exe })));
const inputProps = { audio: false }; const c = await selectComposition({ serveUrl: url, id: "Kolaj2027", puppeteerInstance: br[0], browserExecutable: exe, inputProps });
let i = 0; await Promise.all(br.map(async (b) => { while (i < T.length) { const n = i++; await renderStill({ composition: c, serveUrl: url, output: `${dir}/${String(n).padStart(3, "0")}.jpg`, frame: Math.min(c.durationInFrames - 1, Math.round(T[n] * 30)), scale: Number(skala), imageFormat: "jpeg", jpegQuality: 88, puppeteerInstance: b, browserExecutable: exe, inputProps, onBrowserLog: (l) => l.type === "error" && console.log(T[n], l.text) }); } }));
await Promise.all(br.map((b) => b.close({ silent: true }))); console.log("siap", T.length, "tempoh", c.durationInFrames / 30);
