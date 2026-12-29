DROP TABLE IF EXISTS role;
CREATE TABLE role (name VARCHAR(50) PRIMARY KEY);

insert into role (name) values ('admin');
insert into role (name) values ('user');