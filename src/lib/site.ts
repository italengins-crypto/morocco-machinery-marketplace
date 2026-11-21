export const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/vente", label: "Vente d'engins" },
  { to: "/location", label: "Location d'engins" },
  { to: "/groupes-electrogenes", label: "Groupes électrogènes" },
  { to: "/maintenance", label: "Maintenance & SAV" },
  { to: "/formation", label: "Formation" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
] as const;

export const CONDITION_LABEL: Record<string, string> = { neuf: "Neuf", occasion: "Occasion" };
export const OFFER_LABEL: Record<string, string> = {
  vente: "Vente",
  location: "Location",
  vente_location: "Vente & location",
};
export const AVAILABILITY_LABEL: Record<string, string> = {
  disponible: "Disponible",
  sur_demande: "Sur demande",
  indisponible: "Indisponible",
};
export const STATUS_LABEL: Record<string, string> = {
  nouvelle: "Nouvelle",
  en_cours: "En cours de traitement",
  acceptee: "Acceptée",
  refusee: "Refusée",
  terminee: "Terminée",
};
export const TYPE_LABEL: Record<string, string> = {
  devis: "Devis",
  location: "Location",
  maintenance: "Maintenance",
  formation: "Formation",
  contact: "Contact",
};

export const TRAININGS = [
  "Pelle hydraulique",
  "Tractopelle",
  "Manitou / chariot télescopique",
  "Chariot élévateur",
  "Chargeuse",
  "Autres engins de chantier",
];

export function formatPrice(p: number | null | undefined) {
  if (p == null) return null;
  return new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(p) + " MAD HT";
}
