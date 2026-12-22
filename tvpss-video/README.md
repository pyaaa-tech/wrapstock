# Video TVPSS SK Sri Gunung Pulai 2027

Video "Kembali ke Sekolah 2027", 1920x1080, 30fps, 3:12. Dibina dengan Remotion (garis masa utama),
HyperFrames (babak sukan dan petikan) dan FFmpeg (audio dan pengekodan akhir).

## Fail utama

| Fail | Kegunaan |
| --- | --- |
| `src/timeline.ts` | Masa, imej, zoom dan peralihan setiap babak; teks lower third |
| `src/config.json` | Masa mula suara, jeda loceng, akord akhir, tempoh video |
| `src/sfx.json` | Senarai kesan bunyi: `hit` = saat puncak bunyi |
| `src/captions.json`, `src/sari-kata.srt` | Sari kata dengan masa setiap perkataan |
| `hyperframes/hormat`, `hyperframes/petikan` | Babak HyperFrames |
| `tools/` | Sari kata, BGM, loceng, adunan audio, langkah akhir FFmpeg |

## Media yang tidak dikomit

Repositori ini awam, jadi imej murid, rakaman suara dan video logo tidak disertakan. Letakkan semula di:

- `public/img/`: `01-pagar.jpg`, `02-perhimpunan.jpg`, `03-kelas.jpg`, `04a-koridor.jpg`, `04b-loceng.jpg`,
  `05-tong-sampah.jpg`, `06-salam-pakcik.jpg`, `07-kantin.jpg`, `09-gotong-royong.jpg`, `11-salam-guru.jpg`
- versi kabur 960x540 (`gblur=sigma=14`): `01-pagar-blur.jpg`, `02-perhimpunan-blur.jpg`, `09-gotong-royong-blur.jpg`
- `public/video/`: `logo-intro.mp4`, `logo-outro.mp4`, `hf-hormat.mp4`, `hf-petikan.mp4`
- `public/icons/logo-sksgp.png` dan `hyperframes/petikan/assets/kelas-blur.jpg`

## Masukkan gambar sukan sebenar

1. Simpan gambar 2688x1512 sebagai `public/img/08-sukan.jpg`.
2. Tukar `ADA_GAMBAR_SUKAN` kepada `true` dalam `src/timeline.ts`.
3. Render semula.

## Bina semula

```bash
npm install
python tools/make_captions.py suara.mp3 whisper.json src/captions.json
python tools/make_bgm.py src/config.json bgm.mid
fluidsynth -ni -g 0.6 -R 1 -r 48000 -F bgm.wav FluidR3_GM.sf2 bgm.mid
python tools/mix_audio.py suara.mp3 bgm.wav logo_flow.mp4
npx remotion render TVPSS2027 out/visual.mp4 --muted --crf=18
tools/finish.sh out/visual.mp4 public/audio/mix.wav out/TVPSS-SKSGP-2027.mp4
```

Python perlukan `numpy soundfile pyloudnorm mido`.

## Sumber dan lesen

- Ikon 3D: Microsoft Fluent Emoji (MIT) melalui `@lobehub/fluent-emoji-3d`
- Fon: Plus Jakarta Sans (SIL OFL)
- SFX whoosh, pop, chime, sparkle, impact: Pixabay Content License (pakej HyperFrames)
- Loceng sekolah dan bunyi kunci logam: disintesis khas untuk video ini
- BGM: gubahan asli melalui `tools/make_bgm.py`, dimainkan dengan FluidR3 GM (MIT)
- Remotion percuma untuk individu, organisasi bukan untung dan pasukan sehingga 3 orang; semak lesen untuk kegunaan lain
