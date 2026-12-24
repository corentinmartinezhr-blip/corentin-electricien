// Prix TTC (demande de Corentin, 30/10/2026 : pas de mention de TVA sur le site, franchise non confirmée).
// Tarifs affichés, définis par Corentin le 30/10/2026 (tarif normal, plus d'« offre de lancement »). Seule source des prix du site : la loi impose de les afficher, et ils servent
// de plafond (une remise est possible, jamais un prix plus élevé que l'affichage).
// Règle unique, pour le dépannage, l'électroménager et l'installation : déplacement et devis gratuits,
// main-d'œuvre 65 € de l'heure (1 heure minimum, puis par quart d'heure), matériel ou pièces en plus.

export interface LigneTarif {
  prestation: string;
  detail?: string;
  prix: string; // colonne de droite : un prix, ou un temps estimé pour l'installation
}

/** Une grille avec son titre (une page peut en afficher plusieurs). */
export interface GroupeForfaits {
  titre: string;
  lignes: LigneTarif[];
}

const euros = (montant: number) =>
  `${montant.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(montant) ? 0 : 2 })} €`; // espace insécable : jamais « 65 » et « € » sur deux lignes

export const TAUX_HORAIRE = 65; // le nombre seul, pour les données structurées
const parHeure = (montant: number) => `${euros(montant)} / h`;

// Un seul prix, à toute heure et tous les jours (Corentin, 22/12/2026 : plus de majoration le soir, le dimanche ni les jours fériés).
export const tauxHoraire = euros(TAUX_HORAIRE);
export const tauxEnPhrase = `${tauxHoraire} TTC de l'heure`;
export const decompteTemps = "1 heure minimum, puis par quart d'heure";

// ---------- Dépannage ----------
// Affichage obligatoire pour le dépannage (arrêté du 24 janvier 2017) : taux horaire, frais de
// déplacement et façon de compter le temps.
export const offreDepannage = {
  prix: euros(TAUX_HORAIRE),
  unite: "TTC de l'heure",
  titre: 'Main-d’œuvre, pièces en plus',
  // Engagement de Corentin (29/10/2026, gardé le 30/10/2026) : en gras en haut de page et en fin de liste.
  promesse: 'Pas de facturation si je ne trouve pas la panne.',
  inclus: [
    'Déplacement gratuit à vélo électrique, à Avignon et dans les villes proches.',
    `Je compte seulement le temps de travail (recherche et réparation) : ${decompteTemps}.`,
    'Les pièces à changer sont en plus.',
    'Réparation longue : je vous donne d’abord un devis gratuit.',
  ],
  grille: [
    { prestation: 'Journée, soir, dimanche et jours fériés', detail: '7 jours sur 7, 7h–22h', prix: parHeure(TAUX_HORAIRE) },
    { prestation: 'Déplacement et devis', prix: 'Gratuits' },
    { prestation: 'Pièces à changer', prix: 'En plus' },
  ] satisfies LigneTarif[],
  // Mis en avant sous la carte : c'est ce qui fait comprendre le tarif d'un coup d'œil.
  exemple: {
    situation: 'Une prise grillée, trouvée et réparée en 40 minutes',
    prix: `${euros(TAUX_HORAIRE)} + le prix de la prise`,
  },
};

// ---------- Électroménager : même règle que le dépannage (MIS DE CÔTÉ le 28/11/2026, plus affiché) ----------
export const tarifElectromenager: LigneTarif[] = [
  { prestation: 'Déplacement et devis', prix: 'Gratuits' },
  { prestation: 'Main-d’œuvre (TTC)', detail: decompteTemps, prix: parHeure(TAUX_HORAIRE) },
  { prestation: 'Pièces à changer', prix: 'En plus' },
];

// ---------- Installation : temps estimés (Corentin, 30/10/2026), facturés au taux horaire ----------
// Sonnette et disjoncteur ajoutés le 24/12/2026 (remplacements simples).
export const tauxInstallation = `${euros(TAUX_HORAIRE)} TTC`;

