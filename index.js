import fs from "node:fs";
import {createFolder} from "./services/createFolder.js"

const songs = [
  {
    band: "Wali",
    songs: [
      "Yank",
      "Baik Baik Sayang",
      "Emang Dasar",
      "Cari Jodoh",
      "Dik"
    ],
  },
  {
    band: "Last-Child",
    songs: [
      "Sekuat Hatimu",
      "Bernafas Tanpamu",
      "Seluruh Nafas Ini",
      "Duka",
      "Percayalah"
    ],
  },
  {
    band: "Kangen-Band",
    songs: [
      "Doy",
      "Tentang Aku",
      "Aku dan dia",
      "Yolanda",
      "Terbang Bersamaku",
      "Kembali Pulang"
    ]
  }
];

const response = createFolder(songs, fs);
console.log(response)