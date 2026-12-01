# Short 4: Kenapa lima minit lagi tu rasa sedap sangat? (bangun pagi)

Soyaa Soy YouTube Short, 1080x1920, 30 fps, H.264. 51.93 s = voiceover (50.44 s, never trimmed or
re-timed) + Soyaa Soy logo outro. Same series components as the earlier Shorts (Si Otak, captions, logo
outro), with the Soyaa Soy palette (soft pink, yellow, sky blue).

## Render

```bash
npm i
python scripts/make_audio.py          # voice + SFX (+ public/bgm.mp3 if present) -> public/audio/mix.wav
npx remotion render BangunPagi out/short4-bangun-pagi.mp4 --codec=h264 --crf=20 --audio-codec=aac
npx remotion still BangunPagi out/short4-thumbnail.png --frame=84
```

## Timing

Whisper (ms, word timestamps) confirmed the words; word onsets come from CTC forced alignment
(`scripts/align.py` -> `data/aligned.json`, two onsets checked on the waveform) -> `src/timing.ts`.
Captions use the script's spelling (`data/transcript.txt`), 2-4 words per chunk, keywords in pink/yellow.
Scene cues are in `src/cues.ts`.

## Audio

`scripts/make_audio.py` mixes the voice with synthesised SFX placed on each visual event and, if
`public/bgm.mp3` exists, the background music: about -20 LUFS, ducked ~9 dB under the voice, +3 dB in
scene 8, faded out over the whip into the outro. Mastered to -14 LUFS / -1 dBTP.

## Safe zones

Nothing important in the bottom 20% or the right 15% (`SAFE` in `src/theme.ts`).
