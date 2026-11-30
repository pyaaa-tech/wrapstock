# Seri Lestari Spa: building the new-logo reveal in Apple Motion

This guide rebuilds the rendered HyperFrames film (`out/seri-lestari-cinematic.mp4`) natively in **Apple Motion 5.x on a Mac**, using Motion's own 3D groups, camera, lights, emitters, replicators and behaviors. Use the rendered MP4 as the reference: every time below matches it to the frame.

> Honest note: this session runs on Linux, where Apple Motion can't run. The film was built and rendered with HyperFrames. This guide is how a Motion artist recreates it natively. Nothing here has been opened in Motion yet.

---

## 0. Assets (all in `assets/`)

| File | What it is | Use in Motion |
| --- | --- | --- |
| `logo-gold.png` | New logo, gold artwork on a transparent background (608 × 321). Every gold pixel is identical to the supplied logo; only the black ground was removed. | Hero logo, light-sweep mask, emitter shape source |
| `logo-baru.jpg` / `logo-baru-maroon.png` | The new logo as supplied (black ground), and the maroon-ground version | Reference only |
| `logo-lama.png` | Old logo (447 × 447) | Scene 2 framed card |
| `silk-base.jpg` / `silk-lit.jpg` | Burgundy silk plate (1240 × 2200), unlit and gold-lit. The lit version reveals a hidden ornamental damask. | Background, light reveal |
| `lagu-full.wav` | Music, full track (20.0 s), levelled to about −15 LUFS | Soundtrack |
| `sfx/*.mp3` | Bass impact, cinematic whoosh, riser, short whoosh, shimmer. Pixabay licence, no attribution required. | Sound design |
| `fonts/GildaDisplay-Regular.ttf`, `PinyonScript-Regular.ttf`, `TenorSans-Regular.ttf` | Typography: **Gilda Display** (headlines and sentences), **Pinyon Script** (only the hero words "Perjalanan." and "baharu."), **Tenor Sans** (small spaced capitals) | Install on the Mac first |

**Palette:**

| Name | Hex | Role |
| --- | --- | --- |
| Deep wine | `#12020A` | Background, shadows |
| Burgundy | `#3E0A16` | Silk, mid |
| Maroon | `#5A1220` | Silk, light |
| Champagne | `#EAD3A4` | Lines and labels |
| Antique gold | `#A07C45` | Frame lines |
| Ivory | `#F3E6CF` | Body text |

## 1. Project setup

- **New project:** custom size 1080 × 1920, square pixels, 30 fps, duration 20:00 (600 frames), background black.
- **Render menu:** set Motion Blur on (samples 8, shutter angle 180°) and turn Lighting, Shadows and Reflections on. Keep Field Rendering off.
- **Beat markers:** import `lagu-full.wav` and add timeline markers at the beats: 3.035, 6.05, 7.415, 10.445, **12.025 (THE HIT)**, 12.775, 14.275, 15.765, 17.265, 18.025.
- **Keyframe easing:** Motion's default interpolation is Bezier. In the Keyframe Editor, shape every curve as described per shot. The aim is long ease-outs on arrivals and ease-ins on exits. Avoid Linear except for rotations.

### Layer tree (top to bottom)

```
GRADE (2D)          – vignette, top/bottom falloff, film grain
TEXT (2D)           – one group per line (T1, CAPTION, T3, T4, T5, T6)
FX (3D group)       – Light Blade, Particles (emitters), Anamorphic Streaks, Bloom, Shock Ring
HERO (3D group)     – Logo Halo, logo-gold.png, Sheen
RING (3D group)     – ornamental ring
OLD CARD (3D group) – card, frame lines, old logo, glass glare
WORLD (3D group)    – silk-base, silk-lit + mask, God Rays, Air Glow
Camera              – the one camera everything is shot through
Lights              – Key Spot (warm), Fill Ambient
```

## 2. The world (background) · 0–20 s

