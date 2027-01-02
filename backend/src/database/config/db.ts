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
<<<<<<< HEAD
        throw new Error("Type de base de données pas supporté");
    }
  }
}

export async function migrate() {
  const migrationsDirUrl = new URL(
    "../../../src/database/migrations/",
    import.meta.url,
  );

  const fichiers = await fs.readdir(migrationsDirUrl, { withFileTypes: true });

  console.log(fichiers);

  for (const fichier of fichiers) {
    if (!fichier.isFile()) {
      continue;
    }

    const migrationUrl = new URL(
      `../../../src/database/migrations/${fichier.name}`,
      import.meta.url,
    );
    const req = await readFile(migrationUrl, "utf-8");
    
    const connection = Database.instanceDatabase().getConnection();

    try {
      await connection.query("BEGIN");
      await connection.query(req);
      console.log(`Migration ${fichier.name} exécutée avec succès`);
      await connection.query("COMMIT");
    } catch (e) {
      console.error(`Erreur lors de la migration ${fichier.name}:`, e);
      await connection.query("ROLLBACK");
    } finally {
      console.log("fini");
=======
        throw new AppError("INTERNAL_ERROR", "Base de données non supportée:");
>>>>>>> origin/main
    }
  }

	getAdapter(): DatabaseAdapter {
    return this.adapter;
  }

}

export const db = (await Database.getInstance()).getAdapter();

