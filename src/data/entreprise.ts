// Informations publiques de l'entreprise, validées par Corentin.
// Ne rien ajouter ici qui n'ait été confirmé (voir CLAUDE.md).

export const entreprise = {
  nom: 'Corentin Électricien',
  // Identité légale (mentions légales, confidentialité). Fournie par Corentin le 30/10/2026.
  responsable: 'Corentin Martinez',
  statut: 'entrepreneur individuel (EI)',
  activite: 'Électricien : dépannage électrique et installation électrique', // électroménager mis de côté le 28/11/2026
  // Immatriculation au Répertoire national des entreprises (RNE) le 05/11/2026, transmise par Corentin le 11/11/2026.
  siren: '894 455 559',
  siret: '894 455 559 00035',
  ville: 'Avignon',
  // Lien de partage de la fiche Google (fourni par Corentin le 13/11/2026) : relie le site à la fiche aux yeux de Google.
  ficheGoogle: 'https://share.google/yJXrbOiprBtoroMDe',
  telephoneAffiche: '06 83 78 69 11',
  telephoneInternational: '+33683786911',
  telephoneLien: 'tel:+33683786911',
  // Même numéro pour WhatsApp (confirmé le 29/10/2026).
  whatsappLien: 'https://wa.me/33683786911',
  // Adresse publique du domaine, redirigée vers la boîte Gmail de Corentin (cPanel → Redirecteurs).
  // L'adresse Gmail n'est jamais publiée : le dépôt GitHub et le site sont publics.
  email: 'contact@corentin-electricien.fr',
  // Adresse fournie par Corentin le 29/10/2026.
  adresse: { rue: '15 rue Alexandre Fleming', codePostal: '84000', ville: 'Avignon' },
  // Langues parlées par Corentin (29/10/2026), au format des données structurées.
  langues: ['fr', 'en'],
  // Dépannage d'urgence (positionnement du 30/10/2026) : horaires, délai et déplacement à vélo électrique.
  // Si les horaires changent : modifier aussi les tranches de prix (soir, dimanche) dans tarifs.ts.
  horaires: '7 jours sur 7, de 7h à 22h',
  horairesCourts: '7j/7 de 7h à 22h', // descriptions pour Google (texte court)
  horairesDonnees: { ouverture: '07:00', fermeture: '22:00' }, // tous les jours (données structurées)
  delai: 'en moins de 24 h, le plus souvent le jour même',
  delaiRapide: "Si je suis libre, j'arrive en moins d'une heure.",
  deplacement: 'à vélo électrique',
};

// Section « Garanties » de l'accueil (triptyque après « Qui suis-je »).
// Intitulés confirmés par Corentin le 29/10/2026. Jamais « certifié » (aucune certification nommée).
export const garanties = {
  diplome: 'CAP Électricien, mention très bien',
  diplomeDetail: 'Académie de Paris, 2025',
  habilitations: 'BR, BC, B2V, B2V Essai et BE Essai',
  // Décennale et RC Pro : contrat ERGO Bâtisseurs n° SV75020721/14569 (courtier Assuromieux), signé le 26/11/2026,
  // effet au 10/11/2026. Activité assurée : électricité uniquement (pas plomberie, faïence, pose de cuisine).
  assurancesSignees: true,
  assureur: 'ERGO',
};

// Zone recentrée le 30/10/2026 (dépannage d'urgence à vélo électrique) : Avignon et les villes proches.
// Élargie le 22/12/2026 par Corentin (Sorgues, Vedène, Morières, Entraigues). Déplacement gratuit dans toutes ces villes.
export const communes = [
  'Avignon',
  'Le Pontet',
  'Villeneuve-lès-Avignon',
  'Les Angles',
  'Sorgues',
  'Vedène',
  'Morières-lès-Avignon',
  'Entraigues-sur-la-Sorgue',
];

/** « Avignon, Le Pontet… et Entraigues-sur-la-Sorgue », pour les phrases. */
export const communesEnPhrase = `${communes.slice(0, -1).join(', ')} et ${communes.at(-1)}`;

// Hébergeur du site (mentions légales obligatoires, LCEN art. 6).
export const hebergeur = {
  nom: 'O2Switch SAS',
  adresse: '222-224 Boulevard Gustave Flaubert, 63000 Clermont-Ferrand',
  telephone: '04 44 44 60 40',
  site: 'https://www.o2switch.fr',
};

// Médiateur de la consommation (obligatoire pour un professionnel qui travaille pour des particuliers).
// À RENSEIGNER dès l'adhésion ({ nom, site }) : la section apparaîtra seule dans les mentions légales.
export const mediateur: { nom: string; site: string } | null = null;

// Les deux communes de la rive droite du Rhône (Gard), réunies sur une page : /electricien-villeneuve-les-avignon-les-angles/.
export const pageVilleneuve = '/electricien-villeneuve-les-avignon-les-angles/';
export const villesGard = {
  villeneuve: { nom: 'Villeneuve-lès-Avignon', codePostal: '30400' },
  lesAngles: { nom: 'Les Angles', codePostal: '30133' },
};
