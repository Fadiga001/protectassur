// Réglages du site en ligne. Modifiez ce fichier puis relancez `npm run build`.

// Tableau de bord : désactivé dans la version en ligne (les données n'y seraient enregistrées que dans le navigateur).
// Pour la démo avec tableau de bord : `npm run build:demo` (ou `npm run dev:demo`).
export const ADMIN = import.meta.env.VITE_ADMIN === '1';

export const CONFIG = {
  // Coordonnées officielles (fiche à en-tête ProtectAssur). Horaires et WhatsApp : à confirmer.
  // Coordonnées affichées sur le site (section Contact, pied de page, boutons WhatsApp)
  tel: '+225 07 59 34 89 93',
  mail: 'protectassur5@gmail.com',
  addr: 'Deux Plateaux les Vallons, Abidjan · 01 BP 5213 Abidjan 01', // mêmes locaux qu'ATS
  hours: 'Lundi au vendredi, 8 h à 18 h',
  wa: '2250759348993', // numéro WhatsApp : chiffres seulement, avec l'indicatif 225

  // Adresse qui reçoit les demandes de devis (service gratuit FormSubmit, sans compte).
  // La toute première demande déclenche un e-mail d'activation envoyé à cette adresse : cliquez sur le lien pour activer.
  // FormSubmit vous donne ensuite un alias (une suite de lettres) que vous pouvez mettre ici à la place de l'adresse, pour la masquer.
  quoteTo: 'protectassur5@gmail.com',

  // Mentions du pied de page
  legal: 'ProtectAssur',
  rc: 'CI-ABJ-03-2023-B13-07240', // N° RC (registre du commerce), d'après la fiche à en-tête
  // Réseaux sociaux : laissez vide ('') ceux que vous n'avez pas
  social: { Facebook: '', LinkedIn: '', TikTok: '', Instagram: '' },
};
