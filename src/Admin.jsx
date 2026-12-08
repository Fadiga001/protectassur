import React, { useState } from 'react';
import { GAMMES, ICON_NAMES, QUOTE_STATUS, QUOTE_CLS, SEED } from './data.js';
import { nf, norm } from './store.js';
import { ProductPic } from './ui.jsx';

const I = {
  dash: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" /></svg>,
  box: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8" /></svg>,
  quote: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M9 14h6M9 17h4" /></svg>,
  gear: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></svg>,
};
const Thumb = ({ p }) => <div className="tth" style={{ '--c': GAMMES[p.g].c }}><ProductPic p={p} /></div>;

export default function Admin({ store, toast, toSite, setModal }) {
  const { db, setDb, reset } = store;
  const [av, setAv] = useState('dash');
  const [pf, setPf] = useState('');
  const [pg, setPg] = useState('all');
  const byId = (id) => db.products.find((p) => p.id === id);
  const lineTotal = (q) => q.lines.reduce((a, [id, n]) => { const p = byId(id); return a + (p && p.price ? p.price * n : 0); }, 0);
  const upd = (fn) => setDb((d) => fn(JSON.parse(JSON.stringify(d))));
  const nq = db.quotes.filter((q) => q.st === 'Nouvelle').length;

  const editProduct = (id) => setModal(<ProductForm p={id ? byId(id) : null} onClose={() => setModal(null)} onSave={(d) => {
    upd((x) => { if (id) Object.assign(x.products.find((p) => p.id === id), d); else x.products.unshift({ id: Math.max(0, ...x.products.map((p) => p.id)) + 1, feat: false, ...d }); return x; });
    setModal(null); setAv('prod');
    toast(id ? 'Produit mis à jour' : d.pub ? 'Produit ajouté et publié dans le catalogue' : 'Produit ajouté, non publié');
  }} />);
  const delProduct = (p) => setModal(
    <div className="mbox" role="dialog" aria-modal="true" aria-label="Supprimer">
      <h3>Supprimer « {p.name} » ?</h3>
      <p style={{ margin: 0 }}>Le produit disparaît du catalogue. Les demandes de devis qui le contiennent l'afficheront comme « produit supprimé ».</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button className="btn b-ghost" onClick={() => setModal(null)}>Annuler</button>
        <button className="btn b-red" onClick={() => { upd((x) => { x.products = x.products.filter((y) => y.id !== p.id); return x; }); setModal(null); toast('Produit supprimé'); }}>Supprimer</button>
      </div>
    </div>);

  const QTable = ({ l }) => l.length ? (
    <div className="tw"><table><thead><tr><th>Demande</th><th>Date</th><th>Société</th><th className="r">Articles</th><th className="r">Estimation HT</th><th>Statut</th></tr></thead>
      <tbody>{l.map((q) => <tr key={q.id}><td><button className="btn b-ghost sm" onClick={() => setAv('quotes')}>{q.id}</button></td><td style={{ whiteSpace: 'nowrap' }}>{q.date}</td><td>{q.soc}</td><td className="r">{q.lines.reduce((a, x) => a + x[1], 0)}</td><td className="r">{nf(lineTotal(q))} FCFA</td><td><span className={`pill ${QUOTE_CLS[q.st] || ''}`}>{q.st}</span></td></tr>)}</tbody></table></div>
  ) : <p className="note">Aucune demande pour le moment. Faites un essai depuis le site public.</p>;

  let body;
  if (av === 'dash') {
    const P = db.products, low = P.filter((p) => p.stock <= 15), val = P.reduce((a, p) => a + p.price * p.stock, 0);
    const mx = Math.max(1, ...Object.keys(GAMMES).map((k) => P.filter((p) => p.g === k).length));
    body = <>
      <div className="ahead"><div><h2>Vue d'ensemble</h2><p className="note" style={{ margin: 0 }}>Ce que voient les visiteurs, et ce qui attend une action.</p></div><button className="btn b-red" onClick={() => editProduct(0)}>+ Nouveau produit</button></div>
      <div className="kpis">
        <div className="kpi"><span>Produits publiés</span><b>{P.filter((p) => p.pub).length}</b><span>sur {P.length} au catalogue</span></div>
        <div className="kpi"><span>Demandes de devis nouvelles</span><b style={{ color: 'var(--red)' }}>{nq}</b><span>{db.quotes.length} au total</span></div>
        <div className="kpi"><span>Stock bas (15 ou moins)</span><b>{low.length}</b><span>références à réapprovisionner</span></div>
        <div className="kpi"><span>Valeur du stock HT</span><b>{(val / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} M</b><span>FCFA, hors prix sur devis</span></div>
      </div>
      <div className="two">
        <div className="panel"><h3 style={{ marginBottom: 10 }}>Produits par gamme</h3>{Object.entries(GAMMES).map(([k, g]) => { const n = P.filter((p) => p.g === k).length; return <div className="hb" key={k} style={{ '--c': g.c }}><span>{g.n}</span><i style={{ width: `${(n / mx) * 100}%` }} /><b>{n}</b></div>; })}</div>
        <div className="panel"><h3 style={{ marginBottom: 10 }}>À réapprovisionner</h3>{low.length ? low.slice(0, 6).map((p) => <div key={p.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--line)' }}><Thumb p={p} /><span style={{ flex: 1, fontSize: 14.5 }}>{p.name}</span><b>{p.stock}</b></div>) : <p className="note">Aucun produit sous le seuil.</p>}</div>
      </div>
      <div className="panel"><div className="ahead" style={{ marginBottom: 12 }}><h3>Dernières demandes de devis</h3><button className="btn b-ghost sm" onClick={() => setAv('quotes')}>Toutes les demandes</button></div><QTable l={db.quotes.slice(0, 4)} /></div>
    </>;
  } else if (av === 'prod') {
    const q = norm(pf.trim());
    const l = db.products.filter((p) => (pg === 'all' || p.g === pg) && (!q || norm(`${p.name} ${p.norm} ${p.brand}`).includes(q)));
    body = <>
      <div className="ahead"><div><h2>Produits</h2><p className="note" style={{ margin: 0 }}>Un produit publié apparaît aussitôt dans le catalogue du site. L'étoile le met en vedette en haut de l'accueil.</p></div><button className="btn b-red" onClick={() => editProduct(0)}>+ Nouveau produit</button></div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <input type="search" value={pf} onChange={(e) => setPf(e.target.value)} placeholder="Rechercher un produit" style={{ flex: '1 1 220px' }} aria-label="Rechercher un produit" />
        <select value={pg} onChange={(e) => setPg(e.target.value)} style={{ flex: '0 1 240px' }} aria-label="Gamme"><option value="all">Toutes les gammes</option>{Object.entries(GAMMES).map(([k, g]) => <option key={k} value={k}>{g.n}</option>)}</select>
      </div>
      <div className="tw"><table><thead><tr><th></th><th>Produit</th><th>Gamme</th><th>Norme</th><th className="r">Prix HT</th><th className="r">Stock</th><th>Publié</th><th>Vedette</th><th></th></tr></thead><tbody>
        {l.length ? l.map((p) => <tr key={p.id}>
          <td><Thumb p={p} /></td>
          <td style={{ minWidth: 200 }}><b>{p.name}</b><div className="note">PA-{String(p.id).padStart(4, '0')} · {p.brand}</div></td>
          <td style={{ whiteSpace: 'nowrap' }}>{GAMMES[p.g].n}</td>
          <td style={{ whiteSpace: 'nowrap' }}>{p.norm || '—'}</td>
          <td className="r">{p.price ? nf(p.price) : 'Sur devis'}</td>
          <td className="r">{p.stock}</td>
          <td><label className="sw2"><input type="checkbox" checked={p.pub} aria-label={`Publier ${p.name}`} onChange={(e) => { const v = e.target.checked; upd((x) => { x.products.find((y) => y.id === p.id).pub = v; return x; }); toast(v ? 'Produit publié sur le site' : 'Produit retiré du site'); }} /><span /></label></td>
          <td><button className="star" aria-pressed={p.feat} aria-label="Mettre en vedette" onClick={() => { const on = !p.feat; upd((x) => { x.products.forEach((y) => { y.feat = y.id === p.id ? on : false; }); return x; }); toast(on ? "Produit mis en vedette sur l'accueil" : 'Vedette retirée'); }}>★</button></td>
          <td style={{ whiteSpace: 'nowrap' }}><button className="btn b-ghost sm" onClick={() => editProduct(p.id)}>Modifier</button> <button className="btn b-ghost sm" style={{ color: 'var(--red)' }} onClick={() => delProduct(p)}>Supprimer</button></td>
        </tr>) : <tr><td colSpan="9" className="note">Aucun produit.</td></tr>}
      </tbody></table></div>
    </>;
  } else if (av === 'quotes') {
    body = <>
      <div className="ahead"><div><h2>Demandes de devis</h2><p className="note" style={{ margin: 0 }}>Les demandes envoyées depuis le site arrivent ici. Changez le statut au fil du traitement.</p></div></div>
      {db.quotes.length ? db.quotes.map((q) => <div className="panel" key={q.id} style={{ display: 'grid', gap: 10 }}>
        <div className="ahead"><div><h3>{q.id} · {q.soc}</h3><p className="note" style={{ margin: 0 }}>{q.date} · {q.nom} · {q.tel}{q.email ? ` · ${q.email}` : ''}</p></div>
          <select value={q.st} style={{ width: 'auto' }} aria-label={`Statut de ${q.id}`} onChange={(e) => { const v = e.target.value; upd((x) => { x.quotes.find((y) => y.id === q.id).st = v; return x; }); toast('Statut mis à jour'); }}>{QUOTE_STATUS.map((s) => <option key={s}>{s}</option>)}</select></div>
        {q.msg && <p style={{ margin: 0 }}>« {q.msg} »</p>}
        <div className="tw"><table><thead><tr><th>Produit</th><th className="r">Quantité</th><th className="r">Prix HT</th><th className="r">Total HT</th></tr></thead><tbody>
          {q.lines.length ? q.lines.map(([id, n]) => { const p = byId(id); return <tr key={id}><td>{p ? p.name : 'Produit supprimé'}</td><td className="r">{n}</td><td className="r">{p && p.price ? nf(p.price) : 'Sur devis'}</td><td className="r">{p && p.price ? nf(p.price * n) : '—'}</td></tr>; }) : <tr><td colSpan="4" className="note">Besoin décrit dans le message.</td></tr>}
        </tbody></table></div>
        <p style={{ margin: 0, textAlign: 'right', fontWeight: 700 }}>Estimation : {nf(lineTotal(q))} FCFA HT, hors produits sur devis</p>
      </div>) : <p className="note">Aucune demande.</p>}
    </>;
  } else {
    body = <Settings settings={db.settings} onSave={(s) => { upd((x) => { x.settings = s; return x; }); toast('Coordonnées enregistrées et publiées sur le site'); }} />;
  }

  return (
    <div className="adm">
      <aside className="side">
        <a className="logo" href="#top" style={{ fontSize: 21 }} onClick={(e) => { e.preventDefault(); toSite(); }}>
          <svg viewBox="0 0 34 38" aria-hidden="true"><path d="M17 1 32 6v11c0 10-6.5 16.5-15 20C8.5 33.5 2 27 2 17V6z" fill="#d0241b" /><path d="m10 18 5 5 9-10" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>Back-office
        </a>
        <nav>
          {[['dash', "Vue d'ensemble", I.dash], ['prod', 'Produits', I.box, db.products.length], ['quotes', 'Demandes de devis', I.quote, nq], ['set', 'Coordonnées du site', I.gear]].map(([k, l, ic, n]) =>
            <button key={k} aria-current={av === k} onClick={() => setAv(k)}>{ic}<span>{l}</span>{n ? <span className="cnt">{n}</span> : null}</button>)}
          <button onClick={toSite}>{I.eye}<span>Voir le site</span></button>
        </nav>
        <p className="note sdesc" style={{ marginTop: 'auto' }}>Démo : données enregistrées dans ce navigateur. En production : base de données et comptes sécurisés (voir README).</p>
        <button className="btn b-ghost sm sdesc" onClick={() => { reset(); toast('Démo réinitialisée'); }}>Réinitialiser la démo</button>
      </aside>
      <div className="amain">{body}</div>
    </div>
  );
}

function Settings({ settings, onSave }) {
  const [s, setS] = useState(settings);
  const F = [['tel', 'Téléphone'], ['mail', 'E-mail'], ['addr', 'Adresse'], ['hours', 'Horaires'], ['wa', 'Numéro WhatsApp (chiffres, avec indicatif)']];
  return <>
    <div className="ahead"><div><h2>Coordonnées du site</h2><p className="note" style={{ margin: 0 }}>Elles s'affichent dans la section Contact et sur le bouton WhatsApp.</p></div></div>
    <form className="panel fg" onSubmit={(e) => { e.preventDefault(); const o = {}; F.forEach(([k]) => { o[k] = (s[k] || '').trim() || SEED.settings[k]; }); onSave(o); }}>
      {F.map(([k, l]) => <div key={k} className={k === 'addr' || k === 'hours' ? 'full' : ''}><label className="f" htmlFor={`s-${k}`}>{l}</label><input id={`s-${k}`} value={s[k]} onChange={(e) => setS({ ...s, [k]: e.target.value })} /></div>)}
      <button className="btn b-red full" type="submit">Enregistrer</button>
    </form>
  </>;
}

function ProductForm({ p, onClose, onSave }) {
  const [f, setF] = useState(p ? { ...p, price: p.price || '', stock: p.stock || '' } : { g: 'epi', name: '', brand: '', norm: '', price: '', stock: '', icon: 'helmet', desc: '', pub: true, img: '' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const onImg = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 600 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); setF((x) => ({ ...x, img: c.toDataURL('image/jpeg', 0.8) })); }; im.onerror = () => setErr('Image illisible.'); im.src = r.result; };
    r.readAsDataURL(file);
  };
  const submit = (e) => {
    e.preventDefault();
    const pr = String(f.price).replace(/\s/g, ''), sk = String(f.stock).replace(/\s/g, '');
    if (!f.name.trim()) { setErr('Le nom du produit est obligatoire.'); return; }
    if ((pr && !/^\d+$/.test(pr)) || (sk && !/^\d+$/.test(sk))) { setErr('Le prix et le stock doivent être des nombres entiers, sans lettres.'); return; }
    onSave({ g: f.g, icon: f.icon, name: f.name.trim(), brand: f.brand.trim() || 'Sans marque', norm: f.norm.trim(), price: +pr || 0, stock: +sk || 0, desc: f.desc.trim() || 'Description à compléter.', pub: f.pub, img: f.img });
  };
  return (
    <form className="mbox" role="dialog" aria-modal="true" aria-label={p ? 'Modifier le produit' : 'Nouveau produit'} onSubmit={submit} noValidate>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h3 style={{ fontSize: 28 }}>{p ? 'Modifier le produit' : 'Nouveau produit'}</h3><button type="button" className="x" onClick={onClose} aria-label="Fermer">×</button></div>
      <div className="fg">
        <div className="full"><label className="f" htmlFor="e-name">Nom du produit</label><input id="e-name" autoFocus value={f.name} onChange={set('name')} placeholder="Ex. Gants nitrile chimiques 33 cm" /></div>
        <div><label className="f" htmlFor="e-g">Gamme</label><select id="e-g" value={f.g} onChange={set('g')}>{Object.entries(GAMMES).map(([k, g]) => <option key={k} value={k}>{g.n}</option>)}</select></div>
        <div><label className="f" htmlFor="e-icon">Pictogramme (sans photo)</label><select id="e-icon" value={f.icon} onChange={set('icon')}>{Object.entries(ICON_NAMES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div>
        <div><label className="f" htmlFor="e-brand">Marque</label><input id="e-brand" value={f.brand} onChange={set('brand')} /></div>
        <div><label className="f" htmlFor="e-norm">Norme</label><input id="e-norm" value={f.norm} onChange={set('norm')} placeholder="Ex. EN ISO 374" /></div>
        <div><label className="f" htmlFor="e-price">Prix HT en FCFA (vide = sur devis)</label><input id="e-price" inputMode="numeric" value={f.price} onChange={set('price')} /></div>
        <div><label className="f" htmlFor="e-stock">Stock</label><input id="e-stock" inputMode="numeric" value={f.stock} onChange={set('stock')} placeholder="0" /></div>
        <div className="full"><label className="f" htmlFor="e-desc">Description</label><textarea id="e-desc" value={f.desc} onChange={set('desc')} /></div>
        <div className="full up"><div className="pv">{f.img ? <img src={f.img} alt="" /> : 'Aucune photo'}</div><div><label className="f" htmlFor="e-img">Photo du produit (JPG ou PNG)</label><input id="e-img" type="file" accept="image/*" onChange={onImg} /><button type="button" className="btn b-ghost sm" style={{ marginTop: 6 }} onClick={() => setF({ ...f, img: '' })}>Retirer la photo</button></div></div>
        <label className="full" style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 600 }}><span className="sw2"><input type="checkbox" checked={f.pub} onChange={set('pub')} /><span /></span>Publier sur le site</label>
      </div>
      {err && <p className="err">{err}</p>}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}><button type="button" className="btn b-ghost" onClick={onClose}>Annuler</button><button className="btn b-red" type="submit">{p ? 'Enregistrer' : 'Ajouter le produit'}</button></div>
    </form>
  );
}
