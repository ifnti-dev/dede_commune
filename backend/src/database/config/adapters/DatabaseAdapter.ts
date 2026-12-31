import type { QueryResultRow } from "pg";
import { PostgresAdapter } from "./PostgresAdatapter.js";

export type DatabaseType = "postgresql";

export interface ConnectionConfig {
  dbType?: DatabaseType;
}

export interface DatabaseAdapter {
  initConnection(): Promise<void>;
  closeConnection(): Promise<void>;
  executeQuery<T extends QueryResultRow = QueryResultRow>(
    query: string,
  ): Promise<T[]>;
}

const adapters: Record<DatabaseType, DatabaseAdapter> = {
  postgresql: new PostgresAdapter(),
};

export function getAdapter(): DatabaseAdapter {
  const dbType = process.env.DB_TYPE || "postgresql";
  if (!(dbType in adapters)) {
    throw new Error(`Unsupported database type: ${dbType}`);
  }

  return adapters[dbType as DatabaseType];
}
