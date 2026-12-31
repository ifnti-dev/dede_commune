import pg, { type QueryResultRow } from "pg";
import type { DatabaseAdapter } from "./DatabaseAdapter.js";

export class PostgresAdapter implements DatabaseAdapter {
  private pool: pg.Pool | null = null;

  getPool(): pg.Pool {
    if (!this.pool) {
      throw new Error("La connexion a postgresql n est pas initialisé ");
    }

    return this.pool;
  }

  async initConnection(): Promise<void> {
    const pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
    });

    try {
      const client = await pool.connect();
      client.release();
      this.pool = pool;
    } catch (error) {
      await pool.end();
      throw error;
    }
  }

  async closeConnection(): Promise<void> {
    if (this.pool) {
      const pool = this.pool;
      this.pool = null;
      await pool.end();
    }
  }

  async executeQuery<T>(query: string, values?: Array<string|number>): Promise<T> {
    const pool = this.getPool();
    let result;
    if (values) {
      result = await pool.query(query, values);
    } else {
      result = await pool.query(query);
    }
    return result.rows as T;
  }
}

export default new PostgresAdapter();
