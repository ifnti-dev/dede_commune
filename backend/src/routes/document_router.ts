import { Router } from 'express';
import bookController from '../controllers/document_controller.js';
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import docuemntController from '../controllers/document_controller.js';





const documentsRouter: Router = Router();

documentsRouter.get('/', /* appel du controller (methode) */);

export default documentsRouter;