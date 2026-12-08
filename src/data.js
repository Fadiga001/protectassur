// Données du site. Le catalogue se modifie depuis le tableau de bord.
// Les articles issus des fiches techniques (public/fiche technique) sont dans fiches.js.
import { FICHE_PRODUCTS } from './fiches.js';

export const GAMMES = {
  epi: { n: 'Protection individuelle', c: '#0a5cb8', cls: 'c-blue', k: 'Obligation', photo: 'epi',
    list: ['Chaussures et bottes de sécurité', 'Gants : coupure, chaleur, soudure', 'Vêtements de travail et haute visibilité', 'Casques, lunettes, antibruit', 'Masques filtrants et ARI', 'Harnais et antichute'] },
  gaz: { n: 'Détection de gaz', c: '#c99a00', cls: 'c-ylw', k: 'Avertissement', photo: 'gaz',
    list: ['Détecteurs portables mono et multigaz', 'Détection fixe, capteurs, balises', "Stations de test et d'étalonnage", 'Tubes réactifs, pièces détachées', 'Éthylotests et alcootests', 'Maintenance et étalonnage'] },
  feu: { n: 'Incendie', c: '#d0241b', cls: 'c-red', k: 'Matériel incendie', photo: 'pompier',
    list: ['Extincteurs eau, poudre, CO2', 'RIA, poteaux et bouches', 'Lances, tuyaux, raccords', 'Détection adressable et conventionnelle', 'Sirènes et alarmes, dont ATEX', 'Équipements de pompier'] },
  sec: { n: 'Secours et environnement', c: '#0a8f4a', cls: 'c-grn', k: 'Condition de sécurité', photo: 'secours',
    list: ['Trousses et armoires de secours', 'Défibrillateurs', 'Douches et lave-œil', 'Kits absorbants', 'Bouées et gilets de sauvetage', 'Signalisation, balisage, consignation'] },
};

