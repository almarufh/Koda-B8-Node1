const fs = require("node:fs");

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

songs.forEach((item) => {
  console.log(`Create folder for : ${item.band}`);
  
  if (!fs.existsSync(item.band)) {
    fs.mkdirSync(item.band);
  }

  item.songs.forEach((songName) => { 
    fs.writeFile(`./${item.band}/${songName}`, item.band, "utf8", (err) => {
      if (err) {
        console.error(`Failled!!! create file ${songName}:`, err);
        return;
      }
      console.log(`Success create file: ${songName} di folder ${item.band}`);
    });
  });
});