// Chaque photo de public/ existe en deux fichiers : l'original, et « -960 » (960 px sur le plus grand côté) pour les téléphones.
// On annonce au navigateur les vraies largeurs (une photo en hauteur est moins large) : il choisit le bon fichier, net et léger.
interface Photo {
  fichier: string;
  largeur: number;
  hauteur: number;
}

export const srcsetPhoto = (dossier: string, { fichier, largeur, hauteur }: Photo) => {
  const petiteLargeur = Math.round((960 * largeur) / Math.max(largeur, hauteur));
  return `${dossier}/${fichier}-960.webp ${petiteLargeur}w, ${dossier}/${fichier}.webp ${largeur}w`;
};
