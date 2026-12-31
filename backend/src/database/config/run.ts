import { Database, migrate } from './db.js';

try {
	//await migrate();
	const instance = await Database.getInstance();
	const adapter = instance.getAdapter();
	
	let result = await adapter.executeQuery(`DELETE FROM utilisateurs
WHERE id = 1;
`);
	console.log(result);

	result = await adapter.executeQuery("SELECT * FROM utilisateurs");
	console.log(result);

	// result = await adapter.executeQuery(``);
	// console.log(result);
} catch (error) {
	console.error('migration echoué', error);
}
