import { Router } from 'express';
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import { RegisterUserSchema } from '../types/schema/register_user_schema.js';
import authController from '../controllers/auth_controller.js';
import { LoginUserSchema } from '../types/schema/login_user_shema.js';

const authRouter: Router = Router();

authRouter.post(
	'/register',
	joiSchemaValidatorMiddleware(RegisterUserSchema),
	authController.register.bind(authController),
);

authRouter.post(
	'/login',
	joiSchemaValidatorMiddleware(LoginUserSchema),
	authController.login.bind(authController),
);

export default authRouter;