const s = 'fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  helmet: `<svg viewBox="0 0 64 64" ${s}><path d="M12 40a20 20 0 0 1 40 0"/><path d="M6 40h52v6H6zM32 20v20M24 22l2 18M40 22l-2 18"/></svg>`,
  glasses: `<svg viewBox="0 0 64 64" ${s}><path d="M6 26h52M9 26h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8zM35 26h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8zM29 30h6"/></svg>`,
  ear: `<svg viewBox="0 0 64 64" ${s}><path d="M14 36V28a18 18 0 0 1 36 0v8"/><rect x="8" y="32" width="12" height="20" rx="6"/><rect x="44" y="32" width="12" height="20" rx="6"/></svg>`,
  mask: `<svg viewBox="0 0 64 64" ${s}><path d="M14 26c8-7 28-7 36 0v8c0 12-9 18-18 18S14 46 14 34z"/><path d="M14 28 5 22M50 28l9-6"/><circle cx="32" cy="38" r="5"/></svg>`,
  vest: `<svg viewBox="0 0 64 64" ${s}><path d="M22 8 12 16v40h40V16L42 8l-5 12H27z"/><path d="M12 36h40M12 44h40M32 20v36"/></svg>`,
  glove: `<svg viewBox="0 0 64 64" ${s}><path d="M22 56V36l-7-9a3.5 3.5 0 0 1 5.5-4.4L24 27V12a3 3 0 0 1 6 0v14V9a3 3 0 0 1 6 0v17V11a3 3 0 0 1 6 0v16V16a3 3 0 0 1 6 0v22c0 10-6 18-16 18z"/></svg>`,
  boot: `<svg viewBox="0 0 64 64" ${s}><path d="M16 10h16v24l16 6a6 6 0 0 1 4 6v6H16zM16 52h36M16 22h16"/></svg>`,
  harness: `<svg viewBox="0 0 64 64" ${s}><path d="M22 6v52M42 6v52M22 22l20 12M42 22 22 34M22 48h20"/><circle cx="32" cy="12" r="5"/></svg>`,
  detector: `<svg viewBox="0 0 64 64" ${s}><rect x="18" y="6" width="28" height="52" rx="6"/><rect x="24" y="13" width="16" height="12" rx="2"/><path d="M26 36h.01M38 36h.01M24 46h16"/></svg>`,
  ext: `<svg viewBox="0 0 64 64" ${s}><path d="M24 22h16v32a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4zM28 14h8v8h-8zM36 16h10l6 8M24 34h16"/></svg>`,
  alarm: `<svg viewBox="0 0 64 64" ${s}><circle cx="32" cy="34" r="20"/><circle cx="32" cy="34" r="8"/><path d="M32 6v6M10 14l4 4M54 14l-4 4"/></svg>`,
  aid: `<svg viewBox="0 0 64 64" ${s}><rect x="8" y="18" width="48" height="36" rx="5"/><path d="M24 18v-6h16v6M32 28v16M24 36h16"/></svg>`,
  defib: `<svg viewBox="0 0 64 64" ${s}><path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z"/><path d="m34 22-6 12h8l-6 12"/></svg>`,
  eyewash: `<svg viewBox="0 0 64 64" ${s}><path d="M8 30c8-10 40-10 48 0-8 10-40 10-48 0z"/><circle cx="32" cy="30" r="6"/><path d="M20 48c0 4 3 6 3 6s3-2 3-6-3-6-3-6-3 2-3 6zM38 48c0 4 3 6 3 6s3-2 3-6-3-6-3-6-3 2-3 6z"/></svg>`,
  absorb: `<svg viewBox="0 0 64 64" ${s}><path d="M10 20h44l-5 34H15zM8 14h48v6H8z"/><path d="M32 28c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/></svg>`,
  sign: `<svg viewBox="0 0 64 64" ${s}><path d="M32 6 58 52H6z"/><path d="M32 22v14M32 44h.01"/></svg>`,
  scba: `<svg viewBox="0 0 64 64" ${s}><rect x="22" y="14" width="20" height="44" rx="10"/><path d="M28 14V8h8v6M36 10h10a6 6 0 0 1 6 6v10"/><circle cx="52" cy="30" r="4"/></svg>`,
  weld: `<svg viewBox="0 0 64 64" ${s}><path d="M12 22c0-10 9-16 20-16s20 6 20 16v22c0 8-9 14-20 14s-20-6-20-14z"/><rect x="20" y="24" width="24" height="10" rx="2"/></svg>`,
  ladder: `<svg viewBox="0 0 64 64" ${s}><path d="M18 58 26 6M46 58 38 6M24 18h16M22 30h20M20 42h24M12 22h12M40 22h12"/></svg>`,
  breath: `<svg viewBox="0 0 64 64" ${s}><rect x="20" y="20" width="24" height="38" rx="6"/><rect x="25" y="27" width="14" height="10" rx="2"/><path d="M32 20V8M28 8h8M28 46h8"/></svg>`,
  lock: `<svg viewBox="0 0 64 64" ${s}><rect x="14" y="28" width="36" height="28" rx="5"/><path d="M22 28V18a10 10 0 0 1 20 0v10M32 38v8"/></svg>`,
  buoy: `<svg viewBox="0 0 64 64" ${s}><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="11"/><path d="M15 15l9 9M49 15l-9 9M15 49l9-9M49 49l-9-9"/></svg>`,
  hose: `<svg viewBox="0 0 64 64" ${s}><circle cx="28" cy="34" r="20"/><circle cx="28" cy="34" r="7"/><path d="M48 34h10M54 28v12"/></svg>`,
};
export const ICON_NAMES = { helmet: 'Casque', glasses: 'Lunettes', ear: 'Antibruit', mask: 'Masque', vest: 'Gilet', glove: 'Gants', boot: 'Chaussures', harness: 'Harnais', detector: 'Détecteur', ext: 'Extincteur', alarm: 'Alarme', aid: 'Trousse', defib: 'Défibrillateur', eyewash: 'Lave-œil', absorb: 'Absorbant', sign: 'Panneau', scba: 'ARI', weld: 'Masque soudeur', ladder: 'Plateforme', breath: 'Éthylotest', lock: 'Consignation', buoy: 'Bouée', hose: 'RIA' };

