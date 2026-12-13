import fs from 'node:fs';
import path from 'node:path';

const sourceDir = path.resolve('build');
const targetDir = path.resolve('.');

// Fichiers ou dossiers à ne jamais écraser à la racine
const protectedNames = new Set([
  '.git',
  '.github',
  '.gitignore',
  'node_modules',
  'package.json',
  'yarn.lock',
  'scripts',
  'src',
  'public',
]);

if (!fs.existsSync(sourceDir)) {
  console.error('Le dossier build/ est introuvable.');
  process.exit(1);
}

for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
  if (protectedNames.has(entry.name)) {
    console.warn(`Ignoré (protégé) : ${entry.name}`);
    continue;
  }

  const fromPath = path.join(sourceDir, entry.name);
  const toPath = path.join(targetDir, entry.name);

  fs.cpSync(fromPath, toPath, { recursive: true, force: true });
  fs.rmSync(fromPath, { recursive: true, force: true });
}

console.log('Fichiers déplacés de build/ vers la racine.');