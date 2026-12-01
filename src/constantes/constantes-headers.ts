// ============================================================================
// COLONNES DE BASE (communes à tous les tableaux)
// ============================================================================
export const BASE_HEADERS = {
    NOM: "Nom",
    NOM_APPLICATION: "Nom d'application",
    NOM_MODULE: "Nom de module",
    SERVICE_DEV: "Service dev.",
    DOMAINE_DEV: "Domaine dev.",
    DOMAINE_FONCTIONNEL: "Domaine fonctionnel"
} as const;

// ============================================================================
// INDICATEURS GLOBAUX (tableau principal)
// ============================================================================
export const GLOBAL_HEADERS = {
    ...BASE_HEADERS,
    SYNTHESE_QUALITE: "Synthèse Qualité",
    SYNTHESE_SECURITE: "Synthèse Sécurité",
    SYNTHESE_DEVOPS: "Synthèse DevOps",
    SYNTHESE_GREENIT: "Synthèse Green",
    QUALITE: "Qualité",
    SECURITE: "Sécurité",
    DEVOPS: "DevOps",
    GREENIT: "Écoconception",
    METEO_RESSENTIE: "Météo ressentie",
    ACCESSIBILITE: "Accessibilité",
    MATURITE_CLOUD: "Maturité Cloud"
} as const;

// ============================================================================
// QUALITÉ
// ============================================================================
export const QUALITE_HEADERS = {
    ...BASE_HEADERS,
    COUVERTURE_TEST: "Couverture de Test",
    NIVEAU_COUVERTURE_TEST: "Niveau couverture test",
    POURCENTAGE_COUVERTURE_TEST: "% couverture test",
    FIABILITE: "Fiabilité",
    NIVEAU_FIABILITE: "Niveau fiabilité",
    DETTE_TECHNIQUE: "Dette Technique",
    NIVEAU_DETTE_TECHNIQUE: "Niveau dette technique",
    DETTE_TECHNIQUE_JOURS: "Dette technique (jours)",
    NB_LIGNE_CODE: "Nb de ligne de code",
    NB_LIGNE_CODE_TOTALE: "Nb de ligne de code totale",
    NB_LIGNE_CODE_NON_TESTE: "Nb de ligne de code non testé"
} as const;

// ============================================================================
// SÉCURITÉ
// ============================================================================
export const SECURITE_HEADERS = {
    ...BASE_HEADERS,
    CVE: "CVE",
    NIVEAU_CVE: "Niveau CVE",
    CVE_CRITIQUE: "CVE critique",
    CVE_ELEVE: "CVE élevé",
    CVE_MOYEN: "CVE moyen",
    CVE_FAIBLE: "CVE faible",
    NB_VMS_HORS_DELAI: "nb de VMs hors délai",
    MAX_DELAI_MAJ_VM: "Max delai Maj VM"
} as const;

// ============================================================================
// DEVOPS
// ============================================================================
export const DEVOPS_HEADERS = {
    ...BASE_HEADERS,
    CONTRIBUTEUR: "Contributeur",
    NB_MEP: "Nombre de MEP",
    DERNIERE_MEP: "Dernière MEP",
    NIVEAU_FRAICHEUR_MEP: "Niveau fraîcheur MEP",
    DERNIERE_MEP_NOMBRE_JOURS: "Dernière MEP (nombre de jours)",
    NB_CONTRIBUTEURS: "Contributeur (nombre)"
} as const;

