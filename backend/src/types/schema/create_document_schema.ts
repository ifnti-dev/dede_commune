import Joi from 'joi';

export const CreateDocumentSchema = Joi.object({
    titre: Joi.string().trim().min(1).required(),
    description: Joi.string().allow('').optional(),
});