export const interventionsInstallation: GroupeForfaits[] = [
  {
    titre: 'Petits travaux : 1 heure ou moins',
    lignes: [
      { prestation: 'Remplacer une prise ou un interrupteur', prix: 'Moins d’1 h' },
      { prestation: 'Ajouter une prise', detail: 'À côté d’une prise qui existe déjà', prix: 'Environ 1 h' },
      { prestation: 'Prise internet (RJ45) ou TV', detail: 'Remplacement', prix: 'Moins d’1 h' },
      { prestation: 'Remplacer une lampe ou un plafonnier', prix: 'Moins d’1 h' },
      { prestation: 'Remplacer une sonnette', prix: 'Moins d’1 h' },
      { prestation: 'Remplacer un disjoncteur', detail: 'Un petit bouton du tableau électrique', prix: 'Moins d’1 h' },
      { prestation: 'Lumière extérieure ou détecteur de présence', detail: 'Là où un fil électrique arrive déjà', prix: 'Environ 1 h' },
      { prestation: 'Remplacer un radiateur ou un sèche-serviettes', prix: 'Environ 1 h' },
      { prestation: 'Thermostat ou programmateur de radiateur', prix: 'Moins d’1 h' },
      { prestation: 'Détecteur de fumée', prix: 'Moins d’1 h' },
      { prestation: 'Entretien d’une VMC', prix: 'Environ 1 h' },
    ],
  },
  {
    titre: 'Plus gros travaux : sur devis',
    lignes: [
      { prestation: 'Ajouter une prise là où il n’y a pas de fil', prix: '2 à 4 h' },
      { prestation: 'Interphone ou visiophone', prix: '2 à 4 h' },
      { prestation: 'Ligne dédiée (plaque, four, lave-linge…)', detail: 'Un nouveau câble depuis le tableau', prix: '4 à 8 h' },
      { prestation: 'Prise renforcée pour voiture électrique', detail: 'Jusqu’à 3,7 kW', prix: '4 à 8 h' },
      { prestation: 'Pose d’une VMC', detail: 'Salle de bain, WC, cuisine', prix: 'Sur devis' },
      { prestation: 'Remplacement du tableau électrique', prix: '1 à 2 jours' },
    ],
  },
];


// ---------- Vraies interventions, avec leur temps et leur prix (accord de Corentin, 24/12/2026) ----------
// Jamais le nom d'un client ni d'une résidence. Seulement des prix payés, confirmés par une facture ou par Corentin.
// Le prix se calcule tout seul : temps compté × taux horaire + matériel.
interface Intervention {
  titre: string;
  recit: string;
  heures: number; // temps compté, 1 heure minimum
  materiel?: { quoi: string; prix: number };
}

const interventions: Intervention[] = [
  {
    // Prix donné par Corentin le 24/12/2026.
    titre: 'Un disjoncteur de cuisine qui sautait, à Vedène',
    recit:
      "Un autre circuit, sous les toits, était branché sur ce disjoncteur, et le transformateur d'une prise avait pris l'eau. J'ai trouvé la cause et mis la ligne en sécurité.",
    heures: 1,
  },
  {
    // Facture du 15/12/2026.
    titre: 'Une ligne prolongée pour un four, à Sorgues',
    recit: "Le fil n'arrivait pas au bon endroit. Je l'ai prolongé, j'ai posé la prise et changé le disjoncteur.",
    heures: 1.5,
    materiel: { quoi: 'Fil, tube et disjoncteur', prix: 60.5 },
  },
];

const dureeLisible = (heures: number) => {
  const minutes = Math.round((heures % 1) * 60);
  return `${Math.floor(heures)} h${minutes ? ` ${minutes}` : ''}`; // espaces insécables
};

export const exemplesInterventions = interventions.map(({ titre, recit, heures, materiel }) => ({
  titre,
  recit,
  lignes: [
    { quoi: 'Temps compté', combien: dureeLisible(heures) },
    { quoi: 'Travail', combien: euros(heures * TAUX_HORAIRE) },
    ...(materiel ? [{ quoi: materiel.quoi, combien: euros(materiel.prix) }] : []),
  ],
  total: euros(heures * TAUX_HORAIRE + (materiel?.prix ?? 0)),
}));
