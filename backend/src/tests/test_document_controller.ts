import test from 'node:test';
import assert from 'node:assert/strict';
import documentController from '../controllers/document_controller.js';

test('recuperer un document', async () => {
    let resultat;

    const req = { params: { id: '1' } } as any;
    const res = {
        send(data: any) {
            resultat = data;
        },
    } as any;

    await documentController.show(req, res);

    assert.deepStrictEqual(resultat, {
        id: 1,
        titre: 'Document test',
        description: 'Description test',
        status: 'publie',
    });
});


test('créer un document', async () => {
    const req = {
        body: {
            titre: 'Document test',
            description: 'Description test',
        },
    } as any;

    const res = {
        status: () => res,
        send: (data: any) => assert.deepStrictEqual(data, req.body),
    } as any;

    await documentController.create(req, res);
});

