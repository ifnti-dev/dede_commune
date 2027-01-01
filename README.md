# dede_commune

## Base de données

Depuis le dossier du backend :

```bash
cd backend
cp .env.example .env
```

Dans `.env`, configurez la connexion PostgreSQL :

```dotenv
DB_TYPE=postgresql
DATABASE_URL=postgresql://utilisateur:mot_de_passe@localhost:5432/dede_commune
```


### Migrations

Créer un fichier SQL :

```bash
pnpm run make:migration -- create_nom_de_table
```


`pnpm migrate` permet de lancer les migrations.

### Seeders

Ajoutez un seeder dans `src/database/seeders/`, puis enregistrez-le dans
`database_seeder.ts`. Lancez-le avec :

```bash
pnpm build
pnpm seed
```

### Réinitialiser (« fresh ») la base

Cette commande supprime et recrée `dede_commune`. Confirmez en saisissant `yes` :

```bash
pnpm run reset -- utilisateur_postgres postgres
```

Après le reset, réappliquez les migrations puis lancez les seeders. **Toutes les
données de la base seront supprimées.**
