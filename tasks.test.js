const request = require('supertest');
const app = require('../src/app');

describe('Task API Tests', () => {

    let taskId;

    test('Create Task', async () => {
        const res = await request(app)
            .post('/tasks')
            .send({ title: 'Test Task' });

        expect(res.statusCode).toBe(201);
        taskId = res.body.id;
    });

    test('Get Task by ID', async () => {
        const res = await request(app)
            .get(`/tasks/${taskId}`);

        expect(res.statusCode).toBe(200);
    });

    test('Assign Task', async () => {
        const res = await request(app)
            .patch(`/tasks/${taskId}/assign`)
            .send({ assignee: "John" });

        expect(res.statusCode).toBe(200);
        expect(res.body.assignee).toBe("John");
    });

    test('Assign Task without assignee', async () => {
        const res = await request(app)
            .patch(`/tasks/${taskId}/assign`)
            .send({});

        expect(res.statusCode).toBe(400);
    });

    test('Invalid Task ID', async () => {
        const res = await request(app)
            .get('/tasks/invalid-id');

        expect(res.statusCode).toBe(404);
    });

});