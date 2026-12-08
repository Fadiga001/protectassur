import React, { useEffect, useRef, useState } from 'react';
import { GAMMES, SECTEURS } from './data.js';
import { useStore, today, nf } from './store.js';
import { ProductPic } from './ui.jsx';
import Site from './Site.jsx';
import Admin from './Admin.jsx';

export default function App() {
  const store = useStore();
  const { db, setDb, basket, setBasket } = store;
  const [mode, setMode] = useState(() => (location.hash === '#tableau-de-bord' ? 'admin' : 'site'));
  const [modal, setModal] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [msg, setMsg] = useState('');
  const tt = useRef();
  const toast = (m) => { setMsg(m); clearTimeout(tt.current); tt.current = setTimeout(() => setMsg(''), 3200); };
  useEffect(() => { if (store.saveError) toast("Enregistrement impossible dans ce navigateur : les changements dureront jusqu'à la fermeture de la page."); }, [store.saveError]);

  // barre de progression
  useEffect(() => {
    const bar = document.getElementById('prog');
    const f = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    addEventListener('scroll', f, { passive: true }); f();
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { setModal(null); setDrawer(false); } };
    const h = () => { if (location.hash === '#tableau-de-bord') setMode('admin'); };
    addEventListener('keydown', k); addEventListener('hashchange', h);
    return () => { removeEventListener('keydown', k); removeEventListener('hashchange', h); };
  }, []);
  const go = (m) => {
    setMode(m); setDrawer(false); setModal(null); setArt(null); scrollTo(0, 0);
    if (m === 'admin') history.replaceState(null, '', '#tableau-de-bord');
    else if (location.hash === '#tableau-de-bord' || location.hash.startsWith('#produit/')) history.replaceState(null, '', location.pathname + location.search);
  };

  // Navigation : #produit/12 ouvre la page article ; toute autre ancre revient à l'accueil
  const parse = () => { const m = location.hash.match(/^#produit\/(\d+)/); return m ? +m[1] : null; };
  const [art, setArt] = useState(parse);
  useEffect(() => {
    const h = () => {
      const id = parse();
      if (id) { setArt(id); setMode('site'); requestAnimationFrame(() => scrollTo(0, 0)); return; }
      if (location.hash === '#tableau-de-bord') return;
      setArt((cur) => {
        if (cur) { const t = location.hash.slice(1); setTimeout(() => { const el = t && document.getElementById(t); if (el) el.scrollIntoView(); else scrollTo(0, 0); }, 60); }
        return null;
      });
    };
    addEventListener('hashchange', h); return () => removeEventListener('hashchange', h);
  }, []);
  const openProduct = (id) => { location.hash = `#produit/${id}`; };
  const addToQuote = (p, q = 1) => {
    setBasket((b) => { const l = b.find((x) => x[0] === p.id); return l ? b.map((x) => (x[0] === p.id ? [p.id, x[1] + q] : x)) : [...b, [p.id, q]]; });
    toast(`« ${p.name} » ajouté à votre demande`);
  };

  return (
    <>
      <div id="prog" />
      <div className="demo">
        <span>Maquette fonctionnelle. Les contenus <span className="ph">&nbsp;hachurés&nbsp;</span> et le catalogue sont des exemples.</span>
        <div className="seg" role="group" aria-label="Choisir l'espace">
          <button aria-pressed={mode === 'site'} onClick={() => go('site')}>Site public</button>
          <button aria-pressed={mode === 'admin'} onClick={() => go('admin')}>Tableau de bord</button>
        </div>
      </div>
      {mode === 'site'
        ? <Site store={store} toast={toast} openProduct={openProduct} openQuote={() => setDrawer(true)} art={art} addToQuote={addToQuote} />
        : <Admin store={store} toast={toast} toSite={() => go('site')} setModal={setModal} />}
      {drawer && <div className="scrim" onClick={() => setDrawer(false)} />}
      <aside className={`drawer ${drawer ? 'open' : ''}`} aria-label="Demande de devis" aria-hidden={!drawer}>
        <div className="dh"><h3>Ma demande de devis</h3><button className="x" onClick={() => setDrawer(false)} aria-label="Fermer">×</button></div>
        {drawer && <QuoteBody db={db} setDb={setDb} basket={basket} setBasket={setBasket} />}
      </aside>
      {modal && <div className="modal" onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>{modal}</div>}
      {msg && <div id="toast" role="status">{msg}</div>}
    </>
  );
}

function QuoteBody({ db, setDb, basket, setBasket }) {
  const [f, setF] = useState({ soc: '', nom: '', tel: '', email: '', sect: '', msg: '' });
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(null);
  const lines = basket.map(([id, q]) => [db.products.find((p) => p.id === id), q]).filter(([p]) => p);
  const change = (i, d) => setBasket((b) => b.map((l, j) => (j === i ? [l[0], l[1] + d] : l)).filter((l) => l[1] > 0));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const miss = [['soc', 'la société'], ['nom', 'le nom'], ['tel', 'le téléphone']].filter(([k]) => !f[k].trim());
    if (miss.length) { setErr(`Merci d'indiquer ${miss.map((x) => x[1]).join(', ')}.`); return; }
    if (!lines.length && !f.msg.trim()) { setErr('Ajoutez au moins un produit ou décrivez votre besoin.'); return; }
    const id = `DV-${db.seq}`;
    // En production : envoyer la demande à votre API ou par e-mail (voir README).
    setDb((d) => ({ ...d, seq: d.seq + 1, quotes: [{ id, date: today(), soc: f.soc.trim(), nom: f.nom.trim(), tel: f.tel.trim(), email: f.email.trim(), sect: f.sect, msg: f.msg.trim(), lines: lines.map(([p, q]) => [p.id, q]), st: 'Nouvelle' }, ...d.quotes] }));
    setBasket([]); setSent(id);
  };
  if (sent) return <div className="db">
    <span className="pill p-ok" style={{ width: 'max-content' }}>Demande enregistrée</span>
    <h3>Merci, votre demande {sent} est enregistrée.</h3>
    <p className="note">Dans cette maquette, elle apparaît dans le tableau de bord, rubrique « Demandes de devis ». En ligne, ProtectAssur la recevra par e-mail et répondra sous <span className="ph">24 h ouvrées</span>.</p>
    <button className="btn b-ink" onClick={() => setSent(null)}>Nouvelle demande</button>
  </div>;
  return <div className="db">
    {lines.length ? lines.map(([p, q], i) => <div className="ln" key={p.id} style={{ '--c': GAMMES[p.g].c }}>
      <div className="th"><ProductPic p={p} /></div>
      <div><b style={{ fontSize: 15 }}>{p.name}</b><div className="note">{p.price ? `${nf(p.price)} FCFA HT l'unité` : 'Prix sur devis'}</div></div>
      <div className="qty"><button onClick={() => change(i, -1)} aria-label="Moins">−</button><span>{q}</span><button onClick={() => change(i, 1)} aria-label="Plus">+</button></div>
    </div>) : <div className="empty">Votre demande est vide. Ajoutez des produits depuis le catalogue ou un kit par secteur.</div>}
    <form className="fg" onSubmit={submit} noValidate>
      <div className="full"><label className="f" htmlFor="q-soc">Société</label><input id="q-soc" value={f.soc} onChange={set('soc')} placeholder="Ex. Société Minière du Nord" /></div>
      <div><label className="f" htmlFor="q-nom">Nom et fonction</label><input id="q-nom" value={f.nom} onChange={set('nom')} placeholder="Ex. K. Yao, responsable HSE" /></div>
      <div><label className="f" htmlFor="q-tel">Téléphone ou WhatsApp</label><input id="q-tel" type="tel" value={f.tel} onChange={set('tel')} placeholder="+225 07 00 00 00 00" /></div>
      <div><label className="f" htmlFor="q-mail">E-mail</label><input id="q-mail" type="email" value={f.email} onChange={set('email')} placeholder="hse@societe.ci" /></div>
      <div><label className="f" htmlFor="q-sect">Secteur d'activité</label><select id="q-sect" value={f.sect} onChange={set('sect')}><option value="">Choisir…</option>{SECTEURS.map((x) => <option key={x.n}>{x.n}</option>)}<option>Autre</option></select></div>
      <div className="full"><label className="f" htmlFor="q-msg">Précisions</label><textarea id="q-msg" value={f.msg} onChange={set('msg')} placeholder="Pointures et tailles, quantités, lieu de livraison, délai, produit introuvable dans le catalogue…" /></div>
      {err && <p className="err full">{err}</p>}
      <button className="btn b-red full" type="submit">Envoyer la demande</button>
    </form>
  </div>;
}
