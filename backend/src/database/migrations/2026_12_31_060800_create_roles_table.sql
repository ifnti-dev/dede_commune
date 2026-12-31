
DROP TABLE IF EXISTS role_permission;
DROP TABLE IF EXISTS staff_role;
DROP TABLE IF EXISTS roles;

CREATE TABLE roles (
    id INTEGER PRIMARY KEY,
    nom VARCHAR(50) NOT NULL UNIQUE,
    description  TEXT,
    created_at DATE default NOW(),
    updated_at DATE default NOW()
);