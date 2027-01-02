import { Database } from "../database/config/db.js";
import type { DocumentAudit, DocumentAuditEvent } from "../models/documentAudit.js";

function formatSqlValue(value?: string | null): string {
    if (value === null || value === undefined) {
        return "NULL";
    }
 
    const escaped = value.replace(/'/g, "''");
    return `'${escaped}'`;
}

export class TraceRepository {
    private db = Database.instanceDatabase();

    async create(event: DocumentAuditEvent): Promise<DocumentAudit> {
        const sql = `
            INSERT INTO document_audits (
                document,
                titre,
                descriptions,
                contributeur,
                moderateur,
                actions
            )
            VALUES (
                ${formatSqlValue(event.document)},
                ${formatSqlValue(event.titre)},
                ${formatSqlValue(event.descriptions)},
                ${formatSqlValue(event.contributeur)},
                ${formatSqlValue(event.moderateur)},
                ${formatSqlValue(event.actions)}
            )
            RETURNING *`;

        const rows = await this.db.executeQuery(sql);
        return rows[0];
    }
}

const traceRepository = new TraceRepository();
export default traceRepository;
