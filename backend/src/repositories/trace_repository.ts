import type DocumentAudit from '../models/documentAudit.js';
import { readJsonFrom } from '../utils/json_file_utils.js'


export class TraceRepository {

    async findAll(): Promise<DocumentAudit[]> {
        const result = await readJsonFrom("/home/ganietou/L3/dede_commune/backend/src/db.json")
        if(result === undefined){
            return []
        }
        return result as unknown as DocumentAudit[]
    }

    
}


const traceRepository = new TraceRepository();
export default traceRepository ;