export const SIGNS = {
  epi: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff"/><circle cx="50" cy="50" r="40" fill="#0a5cb8"/><path d="M26 58q0-28 24-28t24 28z" fill="#fff"/><rect x="20" y="57" width="60" height="8" rx="4" fill="#fff"/></svg>',
  gaz: '<svg viewBox="0 0 100 100"><path d="M50 6 96 88H4z" fill="#15171a"/><path d="M50 20 84 81H16z" fill="#ffd21f"/><rect x="46" y="38" width="8" height="26" rx="4" fill="#15171a"/><circle cx="50" cy="72" r="4.5" fill="#15171a"/></svg>',
  feu: '<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="8" fill="#fff"/><rect x="12" y="12" width="76" height="76" rx="5" fill="#d0241b"/><rect x="40" y="34" width="20" height="46" rx="6" fill="#fff"/><path d="M45 34v-8h10v8M55 27h14l4 6" stroke="#fff" stroke-width="4" fill="none"/></svg>',
  sec: '<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="8" fill="#fff"/><rect x="12" y="12" width="76" height="76" rx="5" fill="#0a8f4a"/><path d="M41 24h18v17h17v18H59v17H41V59H24V41h17z" fill="#fff"/></svg>',
};

const FAM = { helmet: 'tete', glasses: 'yeux', ear: 'auditif', mask: 'respi', scba: 'ari', weld: 'soudure', vest: 'vetements', glove: 'gants', boot: 'chaussures', harness: 'antichute', ladder: 'antichute', detector: 'detect', breath: 'alcool', ext: 'incendie', hose: 'incendie', alarm: 'detfeu', aid: 'secours', eyewash: 'secours', defib: 'defib', absorb: 'accessoires', lock: 'accessoires', buoy: 'accessoires', sign: 'signal' };
const P = (id, g, name, brand, norm, price, stock, icon, feat, desc, fam) => ({ id, g, fam: fam || FAM[icon] || 'secours', name, brand, norm, price, stock, icon, feat: !!feat, desc, pub: true, img: '', fiche: '' });
export const SEED = {
  products: [
    P(1, 'epi', 'Casque de chantier ventilé à crémaillère', 'ProLine', 'EN 397', 4500, 240, 'helmet', 0, 'Coque ABS ventilée, coiffe textile 6 points, serrage par crémaillère, fentes pour coquilles antibruit.'),
    P(2, 'epi', 'Lunettes de protection anti-buée', 'ProLine', 'EN 166', 2500, 530, 'glasses', 0, 'Oculaire polycarbonate anti-rayures et anti-buée, branches réglables.'),
    P(3, 'epi', 'Casque antibruit SNR 30 dB', 'SafeAir', 'EN 352-1', 9800, 18, 'ear', 0, 'Arceau réglable, coussinets mousse, pour ateliers bruyants.'),
    P(4, 'epi', 'Masques FFP2 à valve, boîte de 20', 'SafeAir', 'EN 149', 12000, 150, 'mask', 0, 'Coque préformée, valve expiratoire, pince-nez ajustable.'),
    P(5, 'epi', 'Gilet haute visibilité classe 2', 'ProLine', 'EN ISO 20471', 3000, 880, 'vest', 0, 'Bandes rétroréfléchissantes 5 cm, fermeture velcro, marquage logo possible.'),
    P(6, 'epi', 'Gants anti-coupure niveau C', 'GripTec', 'EN 388', 3200, 410, 'glove', 0, 'Fibre HPPE, enduction nitrile mousse, excellente dextérité.'),
    P(8, 'epi', 'Harnais antichute 2 points', 'HeightPro', 'EN 361', 45000, 41, 'harness', 0, 'Ancrages dorsal et sternal, boucles automatiques.'),
    P(9, 'gaz', 'Détecteur portable 4 gaz (O2, LIE, H2S, CO)', 'GasCheck', 'ATEX', 0, 14, 'detector', 0, 'Alarmes sonore, visuelle et vibrante, enregistrement des mesures, compatible station de test.'),
    P(10, 'gaz', 'Détecteur mono-gaz H2S', 'GasCheck', 'ATEX', 185000, 22, 'detector', 0, 'Format compact, autonomie 2 ans, test au gaz par bouton.'),
    P(11, 'gaz', "Station de test et d'étalonnage", 'GasCheck', '', 0, 3, 'detector', 0, 'Test au gaz et étalonnage automatiques, certificat imprimable par appareil.'),
    P(12, 'feu', 'Extincteur poudre ABC 6 kg', 'Ignis', 'EN 3-7', 35000, 58, 'ext', 0, 'Pression permanente, manomètre, support mural. Feux de classes A, B, C.'),
    P(13, 'feu', 'Extincteur CO2 5 kg', 'Ignis', 'EN 3-7', 62000, 30, 'ext', 0, 'Pour locaux électriques et informatiques. Ne laisse aucun résidu.'),
    P(14, 'feu', 'Détecteur de fumée autonome', 'Ignis', 'EN 14604', 8500, 200, 'alarm', 0, 'Pile lithium 10 ans, alarme 85 dB, bouton test.'),
    P(15, 'sec', 'Trousse de secours 20 personnes', 'MediKit', '', 28000, 60, 'aid', 0, 'Contenu adapté aux ateliers et chantiers, recharge disponible.'),
    P(16, 'sec', 'Défibrillateur automatisé externe', 'MediKit', '', 0, 5, 'defib', 0, 'Guidage vocal en français, électrodes adulte et enfant.'),
    P(17, 'sec', 'Lave-œil mural', 'AquaSafe', 'EN 15154', 46000, 12, 'eyewash', 0, 'Deux flacons de solution, support mural avec signalisation.'),
    P(18, 'sec', 'Kit absorbant hydrocarbures 50 L', 'AquaSafe', '', 39000, 25, 'absorb', 0, 'Boudins, feuilles et coussins absorbants dans un bac transportable.'),
    // Gamme complète (sur devis) : fiches à compléter depuis le tableau de bord
    P(19, 'epi', 'Lunettes-masque étanches anti-buée', 'Multimarques', 'EN 166', 0, 120, 'glasses', 0, 'Monture souple ventilée, oculaire polycarbonate, compatible avec le port de lunettes correctrices.'),
    P(20, 'epi', 'Visière de protection faciale relevable', 'Multimarques', 'EN 166', 0, 45, 'glasses', 0, 'Écran polycarbonate sur serre-tête réglable, contre les projections de particules et de liquides.'),
    P(21, 'epi', "Bouchons d'oreilles jetables, boîte de 200 paires", 'Multimarques', 'EN 352-2', 0, 60, 'ear', 0, 'Mousse polyuréthane à expansion lente, SNR 37 dB, conditionnés par paire.'),
    P(22, 'epi', 'Casquette anti-heurt', 'Multimarques', 'EN 812', 0, 90, 'helmet', 0, 'Coque intérieure ABS sous une casquette textile : pour les zones à risque de heurt, sans chute d’objets.'),
    P(23, 'epi', 'Demi-masque à cartouches A2P3', 'Multimarques', 'EN 140 EN 14387', 0, 35, 'mask', 0, 'Masque silicone, deux cartouches combinées gaz organiques et particules, harnais 4 points.'),
    P(24, 'epi', 'Appareil respiratoire isolant à circuit ouvert', 'Multimarques', 'EN 137', 0, 4, 'scba', 0, 'Dossard, détendeur, masque complet et bouteille d’air : pour les espaces confinés et atmosphères appauvries en oxygène.'),
    P(25, 'epi', "Bouteille d'air comprimé 6,8 L, 300 bar", 'Multimarques', '', 0, 10, 'scba', 0, 'Bouteille composite légère pour ARI, livrée remplie. Remplissage et suivi des épreuves assurés par nos techniciens.'),
    P(26, 'epi', 'Masque de soudeur à cristaux liquides', 'Multimarques', 'EN 175 EN 379', 0, 25, 'weld', 0, 'Filtre automatique teinte 9 à 13, réglage de sensibilité et de retard, alimentation solaire.'),
    P(27, 'epi', 'Tablier de soudeur en croûte de cuir', 'Multimarques', 'EN ISO 11611', 0, 40, 'weld', 0, 'Cuir épais résistant aux projections de métal en fusion, sangles réglables.'),
    P(28, 'epi', 'Combinaison de travail polycoton', 'Multimarques', '', 0, 300, 'vest', 0, 'Fermeture à glissière, poches multiples, coloris et marquage du logo de l’entreprise sur demande.'),
    P(29, 'epi', 'Ensemble de pluie haute visibilité', 'Multimarques', 'EN 343 EN ISO 20471', 0, 80, 'vest', 0, 'Veste et pantalon étanches à bandes rétroréfléchissantes, coutures soudées.'),
    P(30, 'epi', 'Tablier PVC étanche', 'Multimarques', '', 0, 150, 'vest', 0, 'Pour l’agro-industrie, le nettoyage et la manipulation de liquides.'),
    P(31, 'epi', 'Gants nitrile pour produits chimiques', 'Multimarques', 'EN ISO 374', 0, 400, 'glove', 0, 'Manchette longue, intérieur floqué, bonne tenue aux huiles, solvants et détergents.'),
    P(32, 'epi', 'Longe double avec absorbeur d’énergie', 'Multimarques', 'EN 355', 0, 30, 'harness', 0, 'Deux brins avec connecteurs à grande ouverture, pour progresser sans jamais être décroché.'),
    P(33, 'epi', 'Plateforme individuelle roulante', 'Multimarques', '', 0, 6, 'ladder', 0, 'Plateforme avec garde-corps et portillon, roues freinées : plus sûre qu’un escabeau.'),
    P(34, 'gaz', 'Détecteur fixe de gaz inflammables', 'Multimarques', 'ATEX', 0, 8, 'detector', 0, 'Transmetteur catalytique ou infrarouge 4-20 mA, pour salles techniques, stockages et zones de dépotage.'),
    P(35, 'gaz', 'Balise de détection multigaz transportable', 'Multimarques', 'ATEX', 0, 3, 'detector', 0, 'Surveillance de zone sur chantier ou lors d’arrêts techniques, alarme sonore et lumineuse puissante.'),
    P(36, 'gaz', 'Tubes réactifs colorimétriques', 'Multimarques', '', 0, 50, 'detector', 0, 'Mesure ponctuelle de plus de 300 substances avec une pompe manuelle, sans électronique.'),
    P(37, 'gaz', 'Éthylotest électronique professionnel', 'Multimarques', '', 0, 12, 'breath', 0, 'Mesure rapide de l’alcool dans l’air expiré, embouts hygiéniques, pour les contrôles en entreprise.'),
    P(38, 'gaz', 'Test salivaire de dépistage des drogues', 'Multimarques', '', 0, 100, 'breath', 0, 'Détection de plusieurs substances en quelques minutes, sans laboratoire.'),
    P(39, 'feu', "Robinet d'incendie armé DN 25", 'Multimarques', 'EN 671-1', 0, 10, 'hose', 0, 'Dévidoir pivotant, tuyau semi-rigide 30 m, robinet d’arrêt et lance 3 positions. Pose et contrôle annuel.'),
    P(40, 'feu', "Poteau d'incendie DN 100", 'Multimarques', '', 0, 4, 'hose', 0, 'Poteau incongelable avec prises normalisées, pour la défense extérieure contre l’incendie des sites.'),
    P(41, 'feu', "Lance d'incendie à débit réglable", 'Multimarques', '', 0, 15, 'hose', 0, 'Jet droit ou diffusé, débit réglable, raccord normalisé.'),
    P(42, 'feu', "Tenue d'intervention pour sapeur-pompier", 'Multimarques', 'EN 469', 0, 6, 'vest', 0, 'Veste et surpantalon multicouches, bandes rétroréfléchissantes, pour les équipes de seconde intervention.', 'incendie'),
    P(43, 'feu', 'Centrale de détection incendie adressable', 'Multimarques', 'EN 54', 0, 2, 'alarm', 0, 'Chaque détecteur est identifié : on sait exactement où l’alarme s’est déclenchée. Étude et mise en service par nos techniciens.'),
    P(44, 'feu', "Sirène d'alarme ATEX", 'Multimarques', 'ATEX', 0, 6, 'alarm', 0, 'Sirène et flash pour zones explosives : raffineries, stockages de carburant, industries chimiques.'),
    P(45, 'feu', 'Déclencheur manuel d’alarme', 'Multimarques', 'EN 54', 0, 40, 'alarm', 0, 'Boîtier rouge à membrane réarmable, pour déclencher l’évacuation.'),
    P(46, 'sec', 'Douche de sécurité combinée avec lave-œil', 'Multimarques', 'EN 15154', 0, 3, 'eyewash', 0, 'Pour les laboratoires et zones de manipulation de produits chimiques, commande à tirette et à palette.'),
    P(47, 'sec', 'Armoire à pharmacie murale', 'Multimarques', '', 0, 20, 'aid', 0, 'Armoire métallique fermant à clé, contenu de premiers secours adapté à l’effectif.'),
    P(48, 'sec', 'Armoire murale pour défibrillateur', 'Multimarques', '', 0, 6, 'defib', 0, 'Alarme à l’ouverture, signalisation, pour l’intérieur ou l’extérieur.'),
    P(49, 'sec', 'Kit de consignation : cadenas et étiquettes', 'Multimarques', '', 0, 25, 'lock', 0, 'Cadenas à clé unique, moraillons et étiquettes « Ne pas manœuvrer » pour sécuriser les interventions.'),
    P(50, 'sec', 'Bouée couronne avec ligne de sauvetage', 'Multimarques', '', 0, 15, 'buoy', 0, 'Pour les quais, bassins et sites portuaires, avec support mural.'),
    P(51, 'sec', 'Gilet de sauvetage 150 N', 'Multimarques', 'EN ISO 12402-3', 0, 40, 'buoy', 0, 'Gonflage automatique ou manuel, pour le travail au bord de l’eau et en mer.'),
    P(52, 'sec', 'Panneaux de signalisation de sécurité', 'Multimarques', 'ISO 7010', 0, 500, 'sign', 0, 'Obligation, danger, interdiction, évacuation, incendie : en PVC ou photoluminescent.'),
    P(53, 'sec', 'Cônes et chaîne de balisage', 'Multimarques', '', 0, 200, 'sign', 0, 'Cônes rouge et blanc et chaîne plastique pour délimiter les zones de travaux.'),
  ].concat(FICHE_PRODUCTS),
  quotes: [
    { id: 'DV-1002', date: '2026-12-05', soc: 'BTP Lagune (exemple)', nom: 'S. Kacou, conducteur de travaux', tel: '+225 07 00 00 00 01', email: '', msg: 'Livraison sur le chantier du Plateau.', lines: [[1, 40], [5, 40], [123, 40]], st: 'En cours' },
    { id: 'DV-1001', date: '2026-12-02', soc: 'Minerais du Sud (exemple)', nom: 'I. Coulibaly, responsable HSE', tel: '+225 07 00 00 00 02', email: '', msg: 'Étalonnage de 12 détecteurs en plus.', lines: [[9, 6], [4, 30]], st: 'Envoyé' },
  ],
  settings: { tel: '+225 07 00 00 00 00', mail: 'contact@protectassur.ci', addr: 'Zone industrielle, Abidjan', hours: 'Lundi au vendredi, 8 h à 18 h', wa: '2250700000000' },
  avis: [],
  seq: 1003,
};

