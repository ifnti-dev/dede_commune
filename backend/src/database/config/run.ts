import { db} from './db.js';

try {

	
	let result = await db.executeQuery(`DELETE FROM utilisateurs
WHERE id = 1;
`);
	console.log(result);

	result = await db.executeQuery("SELECT * FROM utilisateurs");
	console.log(result);

	// result = await db.executeQuery(``);
	// console.log(result);
} catch (error) {
	console.error('migration echoué', error);
}
