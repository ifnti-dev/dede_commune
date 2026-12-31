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

// new Database() -> ref01
// new Database() -> ref01 ou ref02
// new Database() -> ref01 ou ref03

export async function migrate() {
  const migrationsDirUrl = new URL(
    "../../../src/database/migrations/",
    import.meta.url,
  );

  const fichiers = (
    await fs.readdir(migrationsDirUrl, { withFileTypes: true })
  ).filter((fichier) => fichier.isFile());

  const instance = await Database.getInstance();
  const adapter = instance.getAdapter();

  try {
    for (const fichier of fichiers) {
      const migrationUrl = new URL(
        `../../../src/database/migrations/${fichier.name}`,
        import.meta.url,
      );
      const sql = await readFile(migrationUrl, "utf-8");

      try {
        await adapter.executeQuery(sql);
        console.log(`Migration ${fichier.name} exécutée avec succès`);
      } catch (error) {
        console.error(`Échec de la migration ${fichier.name}:`, error);
        throw error;
      }
    }
  } finally {
    await adapter.closeConnection();
  }
}
