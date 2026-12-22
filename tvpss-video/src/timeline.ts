import { staticFile } from "remotion";
import config from "./config.json";

export const FPS = config.fps;
export const DURATION = Math.round(config.duration * FPS);
export const f = (sec: number) => Math.round(sec * FPS);

/** Letakkan gambar sukan sebenar di public/img/08-sukan.jpg dan tukar kepada true. */
export const ADA_GAMBAR_SUKAN = false;

/** [pusat x, pusat y, zum] - pecahan imej; zum 1 = seluruh lebar imej */
export type View = [number, number, number];
export type Transition = "dissolve" | "wipe" | "slide" | "zoom" | "cut";

export type Shot = {
  id: string;
  /** titik tengah peralihan masuk, saat mutlak */
  at: number;
  tr: Transition;
  d: number;
  img?: string;
  video?: string;
  scene?: "tajuk" | "peringatan" | "azam5" | "kembali" | "outro" | "logo";
  azam?: { n: number; title: string; icon: string };
  from?: View;
  to?: View;
  accel?: boolean;
  square?: boolean;
  shake?: boolean;
  /** gelapkan sedikit bahagian bawah */
  dim?: number;
};

const I = (n: string) => staticFile(`img/${n}.jpg`);

/** 01-pagar: papan tanda berejaan salah berada di x < 0.405, jadi tepi kiri setiap bingkai mesti > 0.408 */
export const SHOTS: Shot[] = [
  { id: "00 Intro logo Flow", at: 0, tr: "cut", d: 0, scene: "logo" },
  { id: "01a Pagar", at: 7.5, tr: "dissolve", d: 0.8, img: I("01-pagar"), from: [0.71, 0.29, 1.71], to: [0.685, 0.55, 1.85] },
  { id: "01b Tajuk", at: 14.45, tr: "dissolve", d: 0.5, scene: "tajuk" },
  { id: "01c Salam di pagar", at: 17.4, tr: "wipe", d: 0.8, img: I("01-pagar"), from: [0.7, 0.57, 1.95], to: [0.75, 0.57, 2.2] },
  { id: "02a Perhimpunan", at: 24.75, tr: "wipe", d: 0.8, img: I("02-perhimpunan"), from: [0.5, 0.5, 1.0], to: [0.5, 0.46, 1.14] },
  { id: "02b Barisan murid", at: 33.75, tr: "dissolve", d: 0.7, img: I("02-perhimpunan"), from: [0.4, 0.66, 1.62], to: [0.5, 0.58, 1.4] },
  { id: "02c Pentas & nama sekolah", at: 39.35, tr: "dissolve", d: 0.7, img: I("02-perhimpunan"), from: [0.5, 0.5, 1.7], to: [0.49, 0.36, 1.45] },
  { id: "02d Tiga peringatan", at: 47.6, tr: "wipe", d: 0.8, scene: "peringatan" },
  { id: "03a Kelas", at: 55.75, tr: "wipe", d: 0.8, img: I("03-kelas"), from: [0.5, 0.5, 1.0], to: [0.49, 0.52, 1.12] },
  { id: "03b Menulis", at: 60.3, tr: "dissolve", d: 0.7, img: I("03-kelas"), from: [0.36, 0.6, 1.62], to: [0.34, 0.65, 1.85] },
  { id: "03c Dipantau guru", at: 64.8, tr: "dissolve", d: 0.7, img: I("03-kelas"), from: [0.56, 0.5, 1.6], to: [0.5, 0.42, 1.4] },
  { id: "04a Koridor", at: 68.75, tr: "slide", d: 0.7, img: I("04a-koridor"), from: [0.52, 0.5, 1.0], to: [0.545, 0.17, 2.7], accel: true },
  { id: "04b Loceng", at: 74.55, tr: "zoom", d: 0.24, img: I("04b-loceng"), from: [0.52, 0.46, 1.06], to: [0.53, 0.44, 1.2], shake: true },
  { id: "05 Tong sampah", at: 77.45, tr: "wipe", d: 0.8, img: I("05-tong-sampah"), from: [0.42, 0.46, 1.12], to: [0.56, 0.5, 1.2] },
  { id: "06 Salam pakcik", at: 81.35, tr: "slide", d: 0.7, img: I("06-salam-pakcik"), from: [0.5, 0.46, 1.0], to: [0.53, 0.42, 1.17] },
  { id: "06b Guru", at: 88.55, tr: "dissolve", d: 0.5, img: I("11-salam-guru"), square: true, from: [0.5, 0.36, 1.02], to: [0.5, 0.34, 1.14] },
  { id: "05b Staf kebersihan", at: 92.55, tr: "dissolve", d: 0.45, img: I("05-tong-sampah"), from: [0.33, 0.38, 1.7], to: [0.32, 0.35, 1.9] },
  { id: "01d Staf keselamatan", at: 95.95, tr: "dissolve", d: 0.35, img: I("01-pagar"), from: [0.655, 0.55, 2.05], to: [0.645, 0.545, 2.18] },
  { id: "07a Kantin", at: 97.6, tr: "dissolve", d: 0.4, img: I("07-kantin"), from: [0.5, 0.5, 1.0], to: [0.51, 0.47, 1.12] },
  { id: "07b Kantin dekat", at: 101.4, tr: "dissolve", d: 0.6, img: I("07-kantin"), from: [0.57, 0.42, 1.5], to: [0.54, 0.44, 1.32] },
  ADA_GAMBAR_SUKAN
    ? { id: "08 Sukan", at: 107.1, tr: "wipe", d: 0.8, img: I("08-sukan"), from: [0.5, 0.5, 1.0], to: [0.5, 0.48, 1.16] }
    : { id: "08 Sukan (HyperFrames)", at: 107.1, tr: "wipe", d: 0.8, video: staticFile("video/hf-hormat.mp4") },
  { id: "08b Aman selesa harmoni", at: 115.95, tr: "dissolve", d: 0.7, img: I("04a-koridor"), from: [0.34, 0.58, 1.45], to: [0.42, 0.55, 1.25] },
  { id: "09a Gotong-royong", at: 122.55, tr: "wipe", d: 0.8, img: I("09-gotong-royong"), from: [0.5, 0.5, 1.0], to: [0.5, 0.52, 1.1] },
  { id: "09b Lima azam", at: 126.95, tr: "dissolve", d: 0.5, scene: "azam5" },
  { id: "Azam 1", at: 132.9, tr: "wipe", d: 0.7, img: I("03-kelas"), from: [0.62, 0.6, 1.5], to: [0.62, 0.62, 1.7], azam: { n: 1, title: "Rajin belajar & dahagakan ilmu", icon: "pensel" } },
  { id: "Azam 2", at: 137.45, tr: "slide", d: 0.6, img: I("01-pagar"), from: [0.58, 0.56, 1.45], to: [0.62, 0.55, 1.6], azam: { n: 2, title: "Hadir ke sekolah setiap hari", icon: "sekolah" } },
  { id: "Azam 3", at: 142.5, tr: "slide", d: 0.6, img: I("11-salam-guru"), square: true, from: [0.5, 0.36, 1.0], to: [0.5, 0.36, 1.12], azam: { n: 3, title: "Hormat warga sekolah", icon: "bersalaman" } },
  { id: "Azam 4", at: 146.9, tr: "slide", d: 0.6, img: I("06-salam-pakcik"), from: [0.675, 0.46, 1.24], to: [0.67, 0.46, 1.34], azam: { n: 4, title: "Sayangi rakan tanpa mengira perbezaan", icon: "tangan-hati" } },
  { id: "Azam 5", at: 150.62, tr: "slide", d: 0.6, img: I("09-gotong-royong"), from: [0.7, 0.62, 1.4], to: [0.72, 0.64, 1.62], azam: { n: 5, title: "Jaga kebersihan sekolah", icon: "penyapu" } },
  { id: "Petikan (HyperFrames)", at: 157.0, tr: "dissolve", d: 0.8, video: staticFile("video/hf-petikan.mp4") },
  { id: "M1 Langkah pertama", at: 168.2, tr: "wipe", d: 0.8, img: I("01-pagar"), from: [0.71, 0.57, 1.66], to: [0.68, 0.56, 1.86] },
  { id: "M2 Azam yang tinggi", at: 172.25, tr: "dissolve", d: 0.5, img: I("02-perhimpunan"), from: [0.5, 0.46, 1.75], to: [0.5, 0.3, 1.62] },
  { id: "M3 Hati yang terbuka", at: 174.45, tr: "dissolve", d: 0.45, img: I("11-salam-guru"), square: true, from: [0.5, 0.36, 1.3], to: [0.49, 0.37, 1.42] },
  { id: "M4 Senyuman paling manis", at: 175.95, tr: "dissolve", d: 0.45, img: I("07-kantin"), from: [0.62, 0.38, 1.75], to: [0.64, 0.36, 1.58] },
  { id: "M5 Selamat kembali", at: 178.35, tr: "wipe", d: 0.7, scene: "kembali" },
  { id: "10 Outro", at: 180.15, tr: "dissolve", d: 0.7, scene: "outro" },
];

