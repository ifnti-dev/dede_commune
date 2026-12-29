import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const pool: pg.Pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect()
  .then((connexion: pg.PoolClient) => {
    console.log('Connexion réussie');
    connexion.release();
  })
  .catch((erreur: Error) => {
    console.error(erreur);
  });

export default pool;
