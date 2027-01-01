import { Router } from 'express';
import documentController from '../controllers/document_controller.js';

const documentRouter: Router = Router();

documentRouter.get('/:id', documentController.show.bind(documentController));

export default documentRouter;

