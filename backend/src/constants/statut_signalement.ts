export const STATUT_SIGNALEMENT={

    OUVERT:"OUVERT",
    ENCOURS:"ENCOURS",
    ENATTENTE:"ENATTENTE",
    RESOLU:"RESOLU",
} as const;


export type StatutSignalement = (typeof STATUT_SIGNALEMENT)[keyof typeof STATUT_SIGNALEMENT];