// src/controllers/signalement_controller.ts
import type { Request, Response } from 'express';
import SignalementService from '../services/signalement_service.js';

class SignalementController {
	private signalementService: SignalementService;

	constructor() {
		this.signalementService = new SignalementService();
	}

	async create(_req: Request, res: Response) {
		const signalement = await this.signalementService.create();
		console.log(signalement);

		res.send(signalement);
	}

	// GET /signalements
	async all(_req: Request, res: Response) {
		const signalements = await this.signalementService.getAll();
		res.send(signalements);
	}

	// GET /signalements/:id
	async one(req: Request, res: Response) {
		const id = Number(req.params.id);
		const signalement = await this.signalementService.getById(id);
		res.send(signalement);
	}

	// PUT /signalements/:id
	async update(req: Request, res: Response) {
		const id = Number(req.params.id);
		const signalements = await this.signalementService.update(id);
		res.send(signalements);
	}

	// PUT /signalements/:id/statut
	async updateStatut(req: Request, res: Response) {
		const id = Number(req.params.id);
		const signalements = await this.signalementService.updateStatut(id);
		res.send(signalements);
	}

	// DELETE /signalements/:id
	async delete(req: Request, res: Response) {
		const id = Number(req.params.id);
		const signalement = await this.signalementService.delete(id);
		res.send(signalement);
	}
}

const signalementController = new SignalementController();
export default signalementController;
