import { logger } from "../../utils/logger.js";
import RoleSeeder from "./role_seeder.js";
import type { Seeder } from "./seeder.js";
import UserSeeder from "./user_seeder.js";

class DatabaseSeeder implements Seeder{
    private  call : Array<typeof UserSeeder> = []
    async run(): Promise<void> {
        this.call = [
            UserSeeder,
            RoleSeeder,

        ] 

        for (const ClassSeeder of this.call) {
            try {
                console.log(`${ClassSeeder.name} is Running...`)
                await (new ClassSeeder()).run()
                console.log(`${ClassSeeder.name} is sucess...`)
            } catch (error) {
                console.log(`${ClassSeeder.name} is Failed...`)
                console.log(error);
            }
        }

    }
}

(new DatabaseSeeder()).run()

