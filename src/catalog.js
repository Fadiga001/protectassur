// Familles de produits, marques, guides et décodeur des marquages normatifs.

// Familles (sous-catégories) : chaque produit a une gamme (g) et une famille (fam)
export const FAMILLES = {
  chaussures: { n: 'Chaussures de sécurité', g: 'epi', icon: 'boot', d: 'Basses, montantes, bottes et sandales : de S1PS à S7S, pour chantiers, ateliers, entrepôts et sites pétroliers.' },
  vetements: { n: 'Vêtements de travail', g: 'epi', icon: 'vest', d: 'Combinaisons, blouses, pantalons, haute visibilité, pluie, froid, tabliers PVC, tenues ignifugées.' },
  gants: { n: 'Gants de protection', g: 'epi', icon: 'glove', d: 'Manutention, anti-coupure, anti-chaleur, chimique, hydrocarbures, électricien.' },
  tete: { n: 'Protection de la tête', g: 'epi', icon: 'helmet', d: 'Casques de chantier, casques électricien, casquettes anti-heurt, jugulaires.' },
  yeux: { n: 'Protection des yeux et du visage', g: 'epi', icon: 'glasses', d: 'Lunettes, lunettes-masques, surlunettes et visières.' },
  auditif: { n: 'Protection auditive', g: 'epi', icon: 'ear', d: 'Casques antibruit, bouchons jetables et réutilisables, arceaux.' },
  respi: { n: 'Protection respiratoire', g: 'epi', icon: 'mask', d: 'Masques FFP1 à FFP3, demi-masques et masques complets à cartouches.' },
  ari: { n: 'ARI / SCBA', g: 'epi', icon: 'scba', d: 'Appareils respiratoires isolants, bouteilles d’air, remplissage et contrôle.' },
  soudure: { n: 'Soudure', g: 'epi', icon: 'weld', d: 'Masques de soudeur, cagoules, tabliers, manchettes et guêtres en cuir.' },
  antichute: { n: 'Antichute et travail en hauteur', g: 'epi', icon: 'harness', d: 'Harnais, longes, absorbeurs, lignes de vie, ancrages et plateformes individuelles.' },
  detect: { n: 'Détecteurs de gaz', g: 'gaz', icon: 'detector', d: 'Mono-gaz, multigaz, détection fixe, balises, capteurs, tubes réactifs, stations de test.' },
  alcool: { n: 'Éthylotests et dépistage', g: 'gaz', icon: 'breath', d: 'Éthylotests électroniques, embouts, tests salivaires de dépistage des drogues.' },
  incendie: { n: 'Lutte contre l’incendie', g: 'feu', icon: 'ext', d: 'Extincteurs, RIA, poteaux et bouches, lances, tuyaux, raccords, équipement pompier.' },
  detfeu: { n: 'Détection et alarme incendie', g: 'feu', icon: 'alarm', d: 'Centrales adressables et conventionnelles, détecteurs, déclencheurs, sirènes ATEX.' },
  secours: { n: 'Premiers secours', g: 'sec', icon: 'aid', d: 'Trousses, armoires à pharmacie, douches de sécurité et lave-œil.' },
  defib: { n: 'Défibrillateurs', g: 'sec', icon: 'defib', d: 'Défibrillateurs automatisés externes, armoires murales, électrodes.' },
  accessoires: { n: 'Environnement et consignation', g: 'sec', icon: 'absorb', d: 'Kits absorbants, cadenas de consignation, bouées et gilets de sauvetage.' },
  signal: { n: 'Signalisation et balisage', g: 'sec', icon: 'sign', d: 'Panneaux ISO 7010, cônes, chaînes, rubans et barrières de balisage.' },
};

// Marques distribuées (d'après les fiches techniques fournies)
export const BRANDS = ['Honeywell', 'MTS', 'Puma Safety', 'Albatros', 'Bata Industrials', 'Bisley', 'Portwest', 'Sacobel', 'ATG', 'Kratos Safety', 'Auboueix', 'Footguard', 'Bacou-Dalloz', 'Dräger', 'MSA', 'Coverguard', 'Safety Jogger', 'Kask', 'Red Wing', 'POK', 'Mobiak', 'Bayard'];

