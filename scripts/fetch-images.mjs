// Télécharge les photos Pexels dans public/images avant la compilation.
// Les photos Pexels sont libres d'usage (licence Pexels : https://www.pexels.com/fr-fr/license/).
// Si une photo ne peut pas être téléchargée, le site affiche directement l'URL Pexels.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { PHOTOS } from '../src/photos.js';

const dir = new URL('../public/images/', import.meta.url);
await mkdir(dir, { recursive: true });
let ok = 0, skip = 0, fail = 0;
for (const [name, p] of Object.entries(PHOTOS)) {
  const file = new URL(`${name}.jpg`, dir);
  try { await access(file); skip++; continue; } catch {}
  try {
    const res = await fetch(`https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=1600`);
    if (!res.ok) throw new Error(res.status);
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) {
    fail++;
    console.warn(`Photo « ${name} » non téléchargée (${e.message}) : le site utilisera l'URL Pexels.`);
  }
}
console.log(`Photos : ${ok} téléchargées, ${skip} déjà présentes, ${fail} en échec.`);
