import "dotenv/config";
import pg from "pg";
import fs, { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";

const { Pool } = pg;

export class Database {
  private static instance: Database | null = null;
  private connection: any;

  private constructor() {
    const dbType = process.env.DB_TYPE;

    switch (dbType) {
      case "postgresql":
        this.connection = new Pool({
          connectionString: process.env.DATABASE_URL,
        });
        break;

      case "mysql":
        this.connection = mysql.createPool(process.env.DATABASE_URL!);
        break;

      default:
        throw new Error("Type de base de données non supporté ");
    }
  }

  static instanceDatabase(): Database {
    if (Database.instance === null) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  getConnection(): any {
    return this.connection;
  }

  async executeQuery(sql: string): Promise<any> {
    switch (process.env.DB_TYPE) {
      case "postgresql": {
        const result = await this.connection.query(sql);
        return result.rows;
      }

      case "mysql": {
        const [rows] = await this.connection.execute(sql);
        return rows;
      }

      default:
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
    }
  }

  await Database.instanceDatabase().getConnection().end();
}