1. **Silk:** put `silk-base.jpg` in the WORLD group (3D). Place `silk-lit.jpg` exactly above it.
2. **Light reveal:** on `silk-lit`, add an **Image Mask** from a soft white **Circle** shape (feather 300, about 1000 × 1250). Animate the mask's position along this path, with Bezier ease-in-out:

   | Time (s) | Position | Opacity |
   | --- | --- | --- |
   | 0.0 | top-left (330, 470) | 80 % |
   | 2.8 | bottom-right (1120, 1120) | 95 % |
   | 3.95 | over the card (540, 560) | 62 % |
   | 6.95 | right of centre (860, 860) | 70 % |
   | 8.7 | centre (540, 860) | 50 % |
   | 11.9 | centre | 22 %; the world darkens before the reveal |
   | 12.025 | centre | 100 %; jumps, mask scale 130 %, on the hit |
   | 13.6 | (540, 640) | 42 %; settles above the logo |
   | 15.6 | (540, 1380) | 50 %; warm from below |
   | 18.6 | (540, 600) | 45 % |

3. **Volumetric air:** add a **Light Rays** filter (or a large soft Circle in champagne `#FFD28C` at 20 %, Blend Mode **Screen**) that follows the same path. Link its position to the mask with a **Link** parameter behavior.
4. **God rays:**
   - **Opening:** a duplicate of the light circle with the **Light Rays** filter (Amount about 60, Glow about 1.2) placed top-left. Opacity 0 → 55 % over 0.1–1.5 s, then → 0 by 3.3 s.
   - **After the hit:** a second Light Rays source centred on the logo. Opacity 70 % at 12.025, easing to 32 % by 14.2. Add a **Spin** behavior of 10° over the rest of the film.
5. **Camera** (one camera; add a **Framing** target only if you want it):

   | Time (s) | Move |
   | --- | --- |
   | 0 → 3.0 | Dolly in slightly: Z −120 → −40, roll −1.2° → 0. Use **Dolly** and **Sweep** behaviors, or keyframes with ease in-out. |
   | 3 → 6 | Drift down 40 px |
   | 6 → 10.4 | Roll 0 → 1.4°, truck right 50 px |
   | **10.445 → 12.025** | Push in 7 % with a strong ease-in (accelerating into the hit) |
   | **12.025 → 13.4** | Snap back to rest with a long ease-out (feels like the shockwave) |
   | 14.275 → 16.9 | Tilt down about 50 px |
   | 17.265 → 20 | Slow 5 % push to the end |

## 3. Shot by shot

### Scene 1: the teaser (0.0–3.035)

- **"SEBUAH / PERJALANAN."** Two text layers in Cormorant Garamond Medium, 64 pt, all caps, centred at y 800 and 892.
  - **Fill:** a gradient (antique gold → champagne → ivory highlight → champagne → antique gold). Animate the gradient's offset 100 % → 0 % from 0.05 to 2.75 s, so the sheen rides with the light.
  - **Reveal:** add **Text > Text Tracking** (tracking 62 % → 34 % over 2.3 s, ease-out). Add **Sequence Text** (Opacity 0 → 100, Blur 6 → 0; Spread 3; Traverse "Inside Out"; 2.3 s).
  - **Exit:** at 2.66–2.98 s, Opacity → 0 and Blur → 12, with tracking opening to 46 %.
- **Ornament:** a thin champagne line (1 px), 100 px each side of a small diamond, at y 722. Use **Write On** from the centre, 0.6–1.8 s.
- **Anamorphic streak:** a 1600 × 3 px horizontal line with a Glow filter (radius 14, opacity 22 %), Screen blend. It travels with the light, top-left → bottom-right, 0.05–2.8 s. Opacity peaks at 85 % around 1.2 s.
- **Dust:** an **Emitter** of soft circles (10–56 px, Gaussian Blur 12), Birth Rate 2, Life 20 s, Speed 10–20 upward, Opacity 3–9 %, depth-randomised in 3D. It runs the whole film.
- **Sound:** `whoosh-cinematic.mp3` from 0.0 s (In point 1.05 s into the file), volume about −7 dB, fading out over 0.6 s.

### Scene 2: the old identity (3.035–6.05)

- **Card:** a 600 × 700 rectangle, centred at (540, 820), with an ivory gradient (`#F7F0E3` → `#E6D8BF`). Add Drop Shadow (opacity 55 %, distance 50, blur 90).
  - **Frame lines:** two inset rectangles, 18 px (1.6 px stroke) and 27 px (0.8 px stroke), in antique gold. Add a corner flourish at each corner.
  - **Old logo:** `logo-lama.png` at 480 × 480, 60 px from the top. Mask it with a rectangle that opens from a centre slit (0.55–1.85 s after the scene start, ease-out). It opens like a display case.
