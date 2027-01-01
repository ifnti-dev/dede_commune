import { Router } from 'express';
import documentController from '../controllers/document_controller.js';

import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import { CreateDocumentSchema } from '../types/schema/create_document_schema.js';

const documentRouter: Router = Router();

documentRouter.get('/:id', documentController.show.bind(documentController));
documentRouter.post(
    '/',
    joiSchemaValidatorMiddleware(CreateDocumentSchema),
    documentController.create.bind(documentController),
);


export default documentRouter;

