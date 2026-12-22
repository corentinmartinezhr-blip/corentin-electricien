// Photos du chantier « remplacement d'un tableau électrique » (WebP 1920 px + version 960 px, retouchées : balance des blancs, recadrage).
// Clé = nom court de la photo. Dimensions réelles : évitent les sauts de mise en page.
export const dossierTableau = '/realisations/remplacement-tableau-electrique';

export const photosTableau = {
  "01-avant-ancien-coffret": {
    "fichier": "tableau-electrique-01-avant-ancien-coffret",
    "largeur": 1146,
    "hauteur": 1920,
    "alt": "Avant : l'ancien petit coffret électrique de l'étage"
  },
  "02-avant-ouvert-cablage": {
    "fichier": "tableau-electrique-02-avant-ouvert-cablage",
    "largeur": 1440,
    "hauteur": 1920,
    "alt": "Avant : le tableau ouvert, fils en désordre"
  },
  "03-apres-ferme-deux-vues": {
    "fichier": "tableau-electrique-03-apres-ferme-deux-vues",
    "largeur": 1536,
    "hauteur": 1024,
    "alt": "Après : le nouveau tableau électrique fermé, vu de côté et de face"
  },
  "04-apres-ouvert-cables-ranges": {
    "fichier": "tableau-electrique-04-apres-ouvert-cables-ranges",
    "largeur": 968,
    "hauteur": 1533,
    "alt": "Après : le tableau ouvert, câbles rangés, une rangée de disjoncteurs pour la cuisine et une pour le reste de l'étage"
  }
} as const;

/** La photo 04 en couverture (carte et haut de page) : ce texte dit aussi le métier et la ville. */
export const altCouvertureTableau =
  'Tableau électrique remplacé à Villeneuve-lès-Avignon, ouvert : deux rangées de disjoncteurs et des câbles bien rangés';
