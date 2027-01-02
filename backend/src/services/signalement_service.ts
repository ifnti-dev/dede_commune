import SignalementRepository from '../repositories/signalement_repository.js';
export default class SignalementService {
	private signalementRepository: SignalementRepository;

	constructor() {
		this.signalementRepository = new SignalementRepository();
	}

	async create(): Promise<string> {
		return await this.signalementRepository.create();
	}

	async getAll(): Promise<string> {
		return await this.signalementRepository.findAll();
	}

	async getById(id: number): Promise<string> {
		return await this.signalementRepository.findById(id);
	}

	async update(id: number): Promise<string> {
		return await this.signalementRepository.update(id);
	}

	async updateStatut(id: number): Promise<string> {
		return await this.signalementRepository.updateStatut(id);
	}

	async delete(id: number): Promise<string> {
		return await this.signalementRepository.delete(id);
	}
}
