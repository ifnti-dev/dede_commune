import { Router } from "express";
import { joiSchemaValidatorMiddleware } from '../middlewares/joi_schema_validator_middleware.js';

import traceController from "../controllers/trace_controller.js";
import { DocumentAuditSchema } from "../types/schema/create_trace_schema.js";

const tracesRouter: Router = Router();

tracesRouter.post("/" , joiSchemaValidatorMiddleware(DocumentAuditSchema),traceController.createTrace.bind(traceController));

tracesRouter.get("/", joiSchemaValidatorMiddleware(DocumentAuditSchema), traceController.getAllTrace.bind(traceController));

tracesRouter.get("/:id", joiSchemaValidatorMiddleware(DocumentAuditSchema), traceController.getTraceById.bind(traceController));

tracesRouter.get("/document/:documentId", traceController.getDocumentHistory.bind(traceController));

tracesRouter.get("/search", traceController.searchTrace.bind(traceController));



export default tracesRouter;


