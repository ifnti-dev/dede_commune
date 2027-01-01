import { db } from "../config/db.js";
import type { Seeder } from "./seeder.js";

export default class UserSeeder implements Seeder {
  async run() {
    await db.executeQuery("SELECT * FROM utilisateurs");
    console.log("UserSeeder Called");
    
    const listeUtilisateurs = [
      {
        id: 3,
        nom: "Traore",
        prenom: "Ibrahim",
        email: "ibrahim.traore@example.com",
        password: "hashed_password_789",
        telephone: null,
        date_naissance: "2001-01-15",
        sexe: "M",
      },
    ];
    const insertQueryTemplate = `
    INSERT INTO utilisateurs (id, nom, prenom, email, password, telephone, date_naissance, sexe)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id, nom, prenom, created_at;
    `;

    for (const user of listeUtilisateurs) {
      const values = [
        user.id,
        user.nom,
        user.prenom,
        user.email,
        user.password,
        user.telephone ?? "",
        user.date_naissance ?? "",
        user.sexe ?? "",
      ];

     const c = await db.executeQuery("SELECT * FROM utilisateurs")
     console.log(c);

    };
  }
}
