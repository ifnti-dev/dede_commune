

import type Document from '../models/document.js';

export default class DocumentRepository {
    async findById(id: number): Promise<Document | null> {
        return null;  
    }

    async create(document: Document): Promise<Document> {
    return document;
    }

}






