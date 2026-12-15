import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GAMMES, ICONS, SIGNS, SERVICES, SECTEURS, STEPS, MAN_BASE, MAN_LAYERS, SEED } from './data.js';
import { PHOTOS } from './photos.js';
import { nf, norm, today } from './store.js';
import { Photo, ProductPic, Price, StockPill, Svg, Logo, FicheBtn, useReveal, Carousel } from './ui.jsx';
import { FAMILLES, BRANDS, GUIDES, decode } from './catalog.js';
import Article from './Article.jsx';
import { ADMIN, CONFIG } from './config.js';

const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const NORMS = [['EN 397', 'Casques'], ['EN 166', 'Lunettes'], ['EN 352', 'Antibruit'], ['EN 149', 'Masques FFP'], ['EN 388', 'Gants'], ['EN ISO 20471', 'Haute visibilité'], ['EN ISO 20345', 'Chaussures'], ['EN 361', 'Antichute'], ['ATEX', 'Détection de gaz'], ['EN 3', 'Extincteurs']];
const SAY = "Un casque fissuré, un détecteur jamais étalonné, une chaussure mal choisie : un équipement inadapté protège moins qu'on ne le croit. Nous conseillons, nous fournissons, nous vérifions.";

// Bannière « À la une » (carrousel)
const SLIDES = [
  { photo: 'gaz', c: '#c99a00', k: 'Service technique', t: 'Vos détecteurs de gaz testés, étalonnés, certifiés.', d: 'Maintenance des appareils Honeywell, Dräger et MSA, capteurs remplacés, certificat remis pour chaque détecteur.', cta: 'Nos services', href: '#services' },
  { photo: 'equipe', c: '#c99a00', k: 'Dépistage', t: 'Éthylotests et tests de dépistage pour vos contrôles.', d: 'Éthylotests électroniques professionnels et tests salivaires : des contrôles rapides, sans laboratoire.', cta: 'Voir la gamme', fam: 'alcool' },
  { photo: 'extincteurs', c: '#d0241b', k: 'Incendie', t: 'Extincteurs, RIA, poteaux : fournis, posés, vérifiés.', d: 'Du choix de l’agent extincteur à la vérification annuelle et au registre de sécurité.', cta: 'Lutte contre l’incendie', fam: 'incendie' },
  { photo: 'hauteur', c: '#0a5cb8', k: 'Travail en hauteur', t: 'Harnais, longes, plateformes : travailler en hauteur sans tomber.', d: 'Des systèmes complets, du point d’ancrage au harnais, vérifiés avant chaque chantier.', cta: 'Voir l’antichute', fam: 'antichute' },
  { photo: 'petrole', c: '#0a5cb8', k: 'ARI / SCBA', t: 'Appareils respiratoires isolants et remplissage des bouteilles.', d: 'Pour les espaces confinés et les sites pétroliers : appareils, bouteilles d’air et recharge.', cta: 'Voir les ARI', fam: 'ari' },
];
const RAYONS = [
  ['chaussures', 'Chaussures de sécurité', (p) => p.fam === 'chaussures'],
  ['epi', 'Vêtements, gants et casques', (p) => p.g === 'epi' && p.fam !== 'chaussures'],
  ['gaz', 'Détection de gaz', (p) => p.g === 'gaz'],
  ['feu', 'Lutte contre l’incendie', (p) => p.g === 'feu'],
  ['sec', 'Secours et signalisation', (p) => p.g === 'sec'],
];
const SORTS = [['rel', 'Pertinence'], ['az', 'Nom, de A à Z'], ['new', 'Nouveautés d’abord'], ['pdf', 'Avec fiche technique d’abord']];
const WA_SVG = <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z" /></svg>;

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = RM ? 0 : 1600;
      const f = (t) => { const p = dur ? Math.min(1, (t - t0) / dur) : 1; setV(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <b ref={ref} className="ph">{nf(v)}{suffix}</b>;
}

export default function Site({ store, toast, openProduct, openQuote, art, addToQuote }) {
  const { db, basket, setBasket } = store;
  const pub = useMemo(() => db.products.filter((p) => p.pub), [db.products]);
  const [cg, setCg] = useState('all');
  const [cq, setCq] = useState('');
  const [hq, setHq] = useState('');
  const [cf, setCf] = useState('all');
  const [more, setMore] = useState(12);
  const [guide, setGuide] = useState(null);
  const [step, setStep] = useState(0);
  const [sort, setSort] = useState('rel');
  const [ray, setRay] = useState('chaussures');
  const [cmp, setCmp] = useState([]);
  const [cmpOpen, setCmpOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const sayRef = useRef(null);
  const [lit, setLit] = useState(RM ? 999 : 0);
  const words = SAY.split(' ');
  useReveal([pub.length, art, cg, cf, more, guide, ray, sort, (db.avis || []).length]);

  const list = useMemo(() => {
    const q = norm(cq.trim());
    const r = pub.filter((p) => (cg === 'all' || p.g === cg) && (cf === 'all' || p.fam === cf) && (!q || q.split(/\s+/).every((w) => norm(`${p.name} ${p.norm} ${p.brand} ${p.ref || ''} ${GAMMES[p.g].n} ${FAMILLES[p.fam]?.n || ''}`).includes(w))));
    const by = { rel: (a, b) => (b.img ? 1 : 0) - (a.img ? 1 : 0), az: (a, b) => a.name.localeCompare(b.name, 'fr'), new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || (b.img ? 1 : 0) - (a.img ? 1 : 0), pdf: (a, b) => (b.fiche ? 1 : 0) - (a.fiche ? 1 : 0) };
    return r.sort(by[sort]);
  }, [pub, cg, cf, cq, sort]);
  useEffect(() => { setMore(12); }, [cg, cf, cq]);
  const news = useMemo(() => pub.filter((p) => p.isNew && p.img).slice(0, 14), [pub]);
  const famCount = (k) => pub.filter((p) => p.fam === k).length;
  const famsOn = Object.entries(FAMILLES).filter(([k]) => famCount(k) > 0);
  const gamCount = (g) => pub.filter((p) => p.g === g).length;
  const showFam = (k) => { setMega(false); setCg(FAMILLES[k].g); setCf(k); setCq(''); if (art) { location.hash = 'catalogue'; setTimeout(goCat, 60); } else goCat(); };
  const rayList = useMemo(() => { const f = RAYONS.find((r) => r[0] === ray)[2]; return pub.filter(f).sort((a, b) => (b.img ? 1 : 0) - (a.img ? 1 : 0)).slice(0, 14); }, [pub, ray]);
  const toggleCmp = (id) => setCmp((c) => { if (c.includes(id)) return c.filter((x) => x !== id); if (c.length >= 3) { toast('Comparez jusqu’à 3 articles à la fois'); return c; } return [...c, id]; });
  const cmpItems = cmp.map((id) => pub.find((p) => p.id === id)).filter(Boolean);
  const avis = db.avis || [];
  const nFiches = pub.filter((p) => p.fiche).length;
  const waHref = (txt) => `https://wa.me/${String(db.settings.wa).replace(/\D/g, '')}${txt ? `?text=${encodeURIComponent(txt)}` : ''}`;
  const feat = pub.find((p) => p.feat) || pub[0];
  const goCat = () => document.getElementById('catalogue')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });

  // étapes de l'opérateur
  useEffect(() => {
    const steps = [...document.querySelectorAll('.step')];
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) setStep(steps.indexOf(en.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, [art]);

  // effets liés au défilement
  useEffect(() => {
    let tick = false;
    const onS = () => {
      tick = false;
      const y = scrollY, vh = innerHeight;
      const r = sayRef.current?.getBoundingClientRect();
      if (r && !RM) setLit(Math.round(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35))) * words.length));
      if (RM) return;
      if (y < vh * 1.4) {
        const art = document.querySelector('#fart > *'); if (art) art.style.transform = `rotate(${-10 + y * 0.04}deg) translateY(${Math.sin(y / 120) * 6}px)`;
        const hero = document.querySelector('.t-main .ph-img img'); if (hero) hero.style.transform = `scale(1.08) translateY(${y * 0.12}px)`;
      }
      document.querySelectorAll('.strip .ph-img img').forEach((im) => { const b = im.parentElement.getBoundingClientRect(); const k = (b.top + b.height / 2 - vh / 2) / vh; im.style.transform = `scale(1.15) translateY(${k * -40}px)`; });
      const cs = [...document.querySelectorAll('.sc')];
      cs.forEach((c, i) => { const nx = cs[i + 1]; if (!nx) return; const top = parseFloat(getComputedStyle(c).top) || 0; const d = nx.getBoundingClientRect().top - top; const k = Math.min(1, Math.max(0, 1 - d / c.offsetHeight)); c.style.transform = k > 0 ? `scale(${1 - k * 0.07})` : ''; });
      // nouveautés : le défilement vertical fait glisser la rangée horizontalement
      const hz = document.querySelector('.hz'), tr = hz && hz.querySelector('.hz-trk');
      if (hz && tr) {
        const r = hz.getBoundingClientRect(), span = hz.offsetHeight - vh, max = tr.scrollWidth - tr.parentElement.clientWidth;
        const k = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
        tr.style.transform = `translate3d(${-k * Math.max(0, max)}px,0,0)`;
        hz.style.setProperty('--k', k.toFixed(3));
        tr.querySelectorAll('.nw').forEach((c) => { const b = c.getBoundingClientRect(); const d = (b.left + b.width / 2 - innerWidth / 2) / innerWidth; c.style.setProperty('--d', d.toFixed(3)); c.style.setProperty('--s', (1 - Math.min(0.08, Math.abs(d) * 0.08)).toFixed(3)); });
      }
      // marques : défilement lié au scroll
      const mq = document.querySelector('.brands .bt'); if (mq) { const b = mq.parentElement.getBoundingClientRect(); mq.style.transform = `translate3d(${(b.top - vh) * 0.35}px,0,0)`; }
    };
    const h = () => { if (!tick) { tick = true; requestAnimationFrame(onS); } };
    addEventListener('scroll', h, { passive: true }); addEventListener('resize', h); onS();
    return () => { removeEventListener('scroll', h); removeEventListener('resize', h); };
  }, [art, news.length]); // eslint-disable-line

  // relief des cartes produit (souris uniquement)
  const tilt = (e) => {
    if (RM || e.pointerType !== 'mouse') return;
    const c = e.currentTarget, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-4px)`;
    c.style.setProperty('--gx', `${x * 100}%`); c.style.setProperty('--gy', `${y * 100}%`);
  };
  const untilt = (e) => { e.currentTarget.style.transform = ''; };

  // boutons aimantés + bandeau des normes sensible à la vitesse
  useEffect(() => {
    if (RM || !matchMedia('(pointer:fine)').matches) return;
    const btns = [...document.querySelectorAll('.t-main .btn, .cta .btn, .sc .btn')];
    const mv = (e) => { const b = e.currentTarget, r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`; };
    const out = (e) => { e.currentTarget.style.transform = ''; };
    btns.forEach((b) => { b.classList.add('mag'); b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', out); });
    let ly = scrollY, t;
    const trk = document.querySelector('.norms');
    const sk = () => { const v = scrollY - ly; ly = scrollY; if (trk) trk.style.transform = `skewX(${Math.max(-12, Math.min(12, -v * 0.4))}deg)`; clearTimeout(t); t = setTimeout(() => { if (trk) trk.style.transform = ''; }, 120); };
    addEventListener('scroll', sk, { passive: true });
    return () => { removeEventListener('scroll', sk); btns.forEach((b) => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', out); }); };
  }, [art]);

  const add = (id, q = 1) => {
    const p = db.products.find((x) => x.id === id); if (!p) return;
    setBasket((b) => { const l = b.find((x) => x[0] === id); return l ? b.map((x) => (x[0] === id ? [id, x[1] + q] : x)) : [...b, [id, q]]; });
    toast(`« ${p.name} » ajouté à votre demande`);
  };
  const addKit = (k) => {
    const ok = k.kit.filter(([id]) => pub.some((p) => p.id === id));
    if (!ok.length) { toast('Les produits de ce kit ne sont plus publiés'); return; }
    setBasket((b) => { let n = [...b]; ok.forEach(([id, q]) => { const l = n.find((x) => x[0] === id); n = l ? n.map((x) => (x[0] === id ? [id, x[1] + q] : x)) : [...n, [id, q]]; }); return n; });
    toast(`Kit ${k.n} ajouté : ${ok.length} produits`); openQuote();
  };
  const S = db.settings, d = SEED.settings, phc = (k) => (S[k] === d[k] ? 'ph' : '');
  const count = basket.reduce((a, l) => a + l[1], 0);

  const ap = art ? db.products.find((p) => p.id === art && p.pub) : null;
  const card = (p) => (
    <article className="pc" key={p.id} style={{ '--c': GAMMES[p.g].c }} onPointerMove={tilt} onPointerLeave={untilt}><i className="glare" />
      <button className="pimg" onClick={() => openProduct(p.id)} aria-label={`Voir l'article ${p.name}`}><ProductPic p={p} />{p.norm && <span className="nb">{(p.norm.match(/EN(?: ISO)? [\d-]+|\S+/g) || []).slice(0, 3).join(' ')}</span>}{p.isNew && <span className="nw-b">Nouveau</span>}</button>
      <div className="pb">
        <span className="br">{p.brand} · {FAMILLES[p.fam]?.n || GAMMES[p.g].n}</span>
        <button className="nm" onClick={() => openProduct(p.id)}>{p.name}</button>
        {p.ref && <span className="note" style={{ margin: 0 }}>Réf. {p.ref}</span>}
        <span className="pr"><Price p={p} /></span>
        <div className="pf"><StockPill p={p} />{p.fiche && <FicheBtn p={p} toast={toast} className="fb" label="Fiche PDF" />}<button type="button" className="fb cmpb" aria-pressed={cmp.includes(p.id)} onClick={() => toggleCmp(p.id)}>{cmp.includes(p.id) ? '✓ Comparé' : 'Comparer'}</button></div>
        <button className="btn b-red sm" style={{ marginTop: 8 }} onClick={() => add(p.id)}>Ajouter au devis</button>
      </div>
    </article>);

  return (
    <>
      <header className="hd">
        <a className="logo" href="#top" aria-label="ProtectAssur, accueil"><Logo /></a>
        <nav>
          <div className={`mg ${mega ? 'open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setMega(true)} onPointerLeave={() => setMega(false)} onKeyDown={(e) => { if (e.key === 'Escape') setMega(false); }}>
            <button type="button" className="mg-b" aria-expanded={mega} onClick={() => setMega(!mega)}>Produits <i aria-hidden="true">▾</i></button>
            <div className="mg-p" role="menu" style={{ '--n': Object.keys(GAMMES).filter((g) => gamCount(g)).length }}>
              {Object.entries(GAMMES).filter(([g]) => gamCount(g)).map(([g, gm]) => <div key={g} style={{ '--c': gm.c }}><b>{gm.n}</b>{famsOn.filter(([, f]) => f.g === g).map(([k, f]) => <button type="button" role="menuitem" key={k} onClick={() => showFam(k)}><Svg html={ICONS[f.icon]} />{f.n}</button>)}</div>)}
              <a className="mg-all" href="#catalogue" onClick={() => setMega(false)}>Tout le catalogue · {pub.length} articles, {nFiches} fiches techniques →</a>
            </div>
          </div>
          <a href="#nouveautes">Nouveautés</a><a href="#services">Services</a><a href="#apropos">À propos</a><a href="#conseils">Conseils</a><a href="#contact">Contact</a>
        </nav>
        <button className="btn b-red bask" style={{ marginLeft: 'auto' }} onClick={openQuote} aria-label="Ouvrir ma demande de devis">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M9 14h6M9 17h4" /></svg>
          <span>Ma demande de devis</span><b>{count}</b>
        </button>
      </header>

      {art ? (ap ? <Article key={ap.id} p={ap} all={db.products} toast={toast} addToQuote={addToQuote} openProduct={openProduct} waHref={waHref} inCmp={cmp.includes(ap.id)} toggleCmp={toggleCmp} />
        : <main className="band"><div className="wrap empty"><b>Ce produit n'est plus disponible.</b><br /><a className="btn b-red" style={{ marginTop: 14 }} href="#catalogue">Retour au catalogue</a></div></main>) :
      <main id="top">
        <section className="bento" aria-label="Présentation">
          <div className="tile t-main">
            <Photo name="hero" />
            <h1>{'Protéger ceux qui font tourner vos sites.'.split(' ').map((w, i) => <React.Fragment key={i}><span className="w"><span style={{ '--d': i }}>{w}</span></span>{' '}</React.Fragment>)}</h1>
            <p>Équipements de protection individuelle, lutte contre l'incendie, détection de gaz et secours : ProtectAssur conseille, livre et entretient le matériel de sécurité des entreprises <span className="ph">partout en Côte d'Ivoire</span>.</p>
            <form className="srch" role="search" onSubmit={(e) => { e.preventDefault(); setCq(hq); setCg('all'); setCf('all'); goCat(); }}>
              <input value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Chaussure S3, gant soudeur, harnais, réf. 51108…" aria-label="Rechercher un équipement" />
              <button className="btn b-red sm" type="submit">Rechercher</button>
            </form>
          </div>
          <div className="tile t-feat">
            {feat ? (<>
              <div>
                <small>Produit vedette · {FAMILLES[feat.fam]?.n || GAMMES[feat.g].n}</small>
                <h3>{feat.name}</h3>
                <p style={{ fontSize: 15 }}>{feat.norm ? `${feat.norm}. ` : ''}{feat.price ? `À partir de ${nf(feat.price)} FCFA HT.` : 'Prix sur devis.'}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><button className="btn b-ink sm" onClick={() => openProduct(feat.id)}>Voir l'article</button><button className="btn b-line sm" onClick={() => add(feat.id)}>Ajouter au devis</button></div>
              </div>
              <div className="art" id="fart" style={{ '--c': GAMMES[feat.g].c }}>{feat.img ? <ProductPic p={feat} eager /> : <Svg html={(ICONS[feat.icon] || '').replace('stroke-width="3.2"', 'stroke-width="2.6"')} />}</div>
            </>) : <p>Aucun produit publié.</p>}
          </div>
          <div className="tile t-stat"><span style={{ fontWeight: 600 }}>Articles en ligne, chacun avec sa fiche technique</span><Counter to={pub.length} suffix="" /></div>
          <div className="tile t-gas">
            <svg viewBox="0 0 64 64" aria-hidden="true"><rect x="16" y="6" width="32" height="52" rx="7" fill="#fff" /><rect x="22" y="13" width="20" height="14" rx="2" fill="#7cff9a" /><circle cx="26" cy="38" r="3" fill="#0a5cb8" /><circle cx="38" cy="38" r="3" fill="#0a5cb8" /><rect x="22" y="46" width="20" height="5" rx="2" fill="#ffd21f" /></svg>
            <h3>Maintenance et étalonnage de vos détecteurs Honeywell, Dräger et MSA.</h3>
            <a className="btn b-ylw sm" href="#services" style={{ alignSelf: 'flex-start' }}>Nos services</a>
          </div>
        </section>

        <div className="norms" aria-hidden="true"><div className="trk">{[...NORMS, ...NORMS].map(([a, b], i) => <span key={i}><b>{a}</b>{b}</span>)}</div></div>

        <section className="band une" aria-label="À la une"><div className="wrap">
          <Carousel label="À la une" auto={6500} className="car-une">
            {SLIDES.map((s, i) => <article key={i} className="sl" style={{ '--c': s.c }}>
              <Photo name={s.photo} style={{ '--c': s.c }} />
              <div className="sl-in"><span className="sl-k">{s.k}</span><h2>{s.t}</h2><p>{s.d}</p>
                {s.fam && famCount(s.fam) ? <button className="btn b-ylw" onClick={() => showFam(s.fam)}>{s.cta}</button> : s.fam ? <button className="btn b-ylw" onClick={openQuote}>Demander un devis</button> : <a className="btn b-ylw" href={s.href}>{s.cta}</a>}</div>
              <span className="sl-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}<small>/{String(SLIDES.length).padStart(2, '0')}</small></span>
            </article>)}
          </Carousel>
          <ul className="reas">
            <li><b>Livraison</b>dans toute la Côte d'Ivoire</li>
            <li><b>{pub.length} articles</b>en ligne, des milliers sur devis</li>
            <li><b>{nFiches} fiches techniques</b>à télécharger</li>
            <li><b>Un conseiller</b>joignable sur WhatsApp</li>
          </ul>
        </div></section>

        <section className="band"><p className="say" ref={sayRef}>{words.map((w, i) => <React.Fragment key={i}><span className={`${/inadapté|moins|vérifions/.test(w) ? 'hl ' : ''}${i < lit ? 'lit' : ''}`}>{w}</span>{' '}</React.Fragment>)}</p></section>

        <section className="band" id="categories" style={{ paddingTop: 0 }}><div className="wrap">
          <h2 className="rv">Nos catégories phares.</h2>
          <p className="lead rv">De la tête aux pieds, du chantier à la raffinerie : choisissez une famille, chaque article a sa fiche technique à télécharger.</p>
          <Carousel label="Catégories de produits" className="car-cats">
            {famsOn.map(([k, f], i) => { const n = famCount(k); const im = pub.filter((p) => p.fam === k && p.img).slice(0, 2); return (
              <button key={k} className="cat" style={{ '--c': GAMMES[f.g].c, '--i': i }} onClick={() => showFam(k)}>
                <span className="ci"><Svg html={ICONS[f.icon]} /></span>
                <span className="cn">{f.n}</span>
                <span className="cd">{f.d}</span>
                {im.length > 0 && <span className="cimgs" aria-hidden="true">{im.map((p) => <span key={p.id}><ProductPic p={p} /></span>)}</span>}
                <span className="cc">{n ? `${n} article${n > 1 ? 's' : ''}` : 'Sur devis'} <i aria-hidden="true">→</i></span>
              </button>); })}
          </Carousel>
        </div></section>

        {news.length > 0 && <section className="hz" id="nouveautes" style={{ '--n': news.length }} aria-label="Nouveautés">
          <div className="hz-pin">
            <div className="wrap hz-hd">
              <div><span className="kick">Nouveautés</span><h2>Arrivés cette saison, fiche technique à l'appui.</h2></div>
              <p className="lead">Faites défiler : la collection glisse. Chaque image provient directement de la fiche technique du fabricant.</p>
            </div>
            <div className="hz-win"><div className="hz-trk">
              {news.map((p, i) => <button key={p.id} className="nw" onClick={() => openProduct(p.id)} style={{ '--c': GAMMES[p.g].c }}>
                <span className="nw-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="nw-img"><ProductPic p={p} /></span>
                <span className="nw-t"><small>{p.brand}</small><b>{p.name}</b><em>{p.norm}</em></span>
              </button>)}
              <a className="nw nw-all" href="#catalogue"><b>Tout le catalogue</b><span>→</span></a>
            </div></div>
            <div className="hz-bar"><i /></div>
          </div>
        </section>}

        <section className="band rayons" id="rayons"><div className="wrap">
          <div className="ray-hd"><div><span className="kick">En rayon</span><h2 className="rv">Les produits les plus demandés.</h2></div>
            <div className="chips" role="tablist" aria-label="Rayons">{RAYONS.filter((r) => pub.some(r[2])).map(([k, n]) => <button key={k} role="tab" className="chip sm" aria-selected={ray === k} aria-pressed={ray === k} onClick={() => setRay(k)}>{n}</button>)}</div>
          </div>
          <Carousel key={ray} label={RAYONS.find((r) => r[0] === ray)[1]} className="car-prod">{rayList.map(card)}</Carousel>
        </div></section>

        <section className="band" id="gammes">
          <div className="wrap"><h2 className="rv">Quatre univers, rangés comme vos panneaux de sécurité.</h2><p className="lead rv">Bleu pour l'obligation, jaune pour le danger, rouge pour le feu, vert pour le secours.</p></div>
          <div className="stk">
            {Object.entries(GAMMES).map(([k, g], i) => {
              const n = pub.filter((p) => p.g === k).length;
              return (
                <article key={k} className={`sc ${g.cls}`} style={{ '--i': i }}>
                  <div>
                    <span className="k">{g.k}</span><h3>{g.n}</h3>
                    <ul>{g.list.map((x) => <li key={x}>{x}</li>)}</ul>
                    {n ? <button className={`btn ${k === 'gaz' ? 'b-ink' : 'b-ylw'}`} onClick={() => { setCg(k); setCf('all'); setCq(''); goCat(); }}>Voir les {n} produit{n > 1 ? 's' : ''}</button> : <button className={`btn ${k === 'gaz' ? 'b-ink' : 'b-ylw'}`} onClick={openQuote}>Demander un devis</button>}
                  </div>
                  <div className="media"><Photo name={g.photo} style={{ '--c': g.c }} /><div className="sig"><Svg html={SIGNS[k]} /></div></div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="band" id="catalogue" style={{ background: 'var(--soft)' }}><div className="wrap">
          <h2 className="rv">Le catalogue.</h2>
          <p className="lead rv">Ouvrez un article pour voir ses caractéristiques et télécharger sa fiche technique, puis ajoutez-le à votre demande de devis : nous répondons avec prix, délais et tailles disponibles.</p>
          <div className="ctop">
            <div className="chips" role="group" aria-label="Filtrer par gamme">
              {[['all', 'Tout', 'var(--ink)'], ...Object.entries(GAMMES).filter(([k]) => gamCount(k)).map(([k, g]) => [k, g.n, g.c])].map(([k, n, c]) => (
                <button key={k} className="chip" style={{ '--c': c }} aria-pressed={cg === k} onClick={() => { setCg(k); setCf('all'); }}>{k !== 'all' && <i />}{n}</button>
              ))}
            </div>
            <select className="csort" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier les produits">{SORTS.map(([k, n]) => <option key={k} value={k}>Trier : {n}</option>)}</select>
            <div className="csearch"><input type="search" value={cq} onChange={(e) => setCq(e.target.value)} placeholder="Produit, marque, norme ou référence" aria-label="Rechercher dans le catalogue" /></div>
          </div>
          {(() => { const fs = Object.entries(FAMILLES).filter(([k, f]) => (cg === 'all' || f.g === cg) && famCount(k)); return fs.length > 1 && (
            <div className="chips fams" role="group" aria-label="Filtrer par famille">
              <button className="chip sm" aria-pressed={cf === 'all'} onClick={() => setCf('all')}>Toutes les familles</button>
              {fs.map(([k, f]) => <button key={k} className="chip sm" aria-pressed={cf === k} onClick={() => setCf(k)}>{f.n} <small>{famCount(k)}</small></button>)}
            </div>); })()}
          <div className="grid">
            {list.length ? list.slice(0, more).map(card) : <div className="empty" style={{ gridColumn: '1/-1' }}><b>Aucun produit ne correspond.</b><br />Décrivez votre besoin dans la demande de devis : nous trouvons aussi les produits hors catalogue.</div>}
          </div>
          <div className="cmore">
            <p className="note" style={{ margin: 0 }}>{Math.min(more, list.length)} sur {list.length} produit{list.length > 1 ? 's' : ''} · {list.filter((p) => p.fiche).length} avec fiche technique téléchargeable</p>
            {more < list.length && <button className="btn b-ink" onClick={() => setMore(more + 12)}>Afficher plus de produits</button>}
          </div>
        </div></section>

        <section className="band" id="equiper"><div className="wrap">
          <h2 className="rv">Équiper un opérateur, de la tête aux pieds.</h2>
          <p className="lead rv">Faites défiler : chaque pièce s'ajoute, avec la norme qu'elle doit respecter.</p>
          <div className="suit">
            <div className="stage" aria-hidden="true">
              <div style={{ height: '86%', display: 'grid', placeItems: 'center' }}>
                <svg viewBox="0 0 200 400" style={{ height: '100%' }}>
                  <g dangerouslySetInnerHTML={{ __html: MAN_BASE }} />
                  {MAN_LAYERS.map(([l, h]) => <g key={l} className={`lay ${l > step ? 'off' : ''}`} dangerouslySetInnerHTML={{ __html: h }} />)}
                </svg>
              </div>
              <div className="meter">{STEPS.map((_, i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
            </div>
            <ol className="steps">
              {STEPS.map(([n, t, p, s], i) => <li key={t} className={`step ${i === step ? 'act' : ''}`}><span className="n">{n}</span><h3>{t}</h3><p>{p}</p><span className="std">{s}</span></li>)}
            </ol>
          </div>
        </div></section>

        <section className="band" id="services" style={{ background: 'var(--soft)' }}><div className="wrap">
          <h2 className="rv">Un équipement de sécurité ne sert que s'il fonctionne.</h2>
          <p className="lead rv">Au-delà de la vente, nos techniciens entretiennent, rechargent, étalonnent et forment vos équipes sur site. Rythmes indicatifs, selon fabricant et réglementation.</p>
          <div className="strip">
            <figure className="rv"><Photo name="hauteur" /><figcaption>Travail en hauteur : harnais vérifiés avant chaque chantier</figcaption></figure>
            <figure className="rv"><Photo name="soudure" /><figcaption>Ateliers : protections adaptées au poste</figcaption></figure>
            <figure className="rv"><Photo name="extincteurs" /><figcaption>Extincteurs vérifiés et étiquetés</figcaption></figure>
          </div>
          <div className="svl">
            {SERVICES.map(([ic, t, p, r]) => <div className="sv rv" key={t}><Svg html={ICONS[ic]} /><h3>{t}</h3><p>{p}</p><span className="rh">{r}</span></div>)}
          </div>
        </div></section>

        <section className="band brands" aria-label="Nos marques"><div className="wrap"><h2 className="rv">Les marques que nous distribuons.</h2><p className="lead rv">Des fabricants reconnus, des produits certifiés, et la documentation technique de chacun.</p></div>
          <div className="bwin"><div className="bt">{[...BRANDS, ...BRANDS, ...BRANDS].map((b, i) => <span key={i}>{b}</span>)}</div></div>
        </section>

        <section className="band" id="secteurs" style={{ paddingTop: 0 }}><div className="wrap">
          <h2 className="rv">Un kit de départ pour chaque secteur.</h2>
          <p className="lead rv">Ajoutez le kit de base d'un poste à votre demande, puis ajustez les quantités et les pointures.</p>
          <div className="secs">
            {SECTEURS.map((k) => <div className="sec rv" key={k.n}><Photo name={k.photo} /><div className="in"><h3>{k.n}</h3><p>{k.d}</p><button className="btn b-ghost sm" onClick={() => addKit(k)}>Ajouter le kit au devis</button></div></div>)}
          </div>
        </div></section>

        <section className="band about" id="apropos"><div className="wrap ab-g">
          <div>
            <span className="kick">Qui sommes-nous</span>
            <h2 className="rv">Un seul interlocuteur pour la sécurité de vos sites.</h2>
            <p className="lead rv">ProtectAssur, <span className="ph">filiale du groupe ATS</span>, équipe les entreprises ivoiriennes en protection individuelle, détection de gaz, matériel incendie et secours. Nous ne nous contentons pas de livrer : nous conseillons avant l'achat, et nous entretenons après.</p>
            {ADMIN && <p className="rv" style={{ color: 'var(--mut)' }}><span className="ph">Année de création, effectif, agréments et clients de référence : à compléter avec ATS.</span></p>}
          </div>
          <div className="ab-k">
            {[[pub.length, 'articles en ligne'], [famsOn.length, 'familles de produits'], [nFiches, 'fiches techniques'], [BRANDS.length, 'marques distribuées']].map(([n, l]) => <div key={l} className="rv"><b>{n}</b><span>{l}</span></div>)}
          </div>
          <ul className="ab-e">
            {[['Conseil', 'Analyse des risques poste par poste et choix du bon équipement, sur site si besoin.'], ['Conformité', 'Des produits certifiés EN et ISO, avec la fiche technique du fabricant pour vos dossiers HSE.'], ['Livraison', 'Partout en Côte d’Ivoire, sur chantier comme en usine.'], ['Après-vente', 'Vérification des extincteurs, étalonnage des détecteurs, remplissage des ARI, formation.']].map(([t, d], i) => <li key={t} className="rv" style={{ '--i': i }}><b>{t}</b><span>{d}</span></li>)}
          </ul>
        </div></section>

        {avis.length > 0 && <section className="band avis" aria-label="Avis clients"><div className="wrap">
          <h2 className="rv">Ce que disent nos clients.</h2>
          <Carousel label="Avis clients" auto={8000} className="car-avis">
            {avis.map((a) => <figure key={a.id} className="av"><span className="stars" aria-label={`${a.note} sur 5`}>{'★'.repeat(a.note)}{'☆'.repeat(5 - a.note)}</span><blockquote>{a.txt}</blockquote><figcaption><b>{a.nom}</b>{a.soc && <span>{a.soc}</span>}</figcaption></figure>)}
          </Carousel>
        </div></section>}

        <section className="band" id="conseils" style={{ background: 'var(--soft)' }}><div className="wrap">
          <h2 className="rv">Conseils de nos experts.</h2>
          <p className="lead rv">Bien choisir, c'est déjà se protéger. Nos guides pratiques, écrits par l'équipe technique.</p>
          <div className="guides">
            {GUIDES.map((gd, i) => <article key={gd.id} className="gd rv" style={{ '--i': i }}>
              <Photo name={['soudure', 'gants', 'gaz'][i % 3]} />
              <div className="in"><span className="tag">{gd.tag}</span><h3>{gd.t}</h3><p>{gd.d}</p><button className="btn b-ghost sm" onClick={() => setGuide(gd)}>Lire le guide</button></div>
            </article>)}
          </div>
        </div></section>

        <section className="band cta" id="contact"><div className="wrap cgrid">
          <div>
            <h2 className="rv" style={{ marginBottom: 14 }}>Besoin d'être guidé dans votre choix ?</h2>
            <p className="rv" style={{ fontSize: 18, maxWidth: '46ch', color: '#c9ced4' }}>Envoyez-nous votre liste ou décrivez vos postes de travail : un conseiller vous répond avec un devis détaillé, et se déplace si besoin pour évaluer les risques sur site. <span className="ph">Filiale du groupe ATS.</span></p>
            <div className="rv" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
              <button className="btn b-ylw" onClick={openQuote}>Demander un devis</button>
              <a className="btn b-line" href={waHref('Bonjour ProtectAssur, je souhaite être conseillé.')}>Écrire sur WhatsApp</a>
            </div>
          </div>
          <ul className="cl rv">
            <li><b>Téléphone</b><span className={phc('tel')}>{S.tel}</span></li>
            <li><b>E-mail</b><span className={phc('mail')}>{S.mail}</span></li>
            <li><b>Adresse</b><span className={phc('addr')}>{S.addr}</span></li>
            <li><b>Horaires</b><span className={phc('hours')}>{S.hours}</span></li>
            <li><b>Livraison</b><span>Sur toute la Côte d'Ivoire</span></li>
            {CONFIG.rc && <li><b>N° RC</b><span>{CONFIG.rc}</span></li>}
          </ul>
        </div></section>
      </main>}

      {guide && <div className="modal" onClick={(e) => { if (e.target === e.currentTarget) setGuide(null); }}>
        <article className="mbox guide" role="dialog" aria-modal="true" aria-label={guide.t}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}><span className="tag">{guide.tag}</span><button className="x" autoFocus onClick={() => setGuide(null)} aria-label="Fermer">×</button></div>
          <h3>{guide.t}</h3>
          {guide.body.map((t, i) => <p key={i}>{t}</p>)}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><button className="btn b-red" onClick={() => { setGuide(null); goCat(); }}>Voir le catalogue</button><button className="btn b-ghost" onClick={() => { setGuide(null); openQuote(); }}>Demander conseil</button></div>
        </article>
      </div>}

      {cmpItems.length > 0 && <div className="cmpbar" role="region" aria-label="Comparateur">
        <div className="cmp-th">{cmpItems.map((p) => <button key={p.id} onClick={() => toggleCmp(p.id)} title={`Retirer ${p.name}`} style={{ '--c': GAMMES[p.g].c }}><ProductPic p={p} /><i>×</i></button>)}</div>
        <span>{cmpItems.length} article{cmpItems.length > 1 ? 's' : ''} à comparer</span>
        <button className="btn b-ylw sm" disabled={cmpItems.length < 2} onClick={() => setCmpOpen(true)}>Comparer</button>
        <button className="btn b-line sm" onClick={() => setCmp([])}>Vider</button>
      </div>}

      {cmpOpen && cmpItems.length > 0 && (() => {
        const keys = [...new Set(cmpItems.flatMap((p) => (p.specs || []).map(([k]) => k)))].slice(0, 12);
        const rows = [['Marque', (p) => p.brand], ['Famille', (p) => FAMILLES[p.fam]?.n || GAMMES[p.g].n], ['Référence', (p) => p.ref], ['Marquage', (p) => p.norm],
          ['Ce que dit le marquage', (p) => decode(p.norm).map(([k]) => k).join(', ')], ...keys.map((k) => [k, (p) => (p.specs || []).find(([x]) => x === k)?.[1]]), ['Disponibilité', (p) => <StockPill p={p} />]];
        return <div className="modal" onClick={(e) => { if (e.target === e.currentTarget) setCmpOpen(false); }}>
          <div className="mbox cmpbox" role="dialog" aria-modal="true" aria-label="Comparateur">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h3 style={{ margin: 0 }}>Comparer {cmpItems.length} articles</h3><button className="x" autoFocus onClick={() => setCmpOpen(false)} aria-label="Fermer">×</button></div>
            <div className="tw"><table className="cmpt"><thead><tr><th />{cmpItems.map((p) => <th key={p.id}><button className="cmp-p" onClick={() => { setCmpOpen(false); openProduct(p.id); }} style={{ '--c': GAMMES[p.g].c }}><span className="pimg"><ProductPic p={p} /></span><b>{p.name}</b></button></th>)}</tr></thead>
              <tbody>{rows.map(([l, f]) => <tr key={l}><th>{l}</th>{cmpItems.map((p) => <td key={p.id}>{f(p) || '–'}</td>)}</tr>)}
                <tr><th>Fiche technique</th>{cmpItems.map((p) => <td key={p.id}>{p.fiche ? <FicheBtn p={p} toast={toast} className="fb" label="PDF" /> : 'Sur demande'}</td>)}</tr>
                <tr><th />{cmpItems.map((p) => <td key={p.id}><button className="btn b-red sm" onClick={() => add(p.id)}>Ajouter au devis</button></td>)}</tr></tbody></table></div>
          </div>
        </div>;
      })()}

      <a className="wa-fab" href={waHref('Bonjour ProtectAssur, je souhaite un renseignement.')} target="_blank" rel="noopener" aria-label="Écrire à ProtectAssur sur WhatsApp">{WA_SVG}<span>WhatsApp</span></a>

      <footer className="band ft"><div className="wrap">
        <div className="fgrid">
          <div><a className="logo" href="#top" style={{ marginBottom: 10 }}><Logo /></a><p>Votre partenaire sécurité en Côte d'Ivoire : EPI, incendie, détection de gaz, secours, maintenance et formation.</p></div>
          <div><h4>Produits</h4><ul>{famsOn.map(([k]) => k).map((k) => <li key={k}><a href="#catalogue" onClick={() => showFam(k)}>{FAMILLES[k].n}</a></li>)}</ul></div>
          <div><h4>Services</h4><ul><li><a href="#services">Étalonnage des détecteurs</a></li><li><a href="#services">Remplissage ARI</a></li><li><a href="#services">Extincteurs</a></li><li><a href="#services">Formation</a></li><li><a href="#services">Audit de site</a></li></ul></div>
          <div><h4>Entreprise</h4><ul><li><a href="#apropos">Qui sommes-nous</a></li><li><a href="#conseils">Conseils</a></li><li><a href="#secteurs">Secteurs</a></li><li><a href="#contact">Contact</a></li>{Object.entries(CONFIG.social).filter(([, u]) => u).map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener">{n}</a></li>)}</ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} {CONFIG.legal}{CONFIG.rc && <> · RC {CONFIG.rc}</>} · Siège : {CONFIG.addr}</span><span>Site réalisé par FADIGA ISSOUF</span></div>
        <p className="credits">Photos : <a href="https://www.pexels.com/fr-fr/">Pexels</a>, licence libre. Images produits et fiches techniques : documentation des fabricants.</p>
      </div></footer>
    </>
  );
}
