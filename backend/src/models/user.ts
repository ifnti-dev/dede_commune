export interface RegisterUserInput {
	nom: string;
	prenom: string;
	email: string;
	password: string;
	telephone?: string;
	date_naissance?: string;
	sexe?: 'M' | 'F';
}

export interface User {
	id: number;
	nom: string;
	prenom: string;
	email: string;
}


export interface LoginUserInput {
	email: string;
	password: string;
}
