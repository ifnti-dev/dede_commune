import UserService from "../services/user_service.js";

class UserController {
  private readonly userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  register() {
    console.log("Controller | register");
  }
}

const userController = new UserController();
export default userController;