// ============================================================================
// GREENIT
// ============================================================================
export const GREENIT_HEADERS = {
    ...BASE_HEADERS,
    // Colonnes globales
    CONSO_WH: "Consommation électrique VM (Wh)",
    CPU_ALLOUE: "CPU réservée VM (Ghz)",
    RAM_ALLOUEE: "RAM réservée VM (Go)",
    DISQUE_ALLOUE_GO: "Stockage réservé VM (Go)",
    NB_VM: "Nombre de VM",
    NIVEAU_GREENIT: "Niveau GreenIT",
    CONSO_GREENIT_BRUTE: "Conso GreenIT (Wh)",
    SCORE_CONSO_GREENIT: "Score conso GreenIT (normalisé)",
    SCORE_IMPACT_GREENIT: "Score impact GreenIT (normalisé)",
    SCORE_GASPILLAGE_GREENIT: "Score gaspillage GreenIT",
    STOCKAGE_ALLOUE_APPLISHARE: "Stockage réservé applishare (Go)",
    STOCKAGE_UTILISE_APPLISHARE: "Stockage utilisé applishare (Go)",
    NB_MAXI_POD: "Nombre (maxi) de POD",
    STOCKAGE_UTILISE_KUBE: "Stockage utilisé Kube (Go)",
    STOCKAGE_UTILISE_S3: "Stockage utilisé S3 (Go)",
    CPU_UTILISE_KUBE: "CPU utilisée Kube (heure)",
    RAM_UTILISE_KUBE: "RAM utilisée Kube (Go)",
    CPU_MAXI: "CPU maxi (GHz)",
    RAM_MAXI: "RAM maxi (Go)",
    DISQUE_ALLOUE: "Stockage réservé VM (Go)",
    DISQUE_UTILISE_VM: "Stockage utilisé VM (Go)",
    DUREE_BATCHS: "Durée des batchs (heure)",
    NB_EXECUTIONS_BATCHS: "Nb exécutions des batchs",
    // Colonnes prod
    NB_MAXI_POD_PROD: "Nombre (maxi) de POD prod",
    STOCKAGE_UTILISE_KUBE_PROD: "Stockage utilisé Kube (Go) prod",
    STOCKAGE_UTILISE_S3_PROD: "Stockage utilisé S3 (Go) prod",
    CPU_UTILISE_KUBE_PROD: "CPU utilisée Kube (heure) prod",
    RAM_UTILISE_KUBE_PROD: "RAM utilisée Kube (Go) prod",
    CONSO_WH_PROD: "Consommation électrique VM (Wh) prod",
    STOCKAGE_ALLOUE_APPLISHARE_PROD: "Stockage réservé applishare (Go) prod",
    STOCKAGE_UTILISE_APPLISHARE_PROD: "Stockage utilisé applishare (Go) prod",
    NB_VM_PROD: "Nombre de VM prod",
    CPU_ALLOUE_PROD: "CPU réservé VM (GHz) prod",
    CPU_MAXI_PROD: "CPU maxi prod (GHz)",
    RAM_ALLOUEE_PROD: "RAM réservée (Go) prod",
    RAM_MAXI_PROD: "RAM maxi prod (Go)",
    DISQUE_ALLOUE_PROD: "Stockage réservé VM (Go) prod",
    DISQUE_UTILISE_VM_PROD: "Stockage utilisé VM (Go) prod",
    CONSO_GREENIT_PROD_BRUTE: "Conso GreenIT prod (Wh)",
    DUREE_BATCHS_PROD: "Durée des batchs (heure) prod",
    NB_EXECUTIONS_BATCHS_PROD: "Nb exécutions des batchs prod"
} as const;

// ============================================================================
// MÉTÉO
// ============================================================================
export const METEO_HEADERS = {
    ...BASE_HEADERS,
    NOM: "Nom",
    DATE_DERNIERE_METEO: "Date de la dernière météo",
    METEO: "Météo",
    COMMENTAIRE_METEO: "Commentaire météo"
} as const;

// ============================================================================
// ACCESSIBILITÉ
// ============================================================================
export const ACCESSIBILITE_HEADERS = {
    ...BASE_HEADERS,
    LETTRE_ACCESSIBILITE: "Notation Évaluation",
    SCORE_ACCESSIBILITE: "Taux de Conformité",
    DATE_DECLARATION: "Date de déclaration",
    TYPE_AUDIT: "Type d'audit",
    DATE_AUDIT: "Date d'audit",
    ISSUE_SONAR: "Accessibilté Sonar",
    NBR_ISSUE_SONAR: "Nombre d'issue Sonar",
    DATE_SAISIE: "Date de saisie",
    ADRESSE_DECLARATION: "Adresse de déclaration",
    ADRESSE_RAPPORT_AUDIT: "Adresse de rapport d'audit"
} as const;