// Marquages des chaussures (EN ISO 20345:2022, et anciens codes 2011), gants, vêtements, casques
const C = {
  SB: 'Exigences de base : embout de protection résistant à un choc de 200 joules.',
  S1: 'SB + arrière fermé, antistatique, absorption d’énergie au talon.',
  S1P: 'S1 + semelle anti-perforation à insert métallique.',
  S1PS: 'S1 + semelle anti-perforation non métallique (essai pointe 3 mm).',
  S1PL: 'S1 + semelle anti-perforation non métallique (essai pointe 4,5 mm).',
  S2: 'S1 + résistance à la pénétration et à l’absorption d’eau de la tige.',
  S3: 'S2 + semelle anti-perforation et semelle à crampons : le standard des chantiers.',
  S3S: 'S3 avec insert anti-perforation non métallique PS (pointe 3 mm), plus léger et souple.',
  S3L: 'S3 avec insert anti-perforation non métallique PL (pointe 4,5 mm).',
  S7: 'S3 + chaussure entièrement étanche (WR).',
  S7S: 'S7 avec insert anti-perforation non métallique PS : étanche, crantée, anti-perforation.',
  S7L: 'S7 avec insert anti-perforation non métallique PL.',
  P: 'Résistance à la perforation, insert métallique.',
  PS: 'Résistance à la perforation, insert non métallique (pointe 3 mm).',
  PL: 'Résistance à la perforation, insert non métallique (pointe 4,5 mm).',
  HRO: 'Semelle résistante à la chaleur de contact (300 °C pendant 1 minute).',
  HI: 'Isolation de la semelle contre la chaleur.',
  CI: 'Isolation de la semelle contre le froid.',
  SR: 'Résistance au glissement sur sol céramique recouvert de glycérine (norme 2022).',
  SRC: 'Résistance au glissement sur céramique et sur acier (ancienne norme 2011).',
  SRA: 'Résistance au glissement sur céramique (ancienne norme 2011).',
  FO: 'Semelle résistante aux hydrocarbures.',
  LG: 'Adhérence sur barreaux d’échelle (ladder grip).',
  AN: 'Protection des malléoles.',
  M: 'Protection du métatarse.',
  SC: 'Embout recouvert, résistant à l’abrasion (scuff cap).',
  CR: 'Tige résistante à la coupure.',
  WR: 'Chaussure étanche.',
  WRU: 'Tige résistante à l’eau (ancien code).',
  E: 'Absorption d’énergie au talon.',
  A: 'Chaussure antistatique.',
  ESD: 'Dissipe l’électricité statique (EN 61340) : industrie électronique.',
  C: 'Chaussure conductrice.',
  'EN 388': 'Gants : risques mécaniques (abrasion, coupure, déchirure, perforation).',
  'EN 407': 'Gants : risques thermiques (chaleur et feu).',
  'EN 12477': 'Gants pour soudeurs.',
  'EN ISO 21420': 'Gants : exigences générales (confort, innocuité, tailles).',
  'EN 420': 'Gants : exigences générales (ancienne norme).',
  'EN ISO 374': 'Gants : produits chimiques et micro-organismes.',
  'EN 397': 'Casque de protection pour l’industrie.',
  'EN 166': 'Protection individuelle de l’œil.',
  'EN 361': 'Harnais d’antichute.',
  'EN 358': 'Maintien au travail et retenue.',
  'EN ISO 20471': 'Vêtement haute visibilité.',
  'EN ISO 11612': 'Vêtement de protection contre la chaleur et la flamme.',
  'EN ISO 11611': 'Vêtement de protection pour le soudage.',
  'EN 1149-5': 'Vêtement antistatique.',
  'IEC 61482': 'Protection contre les effets thermiques d’un arc électrique.',
  'EN ISO 20345': 'Chaussures de sécurité à embout 200 joules.',
  'EN 812': 'Casquette anti-heurt : chocs légers, pas de chute d’objets.',
  'EN 352': 'Protection auditive (casques et bouchons).',
  'EN 149': 'Demi-masque filtrant contre les particules (FFP1, FFP2, FFP3).',
  'EN 14387': 'Filtres et cartouches contre les gaz et vapeurs.',
  'EN 137': 'Appareil respiratoire isolant autonome à air comprimé.',
  'EN 175': 'Équipement de protection des yeux et du visage pour le soudage.',
  'EN 379': 'Filtre de soudage à teinte variable (cristaux liquides).',
  'EN 343': 'Vêtement de protection contre la pluie.',
  'EN 355': 'Absorbeur d’énergie pour longe antichute.',
  'EN 469': 'Tenue de protection pour sapeurs-pompiers.',
  'EN 671-1': 'Robinet d’incendie armé à tuyau semi-rigide.',
  'EN 3-7': 'Extincteur portatif : performances et essais.',
  'EN 54': 'Systèmes de détection et d’alarme incendie.',
  'EN 15154': 'Douches de sécurité et lave-œil.',
  'EN ISO 12402-3': 'Gilet de sauvetage 150 N.',
  'ISO 7010': 'Pictogrammes normalisés de sécurité.',
};
export function decode(norm = '') {
  const s = ` ${String(norm).toUpperCase().replace(/[,;/·]/g, ' ')} `;
  const out = [];
  Object.keys(C).filter((k) => k.includes(' ')).forEach((k) => { if (s.includes(` ${k}`)) out.push([k, C[k]]); });
  s.trim().split(/\s+/).forEach((t) => { if (C[t] && !t.startsWith('EN') && !out.some(([k]) => k === t)) out.push([t, C[t]]); });
  return out;
}

