import "dotenv/config";
import pg from "pg";
import fs, { readFile } from "node:fs/promises";

const { Pool } = pg;

const pool: pg.Pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool
  .connect()
  .then((connexion: pg.PoolClient) => {
    console.log("Connexion réussie");
    connexion.release();
  })
  .catch((erreur: Error) => {
    console.error(erreur);
  });

export default pool;


export async function migrate() {
  const migrationsDirUrl = new URL(
    "../../../src/database/migrations/",
    import.meta.url,
  );

  const fichiers = await fs.readdir(migrationsDirUrl);
  console.log(fichiers);
  
  for (const fichier of fichiers) {
    const migrationUrl = new URL(
      `../../../src/database/migrations/${fichier}`,
      import.meta.url,
    );
    const req = await readFile(migrationUrl, "utf-8");

    try {
      pool.query("BEGIN");
      pool.query(req);
      console.log(`Migration ${fichier} exécutée avec succès`);
      pool.query("COMMIT");
    } catch (e) {
      pool.query("ROLLBACK");
    } finally {
      console.log("fini");
    }
  }

  pool.end();
}
