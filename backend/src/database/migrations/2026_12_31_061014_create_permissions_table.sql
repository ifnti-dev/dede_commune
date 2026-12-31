DROP TABLE IF EXISTS permissions;
CREATE TABLE permissions (
    id    INTEGER PRIMARY KEY,
    code  VARCHAR(100) NOT NULL UNIQUE,
    created_at DATE default NOW(),
    updated_at DATE default NOW()
);