
DROP TABLE IF EXISTS otp;

CREATE TABLE otp (
    id INTEGER PRIMARY KEY,
    utilisateur_id  INTEGER NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
    code INTEGER NOT NULL CHECK (code BETWEEN 100000 AND 999999),
    expired_at TIMESTAMP NOT NULL,
    updated_at DATE default NOW()
);