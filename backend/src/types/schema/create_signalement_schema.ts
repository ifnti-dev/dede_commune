import Joi from 'joi';
import { SEVERITE } from '../../constants/severite.js';
import { STATUT_SIGNALEMENT } from '../../constants/statut_signalement.js';
import type Signalement from '../../models/signalement.js';


export const CreateSignalementSchema = Joi.object<Signalement>({
	id: Joi.number().integer().positive().required(),
	titre: Joi.string().trim().min(1).required(),
	description: Joi.string().trim().min(1).required(),
	statut: Joi.string()
		.valid(...Object.values(STATUT_SIGNALEMENT))
		.required(),
	severite: Joi.string()
		.valid(...Object.values(SEVERITE))
		.required(),
	contenus: Joi.object({
		captures: Joi.array().items(Joi.string().trim().min(1)).required(),
	}).required(),
	
});