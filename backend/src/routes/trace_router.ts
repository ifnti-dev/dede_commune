import { Router } from "express";
import traceController from "../controllers/trace_controller.js";

const tracesRouter: Router = Router();

tracesRouter.post("/" , traceController.createTrace.bind(traceController));

tracesRouter.get("/", traceController.getAllTrace.bind(traceController));

tracesRouter.get("/:id", traceController.getTraceById.bind(traceController));

tracesRouter.get("/document/:documentId", traceController.getDocumentHistory.bind(traceController));

tracesRouter.get("/search", traceController.searchTrace.bind(traceController));



export default tracesRouter;


