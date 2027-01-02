import Joi from 'joi';
import type { LoginUserInput } from '../../models/user.js';

export const LoginUserSchema = Joi.object<LoginUserInput>({
    email: Joi.string().trim().lowercase().email().max(255).required(),
    password: Joi.string().min(8).required(),
});

    