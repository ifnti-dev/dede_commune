CREATE TABLE  IF NOT EXISTS documents(
    id SERIAL PRIMARY KEY,
    titre VARCHAR(255) NOT  NULL,
    description TEXT NOT NULL,
    status VARCHAR(50), NOT NULL DEFAULT 'pending',
    categorie_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,

);






CREATE INDEX if NOT EXISTS idx_documents_status ON documents(status);
CREATE INDEX if NOT EXISTS idx_documents_categorie_id ON documents(categorit_id);