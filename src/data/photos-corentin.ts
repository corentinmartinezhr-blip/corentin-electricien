// Couvertures des pages de ville : toujours une photo de Corentin (sa demande, 22/12/2026), trois en alternance.
// Les photos de chantier vont plus bas dans la page.
// Elles ne disent jamais que la photo est prise dans la ville de la page.
export const photosCorentin = {
  velo: {
    dossier: '/photos',
    fichier: 'corentin-velo-electrique-rocher-des-doms-avignon',
    largeur: 1700,
    hauteur: 956,
    alt: 'Corentin, électricien, debout à côté de son vélo électrique chargé de sacoches, au-dessus du Rhône',
  },
  // Montage de deux vraies photos côte à côte, avec une séparation visible (demande de Corentin, 22/12/2026).
  // Accord de la cliente donné à Corentin pour la photo sur l'échelle. Ne jamais dire son nom ni son adresse.
  montage: {
    dossier: '/photos',
    fichier: 'corentin-electricien-velo-et-chantier',
    largeur: 1332,
    hauteur: 1000,
    alt: 'Deux photos de Corentin : il attache ses outils sur son vélo électrique le soir, et il pose une grille en haut d\'une échelle',
  },
  portrait: {
    dossier: '/portrait',
    fichier: 'corentin',
    uneTaille: true, // un seul fichier, déjà léger
    largeur: 1086,
    hauteur: 1448,
    alt: 'Corentin, électricien, souriant, avec le logo Corentin Électricien sur son sweat',
  },
};
