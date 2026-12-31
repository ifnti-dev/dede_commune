
DROP TABLE IF EXISTS staff_role;
DROP TABLE IF EXISTS role_permission;
DROP TABLE IF EXISTS otp;
DROP TABLE IF EXISTS staff;
DROP TABLE IF EXISTS utilisateurs;

CREATE TABLE utilisateurs (
    id INTEGER PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,  
    telephone VARCHAR(20),
    date_naissance  DATE,
    sexe VARCHAR CHECK (sexe IN ('M', 'F')),
    created_at DATE default NOW(),
    updated_at DATE default NOW()
);
