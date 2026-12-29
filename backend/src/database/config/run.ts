import { migrate } from './db.js';

try {
	await migrate();
} catch (error) {
	console.error('migration echoué', error);
}
