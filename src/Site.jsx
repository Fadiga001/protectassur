import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GAMMES, ICONS, SIGNS, SERVICES, SECTEURS, STEPS, MAN_BASE, MAN_LAYERS, SEED } from './data.js';
import { PHOTOS } from './photos.js';
import { nf, norm, today } from './store.js';
import { Photo, ProductPic, Price, StockPill, Svg, Logo } from './ui.jsx';

const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const NORMS = [['EN 397', 'Casques'], ['EN 166', 'Lunettes'], ['EN 352', 'Antibruit'], ['EN 149', 'Masques FFP'], ['EN 388', 'Gants'], ['EN ISO 20471', 'Haute visibilité'], ['EN ISO 20345', 'Chaussures'], ['EN 361', 'Antichute'], ['ATEX', 'Détection de gaz'], ['EN 3', 'Extincteurs']];
const SAY = "Un casque fissuré, un détecteur jamais étalonné, un extincteur vide : un équipement qui ne fonctionne pas est plus dangereux que pas d'équipement du tout. Nous fournissons, nous vérifions, nous remplaçons.";

// Apparition au défilement
function useReveal(deps = []) {
  useEffect(() => {
    // les éléments masqués par clip-path ne « croisent » jamais l'écran : on observe leur parent
    const map = new Map();
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      (map.get(en.target) || []).forEach((el) => el.classList.add('in'));
      io.unobserve(en.target);
    }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('.rv:not(.in),.tile:not(.in)').forEach((el) => {
      const o = el.tagName === 'H2' ? el.parentElement : el;
      map.set(o, [...(map.get(o) || []), el]); io.observe(o);
    });
    return () => io.disconnect();
  }, deps); // eslint-disable-line
}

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

