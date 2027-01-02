import { describe, expect, test, beforeEach } from '@jest/globals';
import SignalementRepository from '../repositories/signalement_repository.js';

describe('SignalementRepository', () => {
	let repo: SignalementRepository;

	beforeEach(() => {
		repo = new SignalementRepository();
	});

	test('create() retourne le message de création', async () => {
		await expect(repo.create()).resolves.toBe("Creation d'un signalement ");
	});

	test('findAll() retourne la liste des signalements', async () => {
		await expect(repo.findAll()).resolves.toBe('Liste de tous les signalements');
	});

	test('findById() retourne le signalement demandé', async () => {
		await expect(repo.findById(42)).resolves.toBe('Renvoie le signalement 42');
	});

	test('update() retourne le message de mise à jour', async () => {
		await expect(repo.update(7)).resolves.toBe('Mise à jour du signalement 7');
	});

	test('updateStatut() retourne le message de changement de statut', async () => {
		await expect(repo.updateStatut(3)).resolves.toBe(
			'Changement du statut du signalement 3',
		);
	});

	test('delete() retourne le message de suppression', async () => {
		await expect(repo.delete(5)).resolves.toBe('Suppression du signalement 5');
	});

	describe('findById() avec différents ids', () => {
		test.each([
			[1, 'Renvoie le signalement 1'],
			[99, 'Renvoie le signalement 99'],
			[0, 'Renvoie le signalement 0'],
		])('findById(%i) => %s', async (id, expected) => {
			await expect(repo.findById(id)).resolves.toBe(expected);
		});
	});
});