- **Arrival:** in the 3D group, from 3.035 to 5.035: Position Z −620 → 0, Rotation X 26° → 0°, Y +90 → 0, Opacity 0 → 100, Blur 16 → 0. Use one long ease-out curve, about 1/8 of the curve to reach 80 %.
- **Line draw:** **Write On** on the frame strokes, 3.3–4.9 s, staggered 0.12 s.
- **Glass reflection:** a 112° diagonal white gradient band (32 % peak), Screen blend, masked to the card. Slide it across from 4.4 to 6.0 s.
- **Caption:** "Terima kasih, wajah lama." in Cormorant Italic, 60 pt, ivory, at y 1226. **Sequence Text** by word: Opacity, Y +26 → 0, Blur 10 → 0, from 4.0 s. Exit at 5.6 s.
- **Hold:** scale the card 100 → 101.5 % from 4.9 to 6.0 s. This is the "museum" settle.
- **Sound:** `whoosh-short.mp3` at 3.0 s, about −10 dB.

### Scene 3: the transformation (6.05–10.445)

- **Light blade (6.0–7.05):** a vertical light, made of a 4 px core rectangle (ivory) plus 26, 90 and 240 px soft copies (Gaussian Blur, Screen, 30 / 16 / 8 %). Animate X 180 → 900 from 6.05 to 6.95, ease in-out. Opacity follows a bell curve.
- **The card dissolves behind the blade:** animate a rectangle Image Mask's left edge on the card **to the same X keyframes as the blade**. The card is consumed exactly where the light passes.
- **Particles become the story** (the heart of the piece):
  1. **Emitter A ("old → gold"):** Shape: Image, source `logo-lama.png`, Emit at Points: on, with about 950 points. **Birth:** keyframe the emitter's mask, or use Sequence Replicator timing, so particles are born as the blade passes left → right. **Cells:** 1–3 px soft dots. Color Mode "Take Color" from the image, then **Color over Life** → champagne `#EAD3A4` within 1.5 s. The old teal and violet turn to gold.
  2. **Emitter B:** about 450 ivory particles from the card rectangle, same timing.
  3. **Behaviors on both:**
     - **Orbit Around** a null at (540, 860), tilted 65° on X so the orbit reads as a disc in perspective. Strength about 30.
     - **Vortex** (light) for the swirl.
     - **Drag** 0.4.
     - **Random Motion** amount 8.
     - A **Wind** puff up and to the right for the first 1.5 s after release.
  4. **Motion blur:** with Render ▸ Motion Blur on, the streaks come for free.
- **Ornamental ring (6.9–12.0):**
  - **Build:** a **Replicator** of a small diamond-and-dots cell (24 copies) on a 400 px circle, plus two thin circles (400 and 374 px), and an inner ring of 12 leaf cells at 250 px.
  - **Tilt and draw:** put the RING group in 3D at Rotation X 65°, matching the particle disc. Use **Write On** on the circles from 7.0 to 8.4 s. Fade the cells in from 7.8 s.
  - **Spin:** with a **Spin** behavior, the outer ring turns +60° and the inner ring −95° over the scene. Use linear rotation.
- **Text:** "Setiap perjalanan / membawa perubahan." in Cormorant Italic, 66 pt, ivory, at y 1262. **Sequence Text** with Y offset from below and a rectangle mask per line, so each word rises out of its own baseline. Start on 7.415 with a 0.11 s spread. Exit up and blurred at 9.8 s.
- **Sound:** `whoosh-cinematic.mp3` again for the blade: start 5.15 s, In point 1.2 s, so its swell peaks as the blade crosses at 6.5 s. Add `riser.mp3` from **7.875 s**, trimmed at 4.15 s into the file, so it cuts exactly at 12.025.

### Scene 4: the hero reveal (10.445–14.275)

