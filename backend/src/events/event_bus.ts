import { EventEmitter } from 'node:events';
import type { DocumentAuditEvent } from '../models/documentAudit.js';
import traceService from "../services/trace_service.js";
import { logger } from '../utils/logger.js';


export const APP_EVENTS = {
  DOCUMENT_AUDITED: 'document_approver',
} as const;

export const eventBus = new EventEmitter();

eventBus.on(APP_EVENTS.DOCUMENT_AUDITED, async (data: DocumentAuditEvent) => {
   try {
    await traceService.recordTrace(data);
  } catch (error) {
    logger.error(` Échec de l'enregistrement de la trace : ${error}`);
  }
});
