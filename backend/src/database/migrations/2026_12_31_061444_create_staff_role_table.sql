DROP TABLE IF EXISTS staff_role;
CREATE TABLE staff_role (
    staff_id  INTEGER NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
    role_id   INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (staff_id, role_id)
);