// Guides et conseils (rubrique « Conseils »)
export const GUIDES = [
  { id: 'marquage', tag: 'Chaussures', t: 'Lire le marquage d’une chaussure de sécurité en 2 minutes', d: 'S3, S3S, S7S, HRO, SR, FO… ce que chaque code garantit vraiment, et lequel choisir pour votre poste.',
    body: [
      'Toutes les chaussures de sécurité vendues en Côte d’Ivoire par ProtectAssur répondent à la norme EN ISO 20345 : leur embout résiste à un choc de 200 joules. Le reste du marquage dit ce que la chaussure ajoute.',
      'S1 et S1PS conviennent aux sols secs et propres : entrepôts, logistique, industrie légère. Le « PS » signale une semelle anti-perforation non métallique, plus légère et plus souple qu’un insert acier.',
      'S3 et S3S sont le choix par défaut des chantiers : tige qui résiste à l’eau, semelle crantée et anti-perforation. S7S ajoute l’étanchéité complète, utile pendant la saison des pluies et sur les sites humides.',
      'Les codes complémentaires affinent le choix : HRO pour les sols chauds (soudure, enrobés, fonderie), FO pour les hydrocarbures, CI et HI pour l’isolation, LG pour les échelles, ESD pour l’électronique.',
      'Sur chaque fiche produit du site, un décodeur traduit automatiquement le marquage. Et la fiche technique du fabricant reste téléchargeable pour vos dossiers HSE.',
    ] },
  { id: 'gants', tag: 'Gants', t: 'Un gant pour chaque risque : le bon choix en trois questions', d: 'Coupure, chaleur, huile ou précision : comprendre les pictogrammes EN 388 et EN 407 avant de commander.',
    body: [
      'Première question : quel est le risque principal ? Les risques mécaniques relèvent de l’EN 388, la chaleur et la flamme de l’EN 407, les produits chimiques de l’EN ISO 374.',
      'Deuxième question : quelle dextérité ? Un gant fin tricoté avec enduction micro-mousse garde la sensibilité du bout des doigts pour l’assemblage ; un gant en croûte de cuir doublé protège le soudeur mais limite les gestes fins.',
      'Troisième question : le milieu est-il sec, humide ou gras ? L’enduction nitrile tient sur les pièces huilées, là où un gant enduit polyuréthane glisse.',
      'Sous le pictogramme EN 388, quatre chiffres et une lettre notent dans l’ordre l’abrasion, la coupure, la déchirure, la perforation, puis la coupure au test TDM (de A à F). Plus la note est haute, meilleure est la protection.',
    ] },
  { id: 'etalonnage', tag: 'Détection gaz', t: 'Pourquoi un détecteur de gaz doit être testé et étalonné', d: 'Un capteur dérive avec le temps. Test au gaz, étalonnage, certificat : le rythme à respecter.',
    body: [
      'Un détecteur de gaz qui ne sonne pas est plus dangereux que l’absence de détecteur : l’opérateur se croit protégé. Or les capteurs vieillissent, s’encrassent et perdent en sensibilité.',
      'Le test au gaz (bump test) se fait idéalement avant chaque prise de poste : on expose l’appareil à un gaz connu et on vérifie que les alarmes se déclenchent.',
      'L’étalonnage, plus complet, réajuste la mesure. Les fabricants le recommandent en général tous les 6 mois, ou après un choc, une saturation ou un changement de capteur.',
      'ProtectAssur assure la maintenance et l’étalonnage des détecteurs Honeywell, Dräger et MSA, avec un certificat remis pour chaque appareil.',
    ] },
];