- **Gather (10.445 → 12.025):**
  - **Particles converge:** add an **Attractor** behavior targeting the logo. Ramp its Strength 0 → max with an ease-in curve, and shrink the Orbit radius to 45 %. For the exact "particles form the logo" look, use a third emitter (C) with Shape: Image, `logo-gold.png`, Emit at Points. Fade C in from 11.2 s while A and B fade out, so the cloud resolves into the logo shape exactly on **12.025**.
  - **Ring:** the RING group scales 100 → 20 % with an ease-in and fades out at 11.7–12.0.
  - **Core glow:** a soft champagne circle grows at the centre (60 → 280 px, opacity 0 → 60 %), ease-in, peaking on the hit.
- **THE HIT (12.025):**
  - **`logo-gold.png`:** opacity 0 → 100 in 0.55 s with Blur 6 → 0. Scale 98 → 100 %, Rotation X 5° → 0° and Rotation Y −7° → 0° over 1.5 s (ease-out), in a 3D group. It settles with weight. Particles stop and fade over 0.45 s; 20 % drift outward as embers and fade over 1.6 s.
  - **Bloom:** a radial gradient disc (ivory → champagne → transparent), scale 15 → 50 % in 4 frames, then → 170 % and opacity → 0 over 1.2 s. Use **Bloom** or **Glow** at moderate settings, never blown out.
  - **Anamorphic flare:** a full-width 3 px line at y 860, Scale X 5 → 135 % in 0.9 s, fading 1.1 s.
  - **Shock ring:** a 2.5 px circle, radius 110 → 980 px, fading over 1.5 s with expo ease-out.
  - **Exposure lift:** a gold solid (`#FFCE8C`) in Screen at 16 %, about 2 frames on, 0.38 s off.
- **Light sweep (12.33–13.43):** duplicate `logo-gold.png`, set Blend Mode to **Add** or Screen, and use the original as its **Image Mask** (alpha). Inside, put a 100° white gradient band (72 % peak) and slide it left → right. This is the metallic catch, and the artwork itself never changes.
- **Depth:** a dark burgundy radial pool behind the logo (`#16020A` at 62 % → transparent), so the gold separates from the lit silk. The logo has a Drop Shadow (distance 18, blur 30, 55 %).
- **Camera push:** the HERO group scales 100 → 105 % from 13.5 to 14.2, sine ease.
- **Text:** "Memperkenalkan identiti baharu kami." in Cormorant Italic, 48 pt, at y 1130.
  - A 200 px rule above it grows from the centre at 12.45.
  - The text resolves from the centre outward with **Text Tracking** 32 % → 4 % and Blur 8 → 0, from 12.52 for 1.5 s.
  - It exits at 14.0.
- **Sound:** `impact-bass-1.mp3` at **12.0 s**, about −9 dB, fading out over 1.1 s. `sparkle.mp3` at 12.3 s, about −13 dB, under the light sweep.

### Scene 5: the brand statement (14.275–17.265)

- **Logo rises:** the HERO group moves Y −330 and scales to 68 % over 14.275–15.475. Use one ease-in-out curve, so it rises to the upper third. Add `whoosh-short.mp3` at 14.2 s, about −12 dB.
- **Divider:** a diamond scales up at 14.575, and two 150 px lines draw outward from it (Write On, 14.625–15.725) at y 754.
- **"Wajah baharu.":**
  - **Style:** Cormorant Italic, 116 pt, with the gold gradient fill, at y 790.
  - **Reveal:** a soft **light wipe**, i.e. a feathered rectangle mask moving left → right with a −26 px X drift, from 14.68 for 1.4 s.
  - **Sheen:** the gradient offset sweeps from 14.9 for 2 s.
- **"Sentuhan yang sama.":** Cormorant Italic, 64 pt, ivory, at y 950, with the same wipe from 15.38.
- **Exit:** all of it blurs out from 16.95 to 17.25.

### Scene 6: the end card (17.265–20.0)

- **Logo returns:** the HERO group moves to Y −60 and scale 92 % over 17.265–18.565 (ease-in-out), ending centred at y 800.
- **Frame:** four thin corner brackets (rectangle x 150–930, y 470–1240), drawn with Write On from 17.8.
- **Divider:** at y 1060, drawn from 17.69.
- **Text:**
  - "BATU PAHAT, MALAYSIA": Cormorant Medium, 34 pt, champagne, tracking 34 %, at y 1088.
  - "PENGUMUMAN RASMI · 2026": 28 pt, at y 1152.
  - Both use Text Tracking 70 % → 34 % and Blur 8 → 0, from 17.585, staggered 0.12 s.
