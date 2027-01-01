import type { Request, Response } from 'express';
import DocumentService from '../services/document_service.js';

class DocumentController {
    private documentService: DocumentService;

    constructor() {
        this.documentService = new DocumentService();
    }

    async show(req: Request, res: Response) {
        const id = Number(req.params.id);
        const document = await this.documentService.getById(id);

        res.send(document);
    }

    async create(req: Request, res: Response) {
        const document = await this.documentService.create(req.body);
        res.status(201).send(document);
}


}

const documentController = new DocumentController();

export default documentController;