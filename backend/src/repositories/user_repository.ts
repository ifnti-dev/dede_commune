import type { RegisterUserInput, User } from '../models/user.js';

export default class UserRepository {
	async create(): Promise<User[]> {
		return [];
	}
}
