import Joi from 'joi';
import type DocumentAudit from '../../models/documentAudit.js';

export const DocumentAuditSchema = Joi.object<DocumentAudit>({
	document: Joi.string().trim().min(1).max(255).required(),
	titre: Joi.string().trim().min(1).max(150).required(),
	descriptions: Joi.string().trim().min(1).max(1000).required(),
	contributeur: Joi.string().trim().min(1).max(100).required(),
	moderateur: Joi.string().trim().min(1).max(100).required(),
	horodatage: Joi.string().isoDate().required(),
	actions: Joi.string().valid('APPROUVER', 'REJETER').required(),
});
