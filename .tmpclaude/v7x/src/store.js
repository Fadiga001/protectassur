import { useEffect, useState } from 'react';
import { SEED } from './data.js';
import { ADMIN } from './config.js';

// Démo : les données vivent dans le navigateur (localStorage).
// En production, remplacez load/save par des appels à votre API (voir README).
const KEY = 'protectassur-demo-v7';
const clone = (o) => JSON.parse(JSON.stringify(o));

function read(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}

export function useStore() {
  // En ligne (sans tableau de bord), le catalogue et les coordonnées viennent toujours du code ; seule la demande en cours est gardée.
  const [db, setDb] = useState(() => { const v = ADMIN ? read(KEY, null) : null; return v && Array.isArray(v.products) ? v : clone(SEED); });
  const [basket, setBasket] = useState(() => read(KEY + '-b', []));
  const [saveError, setSaveError] = useState(false);
  useEffect(() => {
    try { if (ADMIN) localStorage.setItem(KEY, JSON.stringify(db)); localStorage.setItem(KEY + '-b', JSON.stringify(basket)); setSaveError(false); }
    catch { setSaveError(true); }
  }, [db, basket]);
  const reset = () => { setDb(clone(SEED)); setBasket([]); };
  return { db, setDb, basket, setBasket, reset, saveError };
}

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const nf = (n) => Math.round(n).toLocaleString('fr-FR');
export const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
