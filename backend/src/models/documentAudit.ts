
export interface DocumentAuditEvent {
  document: string;
  titre?: string | null;
  descriptions?: string | null;
  contributeur: string;
  moderateur: string;
  actions: "APPROUVER" | "REJETER";
}

export interface DocumentAudit extends DocumentAuditEvent {
  id: number;
  horodatage: Date;
}



