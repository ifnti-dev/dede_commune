import type DocumentAudit from '../models/documentAudit.js';
import { TraceRepository } from '../repositories/trace_repository.js';

export class TraceService {
    private traceRepository: TraceRepository;

    constructor (){
        this.traceRepository = new TraceRepository();
    }

    getAll(): Promise<DocumentAudit[]>{
        return this.traceRepository.findAll();

    }
}


const traceService = new TraceService();

export default traceService;

