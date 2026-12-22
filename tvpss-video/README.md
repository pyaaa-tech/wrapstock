# Video TVPSS SK Sri Gunung Pulai 2027

Video "Kembali ke Sekolah 2027", 1920x1080, 30fps. Ada dua komposisi Remotion:

| Komposisi | Gaya | Tempoh |
| --- | --- | --- |
| `Kolaj2027` (versi 3, terkini) | Kolaj kertas: maskot, watak murid, ikon pelekat, teks besar ikut suara | 2:53 |
| `TVPSS2027` (versi 2) | Sinematik: gambar penuh, lower third, sari kata, babak HyperFrames | 3:12 |

## Versi 3 (`src/kolaj/`)

| Fail | Kegunaan |
| --- | --- |
| `Kolaj.tsx` | Senarai babak, masa mula dan jenis peralihan |
| `Babak1.tsx`, `Babak2.tsx` | Isi setiap babak |
| `Watak.tsx` | Maskot (pensel, jam, buku, hati...) dan enam watak murid, dilukis dengan SVG |
| `Teks.tsx` | Teks yang muncul ikut perkataan; `#` hijau, `$` emas, `!` merah, `^` biru, `*` warna aksen |
| `words.json` | Masa setiap perkataan selepas jeda dipotong |

```bash
npm install
python tools/potong_jeda.py suara.mp3 src/captions.json suara_v3.wav src/kolaj/words.json
python tools/subjek.py DIR_POTONGAN          # potongan orang (alfa PNG) jadi pelekat
python tools/ikon.py DIR_FLUENT && python tools/kertas.py
python tools/make_bgm_v3.py src/kolaj/words.json bgm3.mid
fluidsynth -ni -g 0.6 -R 1 -r 48000 -F bgm3.wav FluidR3_GM.sf2 bgm3.mid
python tools/mix_v3.py suara_v3.wav bgm3.wav logo_flow.mp4
npx remotion render Kolaj2027 out/visual3.mp4 --props='{"audio":false}' --muted --crf=17
tools/finish.sh out/visual3.mp4 public/audio/mix-v3.wav out/TVPSS-SKSGP-2027-v3.mp4
```

`tools/sampel.mjs` mengambil banyak bingkai sekali gus untuk semakan pantas.

## Versi 2: fail utama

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
- `public/sub/*.webp`: potongan orang dan loceng (versi 3)
- `public/icons/logo-sksgp.png` dan `hyperframes/petikan/assets/kelas-blur.jpg`

## Versi 2: masukkan gambar sukan sebenar

1. Simpan gambar 2688x1512 sebagai `public/img/08-sukan.jpg`.
2. Tukar `ADA_GAMBAR_SUKAN` kepada `true` dalam `src/timeline.ts`.
3. Render semula.

## Versi 2: bina semula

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
- Fon: Plus Jakarta Sans dan Montserrat (SIL OFL)
- SFX whoosh, pop, chime, sparkle, impact: Pixabay Content License (pakej HyperFrames)
- Loceng sekolah dan bunyi kunci logam: disintesis khas untuk video ini
- BGM: gubahan asli melalui `tools/make_bgm.py` dan `tools/make_bgm_v3.py`, dimainkan dengan FluidR3 GM (MIT)
- Remotion percuma untuk individu, organisasi bukan untung dan pasukan sehingga 3 orang; semak lesen untuk kegunaan lain