- **Final light sweep:** repeat the masked sweep on the logo from **18.0 to 19.2**, on the beat. A faint anamorphic streak crosses at the same time. Add `sparkle.mp3` at 17.98 s, about −17 dB.
- **Hold:** hold to 20.0 s while the music fades out over the last 1.2 s.

## 4. Grade

- **Top and bottom falloff:** black gradients, 55 % at the top fading out by 16 % of the height, and 60 % at the bottom fading out by 20 %.
- **Vignette:** radial, 85 % at the corners.
- **Grain:** add **Noise Dissolve**, or an animated noise generator at 11 % in Overlay. Its random seed should change every frame.

## 5. Safe zones (TikTok, Reels, Facebook)

Keep every word and the logo inside x 140–940 and y 220–1500. All positions above already do.

## 6. Export

- **Share ▸ Export Movie:** H.264, 1080 × 1920, 30 fps, Quality "Best", audio AAC 48 kHz stereo.
- **Check the file:** 600 frames, 20.0 s. The audio should measure about −14 LUFS with true peak ≤ −1 dBTP. Use Compressor's loudness tools, or run `ffmpeg -af ebur128`.


## Typography update

The film now uses **Gilda Display** everywhere the shots above say "Cormorant" or "Cormorant Italic", with these exceptions:

- "Perjalanan." (Scene 1, 150 pt) and "baharu." (Scene 5, 150 pt) are set in **Pinyon Script**. Don't animate tracking on the script words: it breaks the letter joins.
- "SEBUAH" is Gilda Display, 44 pt, tracked 34 %.
- The end-card labels are **Tenor Sans**: 30 pt for the place line and 24 pt for the announcement line.

## Batik ornament cascades (added)

The film now has an **original batik ornament cascade** on both sides. It is drawn as vector art in `compositions/orn.html`, generated by `tools/gen_orn.py`. It is not traced from any reference image.

**Motifs:**
- Layered flowers (bunga) with gold canting-line petals.
- Small six-petal flowers.
- Striped leaves (daun).
- Boteh (paisley).
- Awan-larat scroll tendrils with spiral ends.
- Small spiral curls.
- Dotted trails ending in a five-point star.

**Palette:** gold `#D9B878` lines over wine `#7A1E2E`, rose `#9C3A48` and deep wine `#5A1220`, with a dark `#1C0309` outline under each shape.

**In Motion:** export `orn.html`'s SVG to Illustrator or Affinity, one layer per motif. Import it into a 3D group behind the HERO and OLD CARD groups (above WORLD), with a Drop Shadow (distance 8, blur 12, 55 %).

**Animation:**

| Time (s) | What happens |
| --- | --- |
| Intro, 0.0 → 2.5 | Each motif grows in: Scale 0 → 100 % with Rotation −35° → 0°, expo ease-out, 1.3 s. The order is top → bottom and edge → inward, with the right side 0.2 s behind. Tendrils and curls use **Write On**. Trail dots appear one by one, 0.055 s apart. |
| Throughout | A gentle **Oscillate** on rotation, ±1.5–4.5° with periods of 4.5–8 s. Big flowers also spin very slowly, ±0.9° per second. |
| Presence | Group opacity: 100 % during the teaser; 55 % at 3.1; 32 % at 5.9; 12 % by 11.8 (anticipation); **100 % on the hit at 12.0**; 72 % by 14.2; 60 % at 14.275; 88 % at 17.265. |
| Hit bloom, 12.025 → about 12.8 | Every flower swells +17 % and turns +16°, rippling outward from the logo centre (delay proportional to distance, up to 0.75 s). Leaves and paisleys swell +9 %. |
| End bloom, 17.95 → 18.5 | A smaller swell (+8 %, +9°) sweeps top → bottom with the final light sweep. |
| Clearance | The left and right bands slide outward 44 px during the teaser, back to 0 px for the old card and transformation, then 92 px from 11.9 s, so the wide title, the logo and its lines stay clear. |
