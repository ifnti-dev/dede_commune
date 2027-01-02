import traceRepository, { TraceRepository } from "../repositories/trace_repository.js";
import type { DocumentAuditEvent } from "../models/documentAudit.js";

export class TraceService {
  constructor(private readonly repository: TraceRepository = traceRepository) {}

  async recordTrace(event: DocumentAuditEvent) {
    return await this.repository.create(event);
  }

}

const traceService = new TraceService();
export default traceService;

