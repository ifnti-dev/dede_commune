CREATE TABLE IF NOT EXISTS document_audits (
    id SERIAL PRIMARY KEY,
    document varchar(100) not null,
    titre varchar(100),
    descriptions text,
    contributeur varchar(100) not null,
    moderateur varchar(100) not null,
    horodatage TIMESTAMP  not null DEFAULT CURRENT_TIMESTAMP,
    actions varchar(100) not null CHECK (actions IN ('APPROUVER', 'REJETER'))
);


