CREATE TABLE documents (
    id INTEGER PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'en_attente',
    utilisateur_id INTEGER REFERENCES utilisateurs(id) ON DELETE CASCADE,
    created_at DATE DEFAULT NOW(),
    updated_at DATE DEFAULT NOW()
);