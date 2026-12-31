
export interface DatabaseAdapter {
	initConnection(): Promise<void>;
	closeConnection(): Promise<void>;
	executeQuery<QueryResultType>(
		query: string,
	): Promise<QueryResultType>;
}




