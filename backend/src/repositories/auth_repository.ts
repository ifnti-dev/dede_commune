import type { RegisterUserInput, User } from '../models/user.js';

export default class AuthRepository {
	async create(): Promise<User[]> {
		return [];
	}
}
