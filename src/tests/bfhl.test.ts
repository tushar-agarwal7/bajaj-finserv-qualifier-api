import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {

    describe('GET /health', () => {
        it('should return 200 and success status', async () => {
            const res = await request(app).get('/health');
            expect(res.status).toBe(200);
            expect(res.body).toEqual({
                is_success: true,
                official_email: expect.any(String),
            });
        });
    });

    describe('POST /bfhl', () => {

        it('should return fibonacci series', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ fibonacci: 7 });

            expect(res.status).toBe(200);
            expect(res.body.is_success).toBe(true);
            expect(res.body.data).toEqual([0, 1, 1, 2, 3, 5, 8]);
        });

        it('should prune primes', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ prime: [2, 4, 7, 9, 11] });

            expect(res.status).toBe(200);
            expect(res.body.data).toEqual([2, 7, 11]);
        });

        it('should calculate LCM', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ lcm: [12, 18, 24] });

            expect(res.status).toBe(200);
            expect(res.body.data).toBe(72);
        });

        it('should calculate HCF', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ hcf: [24, 36, 60] });

            expect(res.status).toBe(200);
            expect(res.body.data).toBe(12);
        });

        it('should return 400 for invalid input (multiple keys)', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ fibonacci: 7, prime: [2] });

            expect(res.status).toBe(400);
            expect(res.body.is_success).toBe(false);
        });

        it('should return 400 for invalid input (no keys)', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({});

            expect(res.status).toBe(400);
            expect(res.body.is_success).toBe(false);
        });

        it('should return 400 for extra keys due to strict mode', async () => {
            const res = await request(app)
                .post('/bfhl')
                .send({ fibonacci: 5, extra: "field" });

            expect(res.status).toBe(400);
        });
    });
});
