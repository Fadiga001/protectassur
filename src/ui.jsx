import React, { useEffect, useRef, useState } from 'react';
import { ICONS } from './data.js';
import { PHOTOS, remoteUrl } from './photos.js';
import { nf } from './store.js';
import { assetUrl, openFiche } from './files.js';

export const Svg = ({ html, className }) => <span className={className} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;

// Photo Pexels : WebP local (public/images), puis JPG local, puis URL Pexels, puis aplat illustré.
const B = import.meta.env.BASE_URL;
export function Photo({ name, className = '', style }) {
  const p = PHOTOS[name];
  const srcs = [`${B}images/${name}.webp`, `${B}images/${name}.jpg`, remoteUrl(p.id)];
  const [step, setStep] = useState(0);
  const [ok, setOk] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);
  // rideau d'apparition : on observe le parent (l'élément masqué par clip-path ne croise jamais l'écran)
  useEffect(() => {
    const t = ref.current?.parentElement; if (!t) return;
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(t); return () => io.disconnect();
  }, []);
  const miss = step >= srcs.length;
  return (
    <div ref={ref} className={`ph-img pv ${seen ? 'in' : ''} ${miss ? 'missing' : ''} ${ok ? 'ok' : ''} ${className}`} style={style} role="img" aria-label={p.alt}>
      {!miss && <img src={srcs[step]} alt="" loading="lazy" decoding="async" onLoad={() => setOk(true)} onError={() => setStep(step + 1)} />}
    </div>
  );
}

export const ProductPic = ({ p, eager }) => (p.img
  ? <img className={p.cut ? 'cut' : ''} src={assetUrl(p.img)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
  : <Svg html={ICONS[p.icon] || ICONS.sign} />);

// Bouton de téléchargement de la fiche technique
export function FicheBtn({ p, toast, className = 'btn b-ink', label = 'Fiche technique', view }) {
  const [busy, setBusy] = useState(false);
  if (!p.fiche) return null;
  const go = async (e) => {
    e.stopPropagation(); setBusy(true);
    try { await openFiche(p, view); if (toast && !view) toast('Fiche technique téléchargée'); }
    catch (er) { toast && toast(`Téléchargement impossible : ${er.message}`); }
    setBusy(false);
  };
  return <button type="button" className={className} onClick={go} aria-busy={busy} title={`Télécharger la fiche technique de ${p.name} (PDF)`}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{view ? <><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></> : <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M4 17v3h16v-3" /></>}</svg>
    <span>{busy ? 'Préparation…' : label}</span>
  </button>;
}
export const Price = ({ p }) => (p.price ? <>{nf(p.price)} FCFA <small>HT</small></> : <small>Prix sur devis</small>);
export const StockPill = ({ p }) =>
  p.stock <= 0 ? <span className="pill p-bad">Sur commande</span>
    : p.stock <= 15 ? <span className="pill p-warn">Stock limité</span>
      : <span className="pill p-ok">En stock</span>;

export const Logo = ({ text = 'ProtectAssur', ph = true }) => (
  <>
    <svg viewBox="0 0 34 38" aria-hidden="true"><path d="M17 1 32 6v11c0 10-6.5 16.5-15 20C8.5 33.5 2 27 2 17V6z" fill="#d0241b" /><path d="M17 5 28 9v8c0 7.6-4.6 12.6-11 15.6V5z" fill="#ffd21f" /><path d="m10 18 5 5 9-10" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <span className={ph ? 'ph' : ''}>{text}</span>
  </>
);

// Apparition au défilement : ajoute .in aux éléments .rv / .tile quand ils entrent à l'écran
export function useReveal(deps = []) {
  useEffect(() => {
    // les éléments masqués par clip-path ne « croisent » jamais l'écran : on observe leur parent
    const map = new Map();
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      (map.get(en.target) || []).forEach((el) => el.classList.add('in'));
      io.unobserve(en.target);
    }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.rv:not(.in),.tile:not(.in)').forEach((el) => {
      const o = el.tagName === 'H2' || el.classList.contains('clip') ? el.parentElement : el;
      map.set(o, [...(map.get(o) || []), el]); io.observe(o);
    });
    return () => io.disconnect();
  }, deps); // eslint-disable-line
}

