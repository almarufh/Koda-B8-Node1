/**
 * @typedef {array} BandData
 * @property {string} band - Name band wont to used create nam folder.
 * @property {object} songs - List title song wont to make file used title.
 */

/**
 * @param {BandData} songsData - Array have objek band and songs.
 * @param {object} fileSystem - module  file system (fs).
 * @throws {Error} Error when parameter fileSystem not found.
 * @returns {string} Return log proscess succes
 */
export function createFolder(songsData, fileSystem) {
  if (!fileSystem || typeof fileSystem.existsSync !== 'function') {
    throw new Error ("Error: Parameter fileSystem not found!");
  }

  let results = "";
  songsData.forEach((item) => {
    
    if (!fileSystem.existsSync(item.band)) {
      fileSystem.mkdirSync(item.band);
      results += `Sukses membuat folder: ${item.band}\n`;
    }

    item.songs.forEach((songName) => { 
      const filePath = `./${item.band}/${item.band} - ${songName}.mp3`;
      
      fileSystem.writeFileSync(filePath, item.band, "utf8");
      results += (`Sukses membuat file: ${songName} di dalam folder ${item.band}\n`);
    });
  });
  return results;
}