# Site ProtectAssur (React + Vite)

Site vitrine de ProtectAssur avec catalogue, demande de devis et tableau de bord d'administration.
Réalisé par FADIGA ISSOUF.

## Ce que contient le projet

- **Site public** : accueil en mosaïque, gammes, catalogue filtrable, opérateur qui s'équipe au défilement, services, kits par secteur, contact.
- **Demande de devis** : le visiteur ajoute des produits ou un kit, remplit le formulaire, la demande arrive dans le tableau de bord.
- **Tableau de bord** (bouton « Tableau de bord » en haut, ou adresse `#tableau-de-bord`) : produits (ajout, modification, photo, publication, mise en vedette, suppression), demandes de devis avec statut, coordonnées du site.
- **Photos** : 16 photos Pexels libres de droits, listées dans `IMAGES-CREDITS.md`.

## Prérequis

Node.js 18 ou plus récent (https://nodejs.org).

## Commandes

```bash
npm install          # une seule fois
npm run dev          # site en local sur http://localhost:5173
npm run build        # compile dans dist/ (les photos sont déjà incluses)
npm run preview      # affiche la version compilée
```

Les 16 photos Pexels sont déjà incluses en WebP léger dans `public/images/` : aucune commande n'est nécessaire pour qu'elles s'affichent. Pour les remplacer par des versions JPG haute définition, lancer `npm run images:hd` (téléchargement depuis Pexels), puis supprimer les `.webp` correspondants. Pour changer une photo, déposer un fichier du même nom dans `public/images/`.

## Déploiement

Le dossier `dist/` est un site statique : il se dépose tel quel sur n'importe quel hébergement.

- **Netlify** : glisser-déposer le dossier `dist/` sur https://app.netlify.com/drop, ou relier le dépôt Git avec la commande `npm run build` et le dossier `dist`.
- **Vercel** : importer le dépôt, préréglage « Vite », dossier de sortie `dist`.
- **Hébergeur classique (cPanel, FTP)** : envoyer le contenu de `dist/` dans `public_html/` (ou un sous-dossier : les chemins sont relatifs).

## Avant la mise en ligne

1. **Contenus provisoires** : tout ce qui est hachuré en orange (classe `ph`) est à remplacer : logo, chiffres, coordonnées, mention RCCM, réseaux sociaux. Cherchez `className="ph"` dans `src/`.
2. **Catalogue** : les produits de `src/data.js` (`SEED`) sont des exemples. Remplacez-les, ou videz la liste et ajoutez les vrais produits depuis le tableau de bord.
3. **Bandeau « Maquette fonctionnelle »** : à retirer dans `src/App.jsx` (bloc `className="demo"`), et le lien « Tableau de bord » à réserver aux administrateurs (voir ci-dessous).

## Important : données et sécurité en production

Dans cette version, produits, demandes de devis et coordonnées sont enregistrés **dans le navigateur** (`localStorage`, fichier `src/store.js`). Cela suffit pour une démonstration, mais en ligne chaque visiteur verrait ses propres données et le tableau de bord serait ouvert à tous.

Pour la production, il faut :

- une **base de données et une API** (par exemple Supabase, Firebase, ou une petite API Node/PHP) : remplacer la lecture et l'écriture de `src/store.js` par des appels à l'API ;
- une **connexion administrateur** pour protéger le tableau de bord ;
- l'**envoi des demandes de devis par e-mail** (fonction `submit` de `QuoteBody` dans `src/App.jsx`) ;
- le **stockage des photos produits** sur l'hébergement ou un service d'images, au lieu de les garder en base64.

## Structure

```
src/
  main.jsx       point d'entrée
  App.jsx        bascule site / tableau de bord, fiche produit, demande de devis
  Site.jsx       site public et effets au défilement
  Admin.jsx      tableau de bord
  data.js        gammes, catalogue d'exemple, services, secteurs, illustrations
  photos.js      photos Pexels utilisées
  store.js       enregistrement des données (localStorage)
  ui.jsx         petits composants partagés
  styles.css     styles
scripts/fetch-images.mjs   téléchargement des photos
public/images/             photos incluses (WebP)
```

## Version 5 : articles et fiches techniques

- **Une page article par produit** (adresse `#produit/123`) : grande photo avec loupe, marquages décodés en clair (S3, HRO, SR, EN 388…), caractéristiques techniques, aperçu de la fiche, bouton **« Télécharger la fiche technique »** et produits de la même famille.
- **45 articles créés à partir de `public/fiche technique/`** : la photo de chaque article a été extraite de sa fiche (`public/produits/NN.webp`), l'aperçu de la première page est dans `public/produits/apercus/`. Les données sont dans `src/fiches.js` (modifiable à la main).
- **Tableau de bord** : dans la fiche d'un produit, « Joindre la fiche technique » (PDF, 25 Mo maximum) puis **« Capturer l'image »** : la page du PDF s'affiche, on trace un cadre autour du produit et il devient la photo de l'article. Cet outil charge pdf.js depuis internet (cdn.jsdelivr.net).
- **Accueil** : catégories phares, nouveautés qui défilent à l'horizontale, marques distribuées, guides « Conseils de nos experts », formulaire de devis avec secteur d'activité.
- Pour ajouter une fiche « en dur » : déposer le PDF dans `public/fiche technique/`, puis dans le tableau de bord indiquer son chemin (ex. `fiche technique/XENON.pdf`).
- En production, les PDF déposés depuis le tableau de bord (gardés dans le navigateur, IndexedDB) doivent être envoyés sur le serveur.

## Mise en ligne (version de lancement)

La version en ligne n'a **pas de tableau de bord** : le catalogue vient des fiches techniques (`src/fiches.js`) et les demandes de devis partent **par e-mail**.

1. Ouvrez `src/config.js` et renseignez les vraies coordonnées (téléphone, e-mail, adresse, horaires, numéro WhatsApp), l'adresse qui reçoit les devis (`quoteTo`), la raison sociale et les liens des réseaux sociaux.
2. Lancez `npm run build`, puis envoyez le contenu du dossier `dist/` chez l'hébergeur (Netlify, Vercel, OVH, o2switch… : un hébergement de fichiers statiques suffit).
3. **Activation des devis** : envoyez une première demande de devis depuis le site en ligne. FormSubmit envoie alors un e-mail d'activation à l'adresse `quoteTo` : cliquez sur le lien. Les demandes suivantes arrivent directement dans la boîte. Vous pouvez ensuite remplacer l'adresse par l'alias fourni par FormSubmit pour la masquer.
4. Si l'envoi automatique échoue, le visiteur peut renvoyer sa demande, déjà rédigée, par WhatsApp ou par e-mail.

Ajouter une fiche technique : déposez le PDF dans `public/fiche technique`, ajoutez l'article dans `src/fiches.js` (image dans `public/produits`), puis relancez `npm run build`.

Démo avec tableau de bord (données dans le navigateur, pour présentation uniquement) : `npm run dev:demo` ou `npm run build:demo`.
