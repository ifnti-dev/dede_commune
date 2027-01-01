import type Document from '../models/document.js';
import DocumentRepository from '../repositories/document_repository.js';

export default class DocumentService {
    private documentRepository: DocumentRepository;

    constructor() {
        this.documentRepository = new DocumentRepository();
    }

    async getById(id: number): Promise<Document | null> {
        return await this.documentRepository.findById(id);
    }
}