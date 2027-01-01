CREATE TABLE IF NOT EXISTS chunk_documents (
  id SERIAL PRIMARY KEY,                        -- Identifiant unique
  document_id INTEGER NOT NULL                  -- Lien vers documents
    REFERENCES documents(id)
    ON DELETE CASCADE,                          -- Supprime les chunks si le document est supprime
  contenu TEXT NOT NULL,                        -- Texte du chunk
  page_debut INTEGER NOT NULL,                  -- Page de debut
  page_fin INTEGER NOT NULL,                    -- Page de fin
  CONSTRAINT chk_chunk_pages CHECK (page_fin >= page_debut)
);