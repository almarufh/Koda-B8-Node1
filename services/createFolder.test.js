import { describe as unit, it, after } from 'node:test';
import input from 'node:assert/strict';
import { createFolder } from './createFolder.js';
import fs from "node:fs";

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

unit('Process Create Folder and Songs', () => {
    
  it('should throw error when fileSystem parameter is invalid', () => {
    input.throws(
      () => createFolder([], null), {
        message: "Error: Parameter fileSystem not found!"

      });
  });
  
  it('shold return string', () => {
    input.equal(typeof createFolder(songs, fs), "string")
  })

  after(() => {
    songs.forEach((item) => {
      if (fs.existsSync(item.band)) {
        fs.rmSync(item.band, { recursive: true, force: true });
      }
    });
  });

});