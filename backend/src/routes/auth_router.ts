import { Router } from 'express';
import userController from '../controllers/user_controller.js';
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import { RegisterUserSchema } from '../types/schema/register_user_schema.js';

const authRouter: Router = Router();

authRouter.post(
	'/register',
	joiSchemaValidatorMiddleware(RegisterUserSchema),
	userController.register.bind(userController),
);

export default authRouter;
