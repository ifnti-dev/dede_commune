import { Router } from 'express';
import signalementController from '../controllers/signalement_controller.js';
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';
import { CreateBookSchema } from '../types/schema/create_book_schema.js';

const signalementsRouter: Router = Router();

signalementsRouter.post(
	'/',
	signalementController.create.bind(signalementController),
);
signalementsRouter.get(
	'/',
	signalementController.all.bind(signalementController),
);
signalementsRouter.get(
	'/:id',
	signalementController.one.bind(signalementController),
);
signalementsRouter.put(
	'/:id/statut',
	signalementController.updateStatut.bind(signalementController),
);
signalementsRouter.put(
	'/:id',
	signalementController.update.bind(signalementController),
);
signalementsRouter.delete(
	'/:id',
	signalementController.delete.bind(signalementController),
);

// signalementsRouter.post(
//     '/signalements',
//     joiSchemaValidatorMiddleware(CreateBookSchema),
//     signalementController.create.bind(signalementController),
// );

export default signalementsRouter;