export type Lower = { from: number; to: number; kicker?: string; title: string; icon?: string; big?: boolean; n?: number };

export const LOWERS: Lower[] = [
  { from: 8.6, to: 13.9, kicker: "Ketibaan pagi", title: "Pintu pagar SK Sri Gunung Pulai" },
  { from: 19.4, to: 24.2, kicker: "Salam pagi", title: "Bersalaman dengan guru", icon: "bersalaman" },
  { from: 25.7, to: 32.6, kicker: "Perhimpunan harian", title: "Dataran SK Sri Gunung Pulai" },
  { from: 56.65, to: 63.9, n: 1, kicker: "Peringatan pertama", title: "Berdisiplin", icon: "jam", big: true },
  { from: 78.45, to: 87.9, n: 2, kicker: "Peringatan kedua", title: "Beradab", icon: "tangan-hati", big: true },
  { from: 88.7, to: 90.55, title: "Guru" },
  { from: 90.62, to: 92.4, title: "Anggota Kumpulan Pelaksana" },
  { from: 92.65, to: 95.75, title: "Staf Kebersihan" },
  { from: 96.02, to: 97.45, title: "Staf Keselamatan" },
  { from: 97.62, to: 98.92, title: "Pekerja Kantin" },
  { from: 98.98, to: 101.2, title: "Rakan-rakan" },
  { from: 101.9, to: 106.6, kicker: "Kantin sekolah", title: "Kebahagiaan kita di sini", icon: "hati-emas" },
  { from: 123.4, to: 126.6, kicker: "Gotong-royong", title: "Rumah kedua untuk kita semua" },
];
LOWERS.push({ from: 108.0, to: 115.6, n: 3, kicker: "Peringatan ketiga", title: "Hormat-menghormati", icon: "bersalaman", big: true });

/** Tempoh tanpa sari kata (teks sudah menjadi grafik utama) */
export const NO_SUBS: [number, number][] = [
  [14.5, 17.45],
  [160.35, 168.32],
  [178.35, 180.16],
];
export const BUG: [number, number][] = [
  [18.0, 156.6],
  [168.8, 177.9],
];