// Carrousel : défilement horizontal avec accroche, flèches, points, glisser à la souris et lecture auto
const RMQ = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export function Carousel({ children, label, auto = 0, className = '', dark }) {
  const trk = useRef(null);
  const [st, setSt] = useState({ i: 0, n: 1, a: true, b: false });
  const hold = useRef(false), drag = useRef(null), seen = useRef(false);
  const measure = () => {
    const t = trk.current; if (!t) return;
    const max = t.scrollWidth - t.clientWidth, w = t.clientWidth || 1;
    const n = max > 4 ? Math.ceil(max / w - 0.05) + 1 : 1;
    const i = max > 4 ? Math.min(n - 1, Math.round((t.scrollLeft / max) * (n - 1))) : 0;
    setSt((o) => (o.i === i && o.n === n && o.a === t.scrollLeft < 4 && o.b === t.scrollLeft > max - 4 ? o : { i, n, a: t.scrollLeft < 4, b: t.scrollLeft > max - 4 }));
  };
  const to = (k) => { const t = trk.current; if (!t) return; const max = t.scrollWidth - t.clientWidth; t.scrollTo({ left: st.n > 1 ? (max * k) / (st.n - 1) : 0, behavior: RMQ ? 'auto' : 'smooth' }); };
  const step = (d) => { const t = trk.current; if (!t) return; t.scrollBy({ left: d * t.clientWidth * 0.9, behavior: RMQ ? 'auto' : 'smooth' }); };
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure); ro.observe(trk.current);
    const io = new IntersectionObserver(([en]) => { seen.current = en.isIntersecting; }, { threshold: 0.4 }); io.observe(trk.current);
    let id;
    if (auto && !RMQ) id = setInterval(() => {
      const t = trk.current; if (!t || hold.current || !seen.current || document.hidden) return;
      if (t.scrollLeft >= t.scrollWidth - t.clientWidth - 4) t.scrollTo({ left: 0, behavior: 'smooth' }); else step(1);
    }, auto);
    return () => { ro.disconnect(); io.disconnect(); clearInterval(id); };
  }, [auto]); // eslint-disable-line
  useEffect(measure, [children]); // eslint-disable-line
  const down = (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag.current = { x: e.clientX, l: trk.current.scrollLeft, m: false }; };
  const move = (e) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 6) { d.m = true; trk.current.classList.add('dragging'); } if (d.m) trk.current.scrollLeft = d.l - dx; };
  const up = () => { const d = drag.current; drag.current = null; trk.current?.classList.remove('dragging'); if (d?.m) { const t = trk.current; const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; t.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => t.removeEventListener('click', stop, { capture: true }), 50); } };
  return (
    <div className={`car ${dark ? 'car-dk' : ''} ${className}`} role="region" aria-roledescription="carrousel" aria-label={label}
      onPointerEnter={() => { hold.current = true; }} onPointerLeave={() => { hold.current = false; up(); }} onFocusCapture={() => { hold.current = true; }} onBlurCapture={() => { hold.current = false; }}>
      <div className="car-trk" ref={trk} onScroll={measure} onPointerDown={down} onPointerMove={move} onPointerUp={up}>{children}</div>
      {st.n > 1 && <div className="car-nav">
        <button type="button" className="car-ar" onClick={() => step(-1)} disabled={st.a} aria-label="Précédent">‹</button>
        <div className="car-dots">{Array.from({ length: st.n }, (_, k) => <button type="button" key={k} aria-label={`Aller à la page ${k + 1}`} aria-current={k === st.i} onClick={() => to(k)} />)}</div>
        <button type="button" className="car-ar" onClick={() => step(1)} disabled={st.b} aria-label="Suivant">›</button>
      </div>}
    </div>
  );
}
