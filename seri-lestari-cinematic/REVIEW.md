# Seri Lestari Spa: cinematic new-logo reveal · review notes

**Output:** `out/seri-lestari-cinematic.mp4`, 1080×1920, 30 fps, 600 frames, 20.0 s, H.264 + AAC. Audio measures −14.4 LUFS with a −1.2 dBFS peak.
**Share copy:** `out/seri-lestari-cinematic-share.mp4`, CRF 25, 52 MB.
**Apple Motion:** not available in this Linux session. The film is built in HyperFrames, and `MOTION_GUIDE.md` is a shot-by-shot native rebuild recipe.

## What made v1 look basic, and what changed

| v1 problem | v2 fix |
| --- | --- |
| Flat colour fields | Lit burgundy silk with a hidden damask that only the moving light reveals |
| One small fade or blur per scene | Every scene has a hero move plus camera motion |
| No depth | 3D card entrance, a tilted ornamental ring, foreground dust, a halo and shadow pool, a camera push into the hit |
| Old → new was a cut | The light blade consumes the old card and turns it into particles. They change from the old colours to gold, orbit, and land on the new logo's own pixels exactly on the drum hit. |
| No light | Travelling key light, god rays, anamorphic streaks, a bloom and shockwave on the hit, a metallic light sweep across the logo (twice) |
| Music only | Riser into the hit, bass impact on the reveal, whooshes on the light moves, shimmer under the sweeps |

## Measured

- `check` passes. Remaining warnings: text-box safe-zone checks on full-width centred boxes (the glyphs sit inside x 140–940), plus one 0.07 s tween overlap that I fixed.
- **Hit timing:** the audio dips to −16 dB RMS at 11.9 s and jumps to −9 dB at 12.0 s, while the logo lands at 12.025 s.
- **Frames:** I looked at stills at 0, 0.6, 1.4, 2.4, 3.9, 5.2, 6.45, 7.6, 8.4, 9.0, 10.9, 11.85, 12.06, 12.5, 12.6, 13.4, 13.6, 15.6, 15.8, 16.6, 18.4, 18.6 and 19.6 s, and at 11 frames pulled from the final MP4.
- **Audio:** measured, not heard.

## Weakest moments

- 12.06 s: for two frames the bloom lifts the whole frame toward pink. It is intentional, but it could be warmer.
- In the orbiting phase (8–10 s), the particle cloud reads as a flat disc. A second, smaller depth layer would help.
- The old logo's soft white background is part of the supplied file, so the card shows it as is.