export const SERVICES = [
  ['detector', 'Maintenance et étalonnage des détecteurs de gaz', 'Test au gaz étalon, réglage, remplacement des capteurs sur appareils Honeywell, Dräger et MSA. Certificat remis pour chaque détecteur.', 'Souvent tous les 6 mois'],
  ['mask', 'Remplissage des bouteilles ARI / SCBA', "Recharge en air respirable des bouteilles d'appareils respiratoires isolants, contrôle visuel et suivi des épreuves.", 'Avant usage et périodique'],
  ['ext', "Vérification et recharge d'extincteurs", 'Contrôle, pesée, recharge, étiquette de vérification et registre de sécurité à jour.', 'Une fois par an'],
  ['alarm', 'Installation de détection incendie', 'Systèmes conventionnels et adressables : étude, pose, mise en service et maintenance.', 'Maintenance planifiée'],
  ['aid', 'Formation des équipes', 'Port des EPI, manipulation des extincteurs, travail en hauteur, utilisation des détecteurs de gaz.', 'Sur site, attestation remise'],
  ['sign', 'Audit sécurité et dotation EPI', "Inventaire des risques poste par poste et plan d'équipement chiffré, avec les fiches techniques de chaque article.", 'Rapport sous une semaine'],
];

export const SECTEURS = [
  { n: 'BTP', photo: 'btp', d: 'Casques, gilets, chaussures S3, harnais.', kit: [[1, 10], [5, 10], [123, 10], [116, 2]] },
  { n: 'Pétrole et gaz', photo: 'petrole', d: 'Détection 4 gaz, combinaison antistatique, chaussures HRO.', kit: [[9, 2], [1, 10], [143, 10], [145, 10]] },
  { n: 'Mines et carrières', photo: 'equipe', d: 'Masques FFP, antibruit, détection, gants.', kit: [[4, 5], [3, 10], [9, 2], [6, 10]] },
  { n: 'Industrie', photo: 'industrie', d: 'Lunettes, gants soudeur, antibruit, extincteurs.', kit: [[2, 20], [144, 10], [3, 10], [12, 4]] },
  { n: 'Santé', photo: 'sante', d: 'Masques, défibrillateur, lave-œil, trousse.', kit: [[4, 10], [16, 1], [17, 1], [15, 2]] },
  { n: 'Port et logistique', photo: 'port', d: 'Gilets, chaussures, gants, casques.', kit: [[5, 20], [102, 20], [114, 20], [1, 20]] },
  { n: 'Agro-industrie', photo: 'gants', d: 'Masques, gants, lave-œil, absorbants.', kit: [[4, 5], [6, 15], [17, 1], [18, 1]] },
  { n: 'Énergie et télécoms', photo: 'energie', d: 'Harnais, casques, lunettes, extincteurs CO2.', kit: [[8, 4], [1, 10], [2, 10], [13, 2]] },
];

