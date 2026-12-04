import { mkdirSync, writeFileSync } from "node:fs";

// "Rol Terakhir" - a short story for the make.fun AI-animation story bounty.
// One story, at most 1000 characters: an old man brings a rusty film
// canister to be developed, and the last roll he ever shot brings three
// generations back into one frame.
const STORY = "Rol Terakhir\n\nLonceng toko berdenting. Lelaki tua itu meletakkan tabung film berkarat di meja kaca. \"Cuci saja, Nak. Kalau kosong, buang.\" Tangannya gemetar, matanya tak lepas dari tabungnya.\n\nDi kamar gelap berlampu merah, Laras menggoyang nampan cairan. Gambar pertama muncul seperti napas di cermin: gadis kecil berpita merah, tertawa di atas becak. Lalu tertidur di bahu seorang pemuda. Terakhir, ia melambai dari jendela kereta bergerak.\n\nFoto terakhir membuat Laras menahan napas: pemuda itu berdiri di peron, kamera di lehernya, menatap kereta menjauh.\n\nLaras menelepon ibunya. \"Bu, datang ke toko. Sekarang.\"\n\nPintu berdenting lagi. Ibu berhenti di ambang, menatap foto-foto di jemuran. Lelaki tua itu berdiri. \"Pita merahnya... masih kamu simpan?\"\n\nIbu mengeluarkan dompetnya. Di dalamnya terlipat rapi pita merah pudar.\n\nMalam itu Laras mencetak satu foto lagi: tiga generasi di bawah tali jemuran, pita merah terjepit di sampingnya, akhirnya pulang.";

// Gate guard, tightened after review: count Unicode code points (not UTF-16
// units), require the exact reviewed length, and keep the text ASCII-only so
// bytes, code points and characters all agree at 960.
const EXPECTED_CHARS = 960;
const codePoints = [...STORY].length;
if (codePoints !== EXPECTED_CHARS || codePoints > 1000 || STORY.trim().length === 0) {
  throw new Error(`story length ${codePoints} outside the reviewed 960 (gate 1..1000)`);
}
if (!/^[\x00-\x7F]*$/.test(STORY)) {
  throw new Error("story must stay ASCII-only so every character count agrees");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