// ============================================================
// À AJOUTER dans constantes/constantes-headers.ts
// ============================================================

export const STRATEGIE_CLOUD_HEADERS = {
    TAUX_CLOUD_PRODUCTION: "Taux cloud Prod (Dev à défaut)",
    ENV_ACTUEL_PRODUCTION: "Env. actuel Prod (Dev à défaut)",
    ENV_CIBLE_PRODUCTION: "Env. cible Production",
    ECART_CIBLE: "Écart à la cible",
    STRATEGIE_CLOUD: "Stratégie cloud",
    COMMENTAIRE: "Commentaire",
    MATURITE_CLOUD: "Maturité Cloud"
} as const;

// ============================================================================
// EXPORT CSV GLOBAL - Construit à partir des headers existants
// ============================================================================
export const CSV_HEADERS = [
    BASE_HEADERS.NOM_APPLICATION,
    BASE_HEADERS.NOM_MODULE,
    BASE_HEADERS.SERVICE_DEV,
    BASE_HEADERS.DOMAINE_DEV,
    BASE_HEADERS.DOMAINE_FONCTIONNEL,
    GLOBAL_HEADERS.SYNTHESE_QUALITE,
    GLOBAL_HEADERS.SYNTHESE_SECURITE,
    GLOBAL_HEADERS.SYNTHESE_DEVOPS,
    GLOBAL_HEADERS.SYNTHESE_GREENIT,
    METEO_HEADERS.METEO,
    QUALITE_HEADERS.NIVEAU_COUVERTURE_TEST,
    QUALITE_HEADERS.POURCENTAGE_COUVERTURE_TEST,
    QUALITE_HEADERS.NIVEAU_DETTE_TECHNIQUE,
    QUALITE_HEADERS.DETTE_TECHNIQUE_JOURS,
    QUALITE_HEADERS.NIVEAU_FIABILITE,
    SECURITE_HEADERS.NIVEAU_CVE,
    QUALITE_HEADERS.NB_LIGNE_CODE,
    QUALITE_HEADERS.NB_LIGNE_CODE_TOTALE,
    QUALITE_HEADERS.NB_LIGNE_CODE_NON_TESTE,
    SECURITE_HEADERS.CVE_CRITIQUE,
    SECURITE_HEADERS.CVE_ELEVE,
    SECURITE_HEADERS.CVE_MOYEN,
    SECURITE_HEADERS.CVE_FAIBLE,
    DEVOPS_HEADERS.NIVEAU_FRAICHEUR_MEP,
    DEVOPS_HEADERS.DERNIERE_MEP_NOMBRE_JOURS,
    METEO_HEADERS.DATE_DERNIERE_METEO,
    METEO_HEADERS.COMMENTAIRE_METEO,
    ACCESSIBILITE_HEADERS.LETTRE_ACCESSIBILITE,
    ACCESSIBILITE_HEADERS.SCORE_ACCESSIBILITE,
    GREENIT_HEADERS.NIVEAU_GREENIT,
    GREENIT_HEADERS.CONSO_GREENIT_BRUTE,
    GREENIT_HEADERS.SCORE_CONSO_GREENIT,
    GREENIT_HEADERS.SCORE_IMPACT_GREENIT,
    GREENIT_HEADERS.SCORE_GASPILLAGE_GREENIT,
    GREENIT_HEADERS.NB_VM,
    GREENIT_HEADERS.CPU_ALLOUE,
    GREENIT_HEADERS.CPU_MAXI,
    GREENIT_HEADERS.RAM_ALLOUEE,
    GREENIT_HEADERS.RAM_MAXI,
    GREENIT_HEADERS.DISQUE_ALLOUE,
    GREENIT_HEADERS.NB_VM_PROD,
    GREENIT_HEADERS.CPU_ALLOUE_PROD,
    GREENIT_HEADERS.CPU_MAXI_PROD,
    GREENIT_HEADERS.RAM_ALLOUEE_PROD,
    GREENIT_HEADERS.RAM_MAXI_PROD,
    GREENIT_HEADERS.DISQUE_ALLOUE_PROD,
    GREENIT_HEADERS.CONSO_GREENIT_PROD_BRUTE
] as const;
