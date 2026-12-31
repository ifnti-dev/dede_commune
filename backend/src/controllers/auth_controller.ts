import AuthService from "../services/auth_service.js";
import type { Request, Response } from "express";

class AuthController {
  private readonly authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    console.log({email,password});
    
    res.send("Controller | login");
  }

  async register(req: Request, res: Response) {
    res.send("Controller | register");
  }
}

const authController = new AuthController();
export default authController;
