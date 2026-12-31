import { Router } from "express";

const tracesRouter: Router = Router();


tracesRouter.post("/" , /* fonction du contrôleur */);
tracesRouter.get("/");
tracesRouter.get("/:id");
tracesRouter.get("/document/:documentId");
tracesRouter.get("/search");



export default tracesRouter;


