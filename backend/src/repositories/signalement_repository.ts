import type { Request, Response } from 'express';
export default class SignalementRepository {
	// Insère un nouveau signalement en base et le renvoie (POST /signalements).
	async create(): Promise<string> {
		return "Creation d'un signalement ";
	}

	// Renvoie la liste des signalements, filtrée par statut et par auteur : historique du citoyen ou tri du modérateur (GET /signalements).

	async findAll(): Promise<string> {
		return 'Liste de tous les signalements';
	}

	// Renvoie un signalement à partir dsignalemente son id, ou undefined s'il n'existe pas (GET /signalements/:id).

	async findById(id: number): Promise<string> {
		return `Renvoie le signalement ${id}`;
	}

	//  Met à jour les champs modifiables par l'auteur : titre, description, étapes, version (PUT /signalements/:id).

	async update(id: number): Promise<string> {
		return `Mise à jour du signalement ${id}`;
	}

	// Met à jour uniquement le statut d'un signalement (PUT /signalements/:id/statut).

	async updateStatut(id: number): Promise<string> {
		return `Changement du statut du signalement ${id}`;
	}

	// Supprime un signalement et indique si la suppression a eu lieu (DELETE /signalements/:id).
	async delete(id: number): Promise<string> {
		return `Suppression du signalement ${id}`;
	}
}
