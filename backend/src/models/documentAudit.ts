export default interface DocumentAudit {
    id: number;
    document: string;
    titre: string;
    descriptions: string;
    contributeur: string;
    moderateur: string;
    horodatage: Date;
    actions: "APPROUVER" | "REJETER";
}
