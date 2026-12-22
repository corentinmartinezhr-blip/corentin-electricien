// Couvertures des pages de ville : toujours une photo de Corentin (sa demande, 22/12/2026), trois en alternance.
// « alt » décrit la photo et dit où Corentin travaille : alt('à Sorgues'). Il ne dit jamais que la photo y a été prise.
export const photosCorentin = {
  velo: {
    dossier: '/photos',
    fichier: 'corentin-velo-electrique-rocher-des-doms-avignon',
    largeur: 1700,
    hauteur: 956,
    alt: (lieu: string) =>
      `Corentin, électricien ${lieu}, debout à côté de son vélo électrique chargé de sacoches, au rocher des Doms, au-dessus du Rhône`,
  },
  // Montage de deux vraies photos côte à côte, avec une séparation visible (demande de Corentin, 22/12/2026).
  // Accord de la cliente donné à Corentin pour la photo sur l'échelle. Ne jamais dire son nom ni son adresse.
  montage: {
    dossier: '/photos',
    fichier: 'corentin-electricien-velo-et-chantier',
    largeur: 1332,
    hauteur: 1000,
    alt: (lieu: string) =>
      `Corentin, électricien ${lieu}, en deux photos : il attache ses outils sur son vélo électrique le soir, puis il fixe une grille sur un mur, lampe frontale sur la tête`,
  },
  portrait: {
    dossier: '/portrait',
    fichier: 'corentin',
    uneTaille: true, // un seul fichier, déjà léger
    largeur: 1086,
    hauteur: 1448,
    alt: (lieu: string) => `Corentin, électricien ${lieu}, souriant, en sweat noir avec le logo Corentin Électricien`,
  },
};
