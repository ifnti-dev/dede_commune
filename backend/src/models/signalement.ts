import type { Severite } from "../constants/severite.js";
import type { StatutSignalement } from "../constants/statut_signalement.js";

export default interface Signalement{
    id:number;
    titre:number;
    description:string;
    statut: StatutSignalement;
	severite: Severite;
	contenus: string;

}