export const STEPS = [
  ['Tête', 'Casque de chantier', "Contre les chutes d'objets et les chocs. Jugulaire pour le travail en hauteur, version isolante sur les sites électriques.", 'EN 397 · EN 50365'],
  ['Yeux', 'Lunettes ou visière', 'Projections, poussières, produits chimiques. Verres anti-buée adaptés à la chaleur et à l\'humidité.', 'EN 166'],
  ['Oreilles', 'Protection auditive', 'Casque antibruit ou bouchons, choisis selon le niveau sonore mesuré sur le poste.', 'EN 352'],
  ['Respiration', 'Masque filtrant', "FFP2 ou FFP3 contre les poussières ; cartouches ou ARI dès qu'il y a des gaz ou un manque d'oxygène.", 'EN 149 · EN 14387 · EN 137'],
  ['Corps', 'Gilet haute visibilité', 'Pour être vu des engins, de jour comme de nuit, grâce aux bandes rétroréfléchissantes.', 'EN ISO 20471'],
  ['Mains', 'Gants adaptés au risque', 'Coupure, chaleur, chimie ou électricité : le bon gant dépend de la tâche.', 'EN 388 · EN ISO 374 · EN 407'],
  ['Atmosphère', 'Détecteur de gaz portable', "Mesure en continu l'oxygène, les gaz inflammables, le H2S et le CO. Testé avant chaque prise de poste.", 'ATEX · test au gaz quotidien'],
  ['Pieds', 'Chaussures de sécurité S3', "Coque, semelle anti-perforation, résistance à l'eau. Antistatiques sur les sites pétroliers.", 'EN ISO 20345'],
];

