import { F } from "./lib/time";
import { DURATION, OUTRO_START } from "./theme";

/**
 * Every cue is a voice onset (CTC forced alignment checked against Whisper and the waveform),
 * so cuts, slams and pops land ON the word.
 */
export const S = {
  s1: 0, // HOOK "Kenapa lima minit lagi tu rasa sedap sangat?"
  s2: F("alarm"), // "Alarm bunyi je, tangan tu laju je tekan tunda. Alaaa kejap lagi laa.." [chuckles] (smash cut)
  s3: F("sebenarnya"), // "Sebenarnya bukan salah kau sorang. Masa baru bangun, otak kau belum sedar sepenuhnya lagi." (zoom into head)
  s4: F("saintis"), // "Saintis panggil benda ni inersia tidur. ... Macam telefon baru hidupkan, semua benda lambat."
  s5: Math.floor(25.05 * 30), // [sighs] "Lagi teruk kalau alarm bunyi masa kau tengah tidur nyenyak. Biasanya ... mamai tu hilang."
  s6: F("tapi"), // "Tapi ada satu kajian kecil kat Sweden. Mereka dapati, tunda alarm sekejap tu takde la teruk sangat pun."
  s7: F("haa"), // PUNCHLINE "Haa ni kajian kecil je tau. Jangan jadikan alasan pulak." (match cut + record scratch)
  s8: F("nak"), // "Nak cepat segar? Bangun je dari tidur, terus buka langsir. Cahaya pagi tolong kejutkan otak kau."
  s9: F("dapat"), // CTA "Dapat catch up? Sila Komen!"
  outro: OUTRO_START, // brand outro: whip-pan lands, logo pops (right after "Komen!")
  end: DURATION,
};

/** Frames that get the 6-frame screen shake. */
export const HITS = [F("alarm"), F("tunda"), F("bukan"), F("nyenyak"), F("alasan")];
