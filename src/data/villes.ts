// Pages de ville (22/12/2026) : adresse et code postal de chaque commune. Villeneuve et Les Angles partagent une page.
// Avignon n'est pas ici : c'est l'accueil qui vise « électricien Avignon ».
const villeneuveEtLesAngles = '/electricien-villeneuve-les-avignon-les-angles/';

export const villes = {
  villeneuve: { nom: 'Villeneuve-lès-Avignon', codePostal: '30400', url: villeneuveEtLesAngles },
  lesAngles: { nom: 'Les Angles', codePostal: '30133', url: villeneuveEtLesAngles },
  vedene: { nom: 'Vedène', codePostal: '84270', url: '/electricien-vedene/' },
  morieres: { nom: 'Morières-lès-Avignon', codePostal: '84310', url: '/electricien-morieres-les-avignon/' },
  sorgues: { nom: 'Sorgues', codePostal: '84700', url: '/electricien-sorgues/' },
  entraigues: { nom: 'Entraigues-sur-la-Sorgue', codePostal: '84320', url: '/electricien-entraigues-sur-la-sorgue/' },
  lePontet: { nom: 'Le Pontet', codePostal: '84130', url: '/electricien-le-pontet/' },
};

/** Page d'une commune de la zone (undefined pour Avignon). */
export const pageDeVille = (commune: string) => Object.values(villes).find((ville) => ville.nom === commune)?.url;