export default function Site({ store, toast, openProduct, openQuote }) {
  const { db, basket, setBasket } = store;
  const pub = useMemo(() => db.products.filter((p) => p.pub), [db.products]);
  const [cg, setCg] = useState('all');
  const [cq, setCq] = useState('');
  const [hq, setHq] = useState('');
  const [step, setStep] = useState(0);
  const sayRef = useRef(null);
  const [lit, setLit] = useState(RM ? 999 : 0);
  const words = SAY.split(' ');
  useReveal([pub.length]);

  const list = useMemo(() => {
    const q = norm(cq.trim());
    return pub.filter((p) => (cg === 'all' || p.g === cg) && (!q || q.split(/\s+/).every((w) => norm(`${p.name} ${p.norm} ${p.brand} ${GAMMES[p.g].n}`).includes(w))));
  }, [pub, cg, cq]);
  const feat = pub.find((p) => p.feat) || pub[0];
  const goCat = () => document.getElementById('catalogue')?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });

  // étapes de l'opérateur
  useEffect(() => {
    const steps = [...document.querySelectorAll('.step')];
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) setStep(steps.indexOf(en.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, []);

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
    };
    const h = () => { if (!tick) { tick = true; requestAnimationFrame(onS); } };
    addEventListener('scroll', h, { passive: true }); onS();
    return () => removeEventListener('scroll', h);
  }, []); // eslint-disable-line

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
  }, []);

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

  return (
    <>
      <header className="hd">
        <a className="logo" href="#top" aria-label="ProtectAssur, accueil"><Logo /></a>
        <nav><a href="#gammes">Gammes</a><a href="#catalogue">Catalogue</a><a href="#equiper">S'équiper</a><a href="#services">Services</a><a href="#secteurs">Secteurs</a><a href="#contact">Contact</a></nav>
        <button className="btn b-red bask" style={{ marginLeft: 'auto' }} onClick={openQuote} aria-label="Ouvrir ma demande de devis">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M9 14h6M9 17h4" /></svg>
          <span>Ma demande de devis</span><b>{count}</b>
        </button>
      </header>

      <main id="top">
        <section className="bento" aria-label="Présentation">
          <div className="tile t-main">
            <Photo name="hero" />
            <h1>{'Des équipements de sécurité qui tiennent leur promesse.'.split(' ').map((w, i) => <React.Fragment key={i}><span className="w"><span style={{ '--d': i }}>{w}</span></span>{' '}</React.Fragment>)}</h1>
            <p>EPI, détection de gaz, matériel incendie et secours, livrés, installés et vérifiés sur vos sites <span className="ph">partout en Côte d'Ivoire</span>.</p>
            <form className="srch" role="search" onSubmit={(e) => { e.preventDefault(); setCq(hq); setCg('all'); goCat(); }}>
              <input value={hq} onChange={(e) => setHq(e.target.value)} placeholder="Casque, gants EN 388, extincteur…" aria-label="Rechercher un équipement" />
              <button className="btn b-red sm" type="submit">Rechercher</button>
            </form>
          </div>
          <div className="tile t-feat">
            {feat ? (<>
              <div>
                <small>Produit vedette · {GAMMES[feat.g].n}</small>
                <h3>{feat.name}</h3>
                <p style={{ fontSize: 15 }}>{feat.norm ? `Norme ${feat.norm}. ` : ''}{feat.price ? `À partir de ${nf(feat.price)} FCFA HT.` : 'Prix sur devis.'}</p>
                <button className="btn b-ink sm" onClick={() => add(feat.id)}>Ajouter au devis</button>
              </div>
              <div className="art" id="fart">{feat.img ? <img src={feat.img} alt="" /> : <Svg html={(ICONS[feat.icon] || '').replace('stroke-width="3.2"', 'stroke-width="2.6"')} />}</div>
            </>) : <p>Aucun produit publié.</p>}
          </div>
          <div className="tile t-stat"><span style={{ fontWeight: 600 }}>Références disponibles sur stock à Abidjan</span><Counter to={3000} suffix="+" /></div>
          <div className="tile t-gas">
            <svg viewBox="0 0 64 64" aria-hidden="true"><rect x="16" y="6" width="32" height="52" rx="7" fill="#fff" /><rect x="22" y="13" width="20" height="14" rx="2" fill="#7cff9a" /><circle cx="26" cy="38" r="3" fill="#0a5cb8" /><circle cx="38" cy="38" r="3" fill="#0a5cb8" /><rect x="22" y="46" width="20" height="5" rx="2" fill="#ffd21f" /></svg>
            <h3>Étalonnage de vos détecteurs de gaz, certificat remis pour chaque appareil.</h3>
            <a className="btn b-ylw sm" href="#services" style={{ alignSelf: 'flex-start' }}>Voir la maintenance</a>
          </div>
        </section>

        <div className="norms" aria-hidden="true"><div className="trk">{[...NORMS, ...NORMS].map(([a, b], i) => <span key={i}><b>{a}</b>{b}</span>)}</div></div>

        <section className="band"><p className="say" ref={sayRef}>{words.map((w, i) => <React.Fragment key={i}><span className={`${/fonctionne|dangereux|vérifions/.test(w) ? 'hl ' : ''}${i < lit ? 'lit' : ''}`}>{w}</span>{' '}</React.Fragment>)}</p></section>

        <section className="band" id="gammes" style={{ paddingTop: 0 }}>
          <div className="wrap"><h2 className="rv">Quatre gammes, rangées comme vos panneaux de sécurité.</h2><p className="lead rv">Bleu pour l'obligation, jaune pour le danger, rouge pour le feu, vert pour le secours.</p></div>
          <div className="stk">
            {Object.entries(GAMMES).map(([k, g], i) => {
              const n = pub.filter((p) => p.g === k).length;
              return (
                <article key={k} className={`sc ${g.cls}`} style={{ '--i': i }}>
                  <div>
                    <span className="k">{g.k}</span><h3>{g.n}</h3>
                    <ul>{g.list.map((x) => <li key={x}>{x}</li>)}</ul>
                    <button className={`btn ${k === 'gaz' ? 'b-ink' : 'b-ylw'}`} onClick={() => { setCg(k); setCq(''); goCat(); }}>Voir les {n} produit{n > 1 ? 's' : ''}</button>
                  </div>
                  <div className="media"><Photo name={g.photo} style={{ '--c': g.c }} /><div className="sig"><Svg html={SIGNS[k]} /></div></div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="band" id="catalogue" style={{ background: 'var(--soft)' }}><div className="wrap">
          <h2 className="rv">Le catalogue.</h2>
          <p className="lead rv">Ajoutez les équipements à votre demande de devis : nous répondons avec les prix, les délais et les tailles disponibles.</p>
          <div className="ctop">
            <div className="chips" role="group" aria-label="Filtrer par gamme">
              {[['all', 'Tout', 'var(--ink)'], ...Object.entries(GAMMES).map(([k, g]) => [k, g.n, g.c])].map(([k, n, c]) => (
                <button key={k} className="chip" style={{ '--c': c }} aria-pressed={cg === k} onClick={() => setCg(k)}>{k !== 'all' && <i />}{n}</button>
              ))}
            </div>
            <div className="csearch"><input type="search" value={cq} onChange={(e) => setCq(e.target.value)} placeholder="Rechercher un produit ou une norme" aria-label="Rechercher dans le catalogue" /></div>
          </div>
          <div className="grid">
            {list.length ? list.map((p) => (
              <article className="pc" key={p.id} style={{ '--c': GAMMES[p.g].c }} onPointerMove={tilt} onPointerLeave={untilt}><i className="glare" />
                <button className="pimg" onClick={() => openProduct(p.id)} aria-label={p.name}><ProductPic p={p} />{p.norm && <span className="nb">{p.norm}</span>}</button>
                <div className="pb">
                  <span className="br">{p.brand} · {GAMMES[p.g].n}</span>
                  <button className="nm" onClick={() => openProduct(p.id)}>{p.name}</button>
                  <span className="pr"><Price p={p} /></span>
                  <div className="pf"><StockPill p={p} /><button className="btn b-red sm" onClick={() => add(p.id)}>Ajouter au devis</button></div>
                </div>
              </article>
            )) : <div className="empty" style={{ gridColumn: '1/-1' }}><b>Aucun produit ne correspond.</b><br />Décrivez votre besoin dans la demande de devis : nous trouvons aussi les produits hors catalogue.</div>}
          </div>
          <p className="note" style={{ marginTop: 14 }}>{list.length} produit{list.length > 1 ? 's' : ''}. Catalogue d'exemple : prix et marques à remplacer par ceux de ProtectAssur depuis le tableau de bord.</p>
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
          <p className="lead rv">Nos techniciens vérifient, entretiennent et forment vos équipes sur site. Rythmes indicatifs, selon fabricant et réglementation.</p>
          <div className="strip">
            <figure className="rv"><Photo name="hauteur" /><figcaption>Travail en hauteur : harnais vérifiés avant chaque chantier</figcaption></figure>
            <figure className="rv"><Photo name="soudure" /><figcaption>Ateliers : protections adaptées au poste</figcaption></figure>
            <figure className="rv"><Photo name="extincteurs" /><figcaption>Extincteurs vérifiés et étiquetés</figcaption></figure>
          </div>
          <div className="svl">
            {SERVICES.map(([ic, t, p, r]) => <div className="sv rv" key={t}><Svg html={ICONS[ic]} /><h3>{t}</h3><p>{p}</p><span className="rh">{r}</span></div>)}
          </div>
        </div></section>

        <section className="band" id="secteurs"><div className="wrap">
          <h2 className="rv">Un kit de départ pour chaque secteur.</h2>
          <p className="lead rv">Ajoutez le kit de base d'un poste à votre demande, puis ajustez les quantités.</p>
          <div className="secs">
            {SECTEURS.map((k) => <div className="sec rv" key={k.n}><Photo name={k.photo} /><div className="in"><h3>{k.n}</h3><p>{k.d}</p><button className="btn b-ghost sm" onClick={() => addKit(k)}>Ajouter le kit au devis</button></div></div>)}
          </div>
        </div></section>

        <section className="band cta" id="contact"><div className="wrap cgrid">
          <div>
            <h2 className="rv" style={{ marginBottom: 14 }}>Un site à équiper, un détecteur à étalonner ?</h2>
            <p className="rv" style={{ fontSize: 18, maxWidth: '46ch', color: '#c9ced4' }}>Un conseiller se déplace sur votre site pour évaluer les risques et chiffrer l'équipement. <span className="ph">Filiale du groupe ATS.</span></p>
            <div className="rv" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
              <button className="btn b-ylw" onClick={openQuote}>Ma demande de devis</button>
              <a className="btn b-line" href={`https://wa.me/${String(S.wa).replace(/\D/g, '')}`}>Écrire sur WhatsApp</a>
            </div>
          </div>
          <ul className="cl rv">
            <li><b>Téléphone</b><span className={phc('tel')}>{S.tel}</span></li>
            <li><b>E-mail</b><span className={phc('mail')}>{S.mail}</span></li>
            <li><b>Adresse</b><span className={phc('addr')}>{S.addr}</span></li>
            <li><b>Horaires</b><span className={phc('hours')}>{S.hours}</span></li>
          </ul>
        </div></section>
      </main>

      <footer className="band ft"><div className="wrap">
        <div className="fgrid">
          <div><a className="logo" href="#top" style={{ marginBottom: 10 }}><span className="ph">ProtectAssur</span></a><p>Équipements de sécurité, détection et maintenance pour les entreprises de Côte d'Ivoire.</p></div>
          <div><h4>Gammes</h4><ul><li><a href="#gammes">Protection individuelle</a></li><li><a href="#gammes">Détection de gaz</a></li><li><a href="#gammes">Incendie</a></li><li><a href="#gammes">Secours</a></li></ul></div>
          <div><h4>Services</h4><ul><li><a href="#services">Étalonnage</a></li><li><a href="#services">Extincteurs</a></li><li><a href="#services">Formation</a></li><li><a href="#services">Audit de site</a></li></ul></div>
          <div><h4>Entreprise</h4><ul><li><a href="#secteurs">Secteurs</a></li><li><a href="#contact">Contact</a></li><li><span className="ph">Facebook · LinkedIn</span></li></ul></div>
        </div>
        <div className="legal"><span>© 2026 <span className="ph">ProtectAssur SARL, RCCM à compléter</span></span><span>Site réalisé par FADIGA ISSOUF</span></div>
        <p className="credits">Photos : <a href="https://www.pexels.com/fr-fr/">Pexels</a>, licence libre. Liste des photos dans IMAGES-CREDITS.md.</p>
      </div></footer>
    </>
  );
}
