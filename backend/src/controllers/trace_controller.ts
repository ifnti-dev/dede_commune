import type { Request, Response } from "express";
import { TraceService } from "../services/trace_service.js";

class TraceController {

    private traceService: TraceService;

    constructor(){
        this.traceService = new TraceService();
    }

    async createTrace(req: Request, res: Response): Promise<void> {
        console.log("create Trace");
    }

    async getAllTrace(req: Request, res: Response): Promise<void> {
        console.log("getAll Trace");
    }

    async getTraceById(req: Request, res: Response): Promise<void> {
        console.log("get Trace by id");
    }

    async getDocumentHistory(req: Request, res: Response): Promise<void> {
        console.log("get document");
    }

    async searchTrace(req: Request, res: Response): Promise<void> {
        console.log("search Trace");
    }

}





const traceController = new TraceController();
export default traceController;






