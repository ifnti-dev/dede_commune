import "dotenv/config";
import fs, { readFile } from "node:fs/promises";
import { type DatabaseAdapter } from "./adapters/DatabaseAdapter.js";
import { PostgresAdapter } from "./adapters/PostgresAdatapter.js";
import { AppError } from "../../types/api_error.js";

export class Database {
  private static instance: Database | null = null;
  private adapter: DatabaseAdapter;

  private constructor() {
    this.adapter = this.createAdapterInstance();
  }

  static async getInstance(): Promise<Database> {
    if (!Database.instance) {
      const db = new Database();
      await db.adapter.initConnection();;
      Database.instance = db;
    }
    return Database.instance;
  }

  private createAdapterInstance(): DatabaseAdapter {
    switch (process.env.DB_TYPE) {
      case "postgresql":
        return new PostgresAdapter();
      default:
        throw new AppError("INTERNAL_ERROR", "Base de données non supportée:");
    }
  }

	getAdapter(): DatabaseAdapter {
    return this.adapter;
  }

}

export const db = (await Database.getInstance()).getAdapter();

