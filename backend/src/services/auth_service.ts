import AuthRepository from '../repositories/auth_repository.js';

export default class AuthService {
	private authRepository: AuthRepository;

	constructor() {
		this.authRepository = new AuthRepository();
	}

	
}
