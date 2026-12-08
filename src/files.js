// Fichiers joints (fiches techniques PDF, photos) : chemins publics ou fichiers déposés depuis le tableau de bord.
// Les PDF déposés dans le tableau de bord sont gardés dans IndexedDB (localStorage est trop petit pour des PDF).
// En production : envoyer le fichier sur le serveur et enregistrer son adresse (voir README).
const DB = 'protectassur-fichiers', ST = 'f';
const B = import.meta.env.BASE_URL;

function idb() {
  return new Promise((res, rej) => {
    if (typeof indexedDB === 'undefined') { rej(new Error('IndexedDB indisponible')); return; }
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
const tx = async (mode, fn) => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction(ST, mode); const q = fn(t.objectStore(ST)); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
export const putFile = (key, blob) => tx('readwrite', (s) => s.put(blob, key));
export const getFile = (key) => tx('readonly', (s) => s.get(key));
export const delFile = (key) => tx('readwrite', (s) => s.delete(key)).catch(() => {});

// Adresse utilisable d'un fichier public (gère les espaces et accents des noms de fichiers)
export const assetUrl = (p) => !p ? '' : /^(data:|blob:|https?:)/.test(p) ? p : B + p.split('/').map(encodeURIComponent).join('/');
export const slug = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const ficheName = (p) => `Fiche-technique-${slug(p.name) || 'produit'}.pdf`;

// Renvoie un Blob du PDF, quel que soit son emplacement
export async function ficheBlob(fiche) {
  if (!fiche) throw new Error('Aucune fiche');
  if (fiche.startsWith('idb:')) { const b = await getFile(fiche.slice(4)); if (!b) throw new Error('Fiche introuvable dans ce navigateur'); return b; }
  const r = await fetch(assetUrl(fiche)); if (!r.ok) throw new Error('Fiche introuvable'); return r.blob();
}

// Téléchargement ou ouverture dans un nouvel onglet
export async function openFiche(p, view = false) {
  const b = await ficheBlob(p.fiche);
  const url = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'application/pdf' }));
  const a = document.createElement('a'); a.href = url;
  if (view) a.target = '_blank'; else a.download = ficheName(p);
  a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export const kb = (n) => (n >= 1048576 ? `${(n / 1048576).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Mo` : `${Math.max(1, Math.round(n / 1024))} Ko`);
