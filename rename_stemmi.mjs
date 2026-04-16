import fs from 'fs';
import path from 'path';

const comuniLecce = [
  "Alessano", "Alezio", "Alliste", "Andrano", "Aradeo", "Arnesano",
  "Bagnolo del Salento", "Botrugno", "Calimera", "Campi Salentina",
  "Cannole", "Caprarica di Lecce", "Carmiano", "Carpignano Salentino",
  "Casarano", "Castri di Lecce", "Castrignano de' Greci",
  "Castrignano del Capo", "Castro", "Cavallino", "Collepasso",
  "Copertino", "Corigliano d'Otranto", "Corsano", "Cursi",
  "Cutrofiano", "Diso", "Gagliano del Capo", "Galatina", "Galatone",
  "Gallipoli", "Giuggianello", "Giurdignano", "Guagnano", "Lecce",
  "Lequile", "Leverano", "Lizzanello", "Maglie", "Martano",
  "Martignano", "Matino", "Melendugno", "Melissano", "Melpignano",
  "Miggiano", "Minervino di Lecce", "Monteroni di Lecce",
  "Montesano Salentino", "Morciano di Leuca", "Muro Leccese",
  "Nardo", "Neviano", "Nociglia", "Novoli", "Ortelle", "Otranto",
  "Palmariggi", "Parabita", "Patu", "Poggiardo", "Porto Cesareo",
  "Presicce-Acquarica", "Racale", "Ruffano", "Salice Salentino",
  "Salve", "Sanarica", "San Cesario di Lecce", "San Donato di Lecce",
  "San Pietro in Lama", "San Cassiano", "Santa Cesarea Terme",
  "Scorrano", "Secli", "Sogliano Cavour", "Soleto", "Specchia",
  "Spongano", "Squinzano", "Sternatia", "Supersano", "Surano",
  "Surbo", "Taurisano", "Taviano", "Tiggiano", "Trepuzzi", "Tricase",
  "Tuglie", "Ugento", "Uggiano la Chiesa", "Veglie", "Vernole",
  "Zollino"
];

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const dir = './public/stemmi';
const files = fs.readdirSync(dir);

let successCount = 0;

for (const comune of comuniLecce) {
  const slug = slugify(comune);
  
  // Specific exceptions first
  let targetFile = null;
  if (slug === 'lecce') targetFile = files.find(f => f === 'lecce.jpeg');
  else if (slug === 'otranto') targetFile = files.find(f => f === 'otranto.jpeg');
  else if (slug === 'castro') targetFile = files.find(f => f === 'castro.jpeg');
  else if (slug === 'gallipoli') targetFile = files.find(f => f === 'galipolli.jpeg');
  else if (slug === 'castri-di-lecce') targetFile = files.find(f => f.startsWith('Castri_di_Lecce-'));
  else if (slug === 'cavallino') targetFile = files.find(f => f.startsWith('Cavallino_'));
  else if (slug === 'nardo') targetFile = files.find(f => f.startsWith('Nard')); // Nardò
  else if (slug === 'patu') targetFile = files.find(f => f.startsWith('Pat')); // Patù
  else if (slug === 'secli') targetFile = files.find(f => f.startsWith('Secl')); // Seclì
  else if (comune === 'Presicce-Acquarica') {
      // not available? Let's check
      // we'll leave it
  }
  else {
      // exact match on prefix
      const prefixOptions = [
        comune.replace(/ /g, '_'),
        comune.replace(/ /g, ''),
        comune
      ];
      
      let possibleFiles = [];
      for (const opt of prefixOptions) {
         possibleFiles = files.filter(f => f.toLowerCase().startsWith(opt.toLowerCase() + '-'));
         if (possibleFiles.length > 0) break;
      }
      
      if (possibleFiles.length === 0) {
         // Try finding exact match without case
         possibleFiles = files.filter(f => f.toLowerCase().includes(comune.replace(/ /g, '_').toLowerCase()));
      }

      targetFile = possibleFiles.find(f => f.toLowerCase().includes('stemma'));
      if (!targetFile && possibleFiles.length > 0) targetFile = possibleFiles[0];
  }
  
  
  if (targetFile) {
      const ext = path.extname(targetFile);
      const destName = `${slug}.png`; // Force save as .png even if it's jpeg to trick the frontend, or we'll convert it properly.
      const srcPath = path.join(dir, targetFile);
      const destPath = path.join(dir, destName);
      
      if (targetFile !== destName && !files.includes(destName)) {
         fs.copyFileSync(srcPath, destPath);
         console.log(`Copied ${targetFile} -> ${destName}`);
         successCount++;
      }
  } else {
      console.log(`Missing: ${comune} (${slug})`);
  }
}
console.log(`Finished. Processed ${successCount} files.`);
