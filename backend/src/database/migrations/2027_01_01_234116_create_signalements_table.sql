CREATE TABLE IF NOT EXISTS signalements (
	id SERIAL PRIMARY KEY,
	titre VARCHAR(255) NOT NULL,
	description TEXT NOT NULL,
	statut VARCHAR(20) NOT NULL DEFAULT 'ENATTENTE'
		CHECK (statut IN ('OUVERT', 'ENCOURS', 'ENATTENTE', 'RESOLU')),
	severite VARCHAR(20) NOT NULL
		CHECK (severite IN ('CRITIQUE', 'HAUTE', 'MOYENNE', 'FAIBLE')),
	
    contenus JSONB NOT NULL DEFAULT '{"captures": []}'::jsonb,
	utilisateur_id INTEGER NOT NULL REFERENCES utilisateurs(id),
	created_at TIMESTAMP NOT NULL DEFAULT NOW()
);