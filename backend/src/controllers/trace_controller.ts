import type { Request, Response } from "express";

class TraceController {

    async createTrace(req: Request, res: Response): Promise<void> {}

    async getAllTrace(req: Request, res: Response): Promise<void> {}

    async getTraceById(req: Request, res: Response): Promise<void> {}

    async getDocumentHistory(req: Request, res: Response): Promise<void> {}

    async searchTrace(req: Request, res: Response): Promise<void> {}

}

const traceController = new TraceController();
export default traceController;






