// Photos libres de droits Pexels (https://www.pexels.com/fr-fr/license/).
// Pour changer une photo : remplacez l'id par celui d'une autre page Pexels, puis relancez `npm run images`.
export const PHOTOS = {
  hero:        { id: 9162010,  page: 'personne-individu-travailleur-gants-9162010', alt: 'Ouvrier en casque et gilet de sécurité sur un chantier de barrage en Guinée' },
  epi:         { id: 19982408, page: 'homme-travailler-debout-sourire-19982408', alt: 'Ouvrier souriant portant un casque sur un chantier en Ouganda' },
  btp:         { id: 38188337, page: 'des-ouvriers-du-batiment-effectuent-des-travaux-de-terrassement-a-kampala-38188337', alt: 'Ouvriers du bâtiment sur un chantier de terrassement à Kampala' },
  hauteur:     { id: 38706737, page: 'des-ouvriers-du-batiment-heureux-sur-des-echafaudages-a-abuja-38706737', alt: 'Deux ouvriers équipés sur un échafaudage à Abuja' },
  industrie:   { id: 29988954, page: 'travailleur-industrie-en-equipement-de-securite-dans-une-usine-29988954', alt: 'Travailleur en équipement de sécurité dans une usine' },
  soudure:     { id: 30056225, page: 'soudeur-qualifie-travaillant-dans-un-atelier-industriel-30056225', alt: 'Soudeur en équipement de protection dans un atelier' },
  petrole:     { id: 15893881, page: 'nuages-industrie-tour-crepuscule-15893881', alt: 'Tours de raffinerie au crépuscule' },
  gaz:         { id: 17109813, page: 'homme-travailler-mur-debout-17109813', alt: 'Technicien en combinaison et masque à gaz près de tuyauteries industrielles' },
  pompier:     { id: 5965211,  page: 'porter-securite-surete-uniforme-5965211', alt: 'Pompier en uniforme tenant un extincteur' },
  extincteurs: { id: 13756513, page: 'extincteur-tir-vertical-13756513', alt: 'Extincteurs alignés dans un couloir industriel' },
  secours:     { id: 5673523,  page: 'urgence-medicament-traitement-equipement-5673523', alt: 'Trousse de premiers secours complète' },
  gants:       { id: 11427400, page: 'main-protection-gants-de-securite-fermer-11427400', alt: 'Mains portant des gants de sécurité' },
  port:        { id: 7024831,  page: 'docker-dans-le-port-7024831', alt: 'Docker en équipement de sécurité près d\'un cargo' },
  equipe:      { id: 5298215,  page: 'gens-personnes-individus-construction-5298215', alt: 'Équipe de travailleurs en équipement de sécurité en Afrique du Sud' },
  sante:       { id: 6627797,  page: 'medicament-gants-hygienique-sterile-6627797', alt: 'Soignant enfilant des gants stériles' },
  energie:     { id: 6222952,  page: 'noir-et-blanc-ciel-gens-personnes-6222952', alt: 'Deux techniciens harnachés sur une tour de télécommunication' },
};
export const remoteUrl = (id, w = 1280) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
