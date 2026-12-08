import React, { useEffect, useRef, useState } from 'react';
import { ICONS } from './data.js';
import { PHOTOS, remoteUrl } from './photos.js';
import { nf } from './store.js';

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

export const ProductPic = ({ p }) => (p.img ? <img src={p.img} alt="" /> : <Svg html={ICONS[p.icon] || ICONS.sign} />);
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
