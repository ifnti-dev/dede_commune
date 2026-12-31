
export interface DatabaseAdapter {
	initConnection(): Promise<void>;
	closeConnection(): Promise<void>;
	executeQuery<QueryResultType>(
		query: string, values?: Array<string|number> 
	): Promise<QueryResultType>;
}




