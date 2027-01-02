export const SEVERITE = {
    
	CRITIQUE: 'CRITIQUE',
	HAUTE: 'HAUTE',
	MOYENNE: 'MOYENNE',
	FAIBLE: 'FAIBLE',
} as const;

export type Severite = (typeof SEVERITE)[keyof typeof SEVERITE];