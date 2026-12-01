import type { ACCESSIBILITE } from "./constantes";

export const APP_NAME = "Compas";

export const CONTACT_EMAIL = "dg75-dsi-domaine-outils-transverses@insee.fr";

export const ACCESSIBILITE_LEVEL: ACCESSIBILITE = "Non-conforme";

export const ACCESSIBILITE_LABELS: Record<ACCESSIBILITE, string> = {
    "Non-conforme": "non conforme",
    partiel: "partiellement conforme",
    conforme: "totalement conforme"
};
