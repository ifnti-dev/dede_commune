import Joi from 'joi';
import type { RegisterUserInput } from '../../models/user.js';

export const RegisterUserSchema = Joi.object<RegisterUserInput>({
	nom: Joi.string().trim().min(1).max(100).required(),
	prenom: Joi.string().trim().min(1).max(100).required(),
	email: Joi.string().trim().lowercase().email().max(255).required(),
	password: Joi.string().min(8).max(200).required(),
	telephone: Joi.string().trim().max(20).optional(),
	date_naissance: Joi.string().isoDate().optional(),
	sexe: Joi.string().valid('M', 'F').optional(),
});
