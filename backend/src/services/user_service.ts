import UserRepository from '../repositories/user_repository.js';

export default class UserService {
	private userRepository: UserRepository;

	constructor() {
		this.userRepository = new UserRepository();
	}

	
}
