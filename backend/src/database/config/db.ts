import "dotenv/config";
import pg from "pg";
import fs, { readFile } from "node:fs/promises";
import {
  getAdapter,
  type DatabaseAdapter,
} from "./adapters/DatabaseAdapter.js";

export class Database {
  private static instance: Promise<Database> | null = null;
  private readonly connection: DatabaseAdapter;

  private constructor() {
    this.connection = getAdapter();
  }

  static async instanceDatabase(): Promise<Database> {
    if (!Database.instance) {
      Database.instance = (async () => {
        const instance = new Database();
        await instance.connection.initConnection();
        return instance;
      })();
    }

    return Database.instance;
  }

  getConnection(): DatabaseAdapter {
    return this.connection;
  }
}

export async function migrate() {
  const migrationsDirUrl = new URL(
    "../../../src/database/migrations/",
    import.meta.url,
  );

  const fichiers = await fs.readdir(migrationsDirUrl, { withFileTypes: true });

  console.log(fichiers);

  const instance = Database.instanceDatabase();
  const connection = (await instance).getConnection();

  for (const fichier of fichiers) {
    if (!fichier.isFile()) {
      continue;
    }

    const migrationUrl = new URL(
      `../../../src/database/migrations/${fichier.name}`,
      import.meta.url,
    );
    const req = await readFile(migrationUrl, "utf-8");

    try {
      await connection.executeQuery("BEGIN");
      await connection.executeQuery(req);
      console.log(`Migration ${fichier.name} exécutée avec succès`);
      await connection.executeQuery("COMMIT");
    } catch (e) {
      await connection.executeQuery("ROLLBACK");
    } finally {
      console.log("fini");
    }
  }
  connection.closeConnection();
}