const SK = '#7b4a2c';
export const MAN_BASE = `<ellipse cx="100" cy="392" rx="64" ry="7" fill="#000" opacity=".18"/><rect x="72" y="218" width="26" height="152" rx="9" fill="#2d3a4c"/><rect x="102" y="218" width="26" height="152" rx="9" fill="#26323f"/><path d="M62 118Q100 104 138 118L134 234Q100 242 66 234Z" fill="#2d3a4c"/><path d="M100 110 138 118 134 234Q117 239 100 240Z" fill="#26323f"/><rect x="40" y="120" width="22" height="110" rx="11" fill="#2d3a4c"/><rect x="138" y="120" width="22" height="110" rx="11" fill="#26323f"/><circle cx="51" cy="236" r="10" fill="${SK}"/><circle cx="149" cy="236" r="10" fill="${SK}"/><rect x="68" y="364" width="32" height="16" rx="6" fill="#222"/><rect x="100" y="364" width="32" height="16" rx="6" fill="#222"/><rect x="91" y="94" width="18" height="20" rx="4" fill="${SK}"/><ellipse cx="100" cy="72" rx="22" ry="26" fill="${SK}"/><circle cx="92" cy="71" r="2.2" fill="#1a1a1a"/><circle cx="108" cy="71" r="2.2" fill="#1a1a1a"/><path d="M93 86q7 5 14 0" stroke="#3a1f10" stroke-width="2" fill="none" stroke-linecap="round"/>`;
// [indice de l'étape qui fait apparaître la couche, dessin] dans l'ordre d'empilement
export const MAN_LAYERS = [
  [7, '<rect x="66" y="350" width="34" height="30" rx="8" fill="#1b1b1b"/><rect x="100" y="350" width="34" height="30" rx="8" fill="#111"/><rect x="64" y="372" width="38" height="9" rx="4" fill="#ffd21f"/><rect x="98" y="372" width="38" height="9" rx="4" fill="#e6b800"/>'],
  [4, '<path d="M64 122Q80 114 90 116L100 152 110 116Q120 114 136 122L132 232H68Z" fill="#dcf01e"/><path d="M100 152 110 116Q120 114 136 122L132 232H100Z" fill="#c4d80f"/><rect x="67" y="178" width="66" height="9" fill="#d5dade"/><rect x="67" y="202" width="66" height="9" fill="#d5dade"/><rect x="75" y="118" width="8" height="60" fill="#d5dade"/><rect x="117" y="118" width="8" height="60" fill="#c3c9ce"/>'],
  [5, '<rect x="39" y="222" width="24" height="28" rx="9" fill="#f0c419"/><rect x="137" y="222" width="24" height="28" rx="9" fill="#d6ab0b"/><rect x="39" y="222" width="24" height="7" rx="3" fill="#15171a"/><rect x="137" y="222" width="24" height="7" rx="3" fill="#15171a"/>'],
  [6, '<rect x="114" y="138" width="18" height="27" rx="4" fill="#15171a"/><rect x="117" y="142" width="12" height="8" rx="1" fill="#7cff9a"/><rect x="114" y="158" width="18" height="7" rx="2" fill="#ffd21f"/>'],
  [3, '<path d="M85 82Q100 75 115 82Q117 97 100 104Q83 97 85 82Z" fill="#f4f4f4"/><path d="M100 77Q108 78 115 82Q117 97 100 104Z" fill="#dcdcdc"/><circle cx="100" cy="92" r="4.5" fill="#ff7a00"/>'],
  [2, '<rect x="69" y="60" width="11" height="25" rx="5" fill="#d0241b"/><rect x="120" y="60" width="11" height="25" rx="5" fill="#a5170f"/>'],
  [1, '<rect x="80" y="64" width="40" height="13" rx="6" fill="#9fd3ff" opacity=".8" stroke="#1d2b3a" stroke-width="1.6"/>'],
  [0, '<path d="M74 63Q74 33 100 33Q126 33 126 63Z" fill="#ffd21f"/><path d="M100 33Q126 33 126 63H100Z" fill="#e8bb00"/><rect x="66" y="59" width="68" height="8" rx="4" fill="#e0a800"/>'],
];

export const QUOTE_STATUS = ['Nouvelle', 'En cours', 'Envoyé', 'Gagné', 'Perdu'];
export const QUOTE_CLS = { Nouvelle: 'p-warn', 'En cours': 'p-info', Envoyé: 'p-info', Gagné: 'p-ok', Perdu: 'p-bad' };
