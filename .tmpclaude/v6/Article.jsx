import React, { useEffect, useMemo, useRef } from 'react';
import { GAMMES } from './data.js';
import { FAMILLES, decode } from './catalog.js';
import { assetUrl, kb } from './files.js';
import { ProductPic, Price, StockPill, FicheBtn, useReveal } from './ui.jsx';

const RM = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Page article : un produit, sa fiche technique et le décodage de son marquage
export default function Article({ p, all, toast, addToQuote, openProduct, waHref, inCmp, toggleCmp }) {
  const g = GAMMES[p.g], fam = FAMILLES[p.fam];
  const codes = useMemo(() => decode(p.norm), [p.norm]);
  const rel = useMemo(() => {
    const same = all.filter((x) => x.id !== p.id && x.pub && (x.fam === p.fam || (!p.fam && x.g === p.g)));
    return same.slice(0, 8);
  }, [all, p]);
  const stage = useRef(null);
  useReveal([p.id]);

  // parallaxe de la référence géante et léger flottement du produit
  useEffect(() => {
    if (RM) return;
    let raf = 0;
    const f = () => {
      raf = 0; const el = stage.current; if (!el) return;
      const y = scrollY;
      el.style.setProperty('--py', `${y * 0.25}px`);
      el.style.setProperty('--rot', `${Math.min(8, y * 0.02)}deg`);
    };
    const h = () => { if (!raf) raf = requestAnimationFrame(f); };
    addEventListener('scroll', h, { passive: true }); f();
    return () => { removeEventListener('scroll', h); cancelAnimationFrame(raf); };
  }, [p.id]);

  // loupe : zoom sur la photo qui suit le pointeur
  const lens = (e) => {
    if (RM || e.pointerType !== 'mouse') return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--lx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--ly', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const facts = [['Référence', p.ref], ['Marque', p.brand], ['Famille', fam?.n || g.n], ...(p.facts || [])].filter(([, v]) => v);

  return (
    <main className="ap" style={{ '--c': g.c }}>
      <nav className="crumbs wrap" aria-label="Fil d'Ariane">
        <a href="#top">Accueil</a><span>›</span><a href="#catalogue">{g.n}</a>{fam && <><span>›</span><a href="#catalogue">{fam.n}</a></>}<span>›</span><b>{p.name}</b>
      </nav>

      <section className="ap-hero wrap">
        <div className={`ap-stage ${g.cls}`} ref={stage} onPointerMove={lens}>
          <span className="ap-ref" aria-hidden="true">{p.ref || p.brand}</span>
          <div className="ap-pic"><ProductPic p={p} eager /></div>
          {p.img && <div className="ap-zoom" aria-hidden="true" style={{ backgroundImage: `url("${assetUrl(p.img)}")` }} />}
          {p.fiche && p.cut && <span className="ap-src">Image extraite de la fiche technique</span>}
        </div>
        <div className="ap-info">
          <span className="ap-k">{p.brand} · {fam?.n || g.n}</span>
          <h1>{p.name}</h1>
          {p.norm && <div className="ap-norm">{(p.norm.match(/EN(?: ISO)? [\d-]+|IEC \d+|\S+/g) || []).map((t, i) => <span key={i} style={{ '--n': i }} className={codes.some(([k]) => k === t) ? 'on' : ''}>{t}</span>)}</div>}
          <p className="ap-desc">{p.desc}</p>
          <dl className="ap-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="ap-buy">
            <span className="pr"><Price p={p} /></span><StockPill p={p} />
          </div>
          <div className="ap-cta">
            <button className="btn b-red" onClick={() => addToQuote(p)}>Ajouter à ma demande de devis</button>
            <FicheBtn p={p} toast={toast} className="btn b-ink" label="Télécharger la fiche technique" />
          </div>
          <div className="ap-cta ap-cta2">
            {waHref && <a className="btn b-wa" href={waHref(`Bonjour ProtectAssur, je souhaite un devis pour : ${p.name}${p.ref ? ` (réf. ${p.ref})` : ''}.`)} target="_blank" rel="noopener">Demander sur WhatsApp</a>}
            {toggleCmp && <button type="button" className="btn b-ghost" aria-pressed={inCmp} onClick={() => toggleCmp(p.id)}>{inCmp ? '✓ Dans le comparateur' : 'Comparer'}</button>}
          </div>
          {!p.fiche && <p className="note">Fiche technique disponible sur demande auprès de nos conseillers.</p>}
        </div>
      </section>

      {codes.length > 0 && <section className="band ap-dec"><div className="wrap">
        <h2 className="rv">Ce que garantit le marquage.</h2>
        <p className="lead rv">Chaque code inscrit sur le produit correspond à un essai réussi en laboratoire. Voici leur traduction en clair.</p>
        <div className="codes">{codes.map(([k, v], i) => <div className="code rv" key={k} style={{ '--i': i }}><b>{k}</b><p>{v}</p></div>)}</div>
      </div></section>}

      <section className="band ap-doc"><div className="wrap ap-docg">
        <div>
          <h2 className="rv">{p.specs?.length ? 'Caractéristiques techniques.' : 'Documentation.'}</h2>
          {p.specs?.length
            ? <table className="spec rv"><tbody>{p.specs.map(([k, v], i) => <tr key={i}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
            : <p className="lead rv">Les caractéristiques détaillées figurent dans la fiche technique du fabricant.</p>}
        </div>
        {p.fiche ? <aside className="sheet rv">
          <div className="sheet-pg">{p.thumb ? <img src={assetUrl(p.thumb)} alt={`Première page de la fiche technique ${p.name}`} loading="lazy" /> : <span className="pdf">PDF</span>}<i className="fold" /></div>
          <div className="sheet-in">
            <span className="ap-k">Fiche technique du fabricant</span>
            <h3>{p.name}</h3>
            <p className="note">PDF{p.pages ? ` · ${p.pages} page${p.pages > 1 ? 's' : ''}` : ''}{p.size ? ` · ${kb(p.size)}` : ''}. Normes, matériaux, tailles et entretien, à joindre à vos dossiers HSE.</p>
            <div className="ap-cta"><FicheBtn p={p} toast={toast} className="btn b-red" label="Télécharger" /><FicheBtn p={p} className="btn b-ghost" label="Consulter" view /></div>
          </div>
        </aside> : <aside className="sheet rv"><div className="sheet-in"><h3>Besoin de la fiche technique ?</h3><p className="note">Demandez-la avec votre devis, nous l'envoyons avec la proposition.</p><button className="btn b-red" onClick={() => addToQuote(p)}>Ajouter au devis</button></div></aside>}
      </div></section>

      {rel.length > 0 && <section className="band ap-rel" style={{ background: 'var(--soft)' }}><div className="wrap">
        <h2 className="rv">Dans la même famille.</h2>
        <div className="rel">{rel.map((x) => <button key={x.id} className="rc rv" onClick={() => openProduct(x.id)} style={{ '--c': GAMMES[x.g].c }}>
          <span className="pimg"><ProductPic p={x} /></span><span className="br">{x.brand}</span><b>{x.name}</b>{x.fiche && <span className="ft-tag">Fiche technique</span>}
        </button>)}</div>
      </div></section>}
    </main>
  );
}
