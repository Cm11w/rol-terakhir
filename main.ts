import { mkdirSync, writeFileSync } from "node:fs";

// "Ulekan Batu" - revised short story for the make.fun AI-animation story
// bounty (R2 revision after R1 rank 1462/2354). One story, at most 1000
// characters: a grandmother's sambal has been grey for a year, and the
// stone mortar only brings its colour back when hands grind it while
// telling the truth aloud - her grandson starts, she finishes.
const STORY = "Ulekan Batu\n\nSambal buatan Nenek Wati sudah setahun berwarna abu-abu. Diulek lama-lama pun tetap pucat, dan kursi Kakek di meja makan dapur kecil itu selalu kosong.\n\n\"Ulekan ini menumbuk rasa dari tangan yang mengulek,\" kata Nenek. \"Tanganku sedang tidak punya rasa.\"\n\nDimas, delapan tahun, memanjat bangku dan ikut mengulek. \"Hari ini aku jatuh dari sepeda, Nek. Lututku lecet, tapi aku tidak menangis.\" Satu ulekan, sambal memerah sedikit di pinggir cobek.\n\nNenek tertawa kecil. \"Kakekmu dulu paling takut sambal buatanku.\" Ulekan berikutnya, merahnya menjalar ke tengah.\n\nMerahnya berhenti. Dimas menatap Nenek. Nenek mengulek sambil menirukan Kakek menyanyi sumbang di pasar; Dimas tertawa, mata mereka berair kena uap cabai, dan sambalnya merah menyala seperti dulu.\n\nMalam itu Nenek menyuapi Dimas sesendok nasi dengan sambal pertama mereka. \"Pedas,\" kata Dimas, mengipas mulutnya. Nenek menambah nasi dua kali, dan ulekan batu itu beristirahat di tangan cucunya.";

// Gate guard: count Unicode code points (not UTF-16 units), require the
// exact reviewed length, and keep the text ASCII-only so bytes, code
// points and characters all agree at 969 (kit gate: 1..1000 characters).
const EXPECTED_CHARS = 969;
const codePoints = [...STORY].length;
if (codePoints !== EXPECTED_CHARS || codePoints > 1000 || STORY.trim().length === 0) {
  throw new Error(`story length ${codePoints} outside the reviewed 969 (gate 1..1000)`);
}
if (!/^[\x00-\x7F]*$/.test(STORY)) {
  throw new Error("story must stay ASCII-only so every character count agrees");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
