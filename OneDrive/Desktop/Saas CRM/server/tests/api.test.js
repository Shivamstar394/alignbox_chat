const request = require('supertest');
const app = require('../src/index').app; // Adjust if your app export is different
const mongoose = require('mongoose');

describe('API Endpoints', () => {
  let server;
  let token;

  beforeAll((done) => {
    server = app.listen(4001, () => {
      console.log('Test server running on port 4001');
      done();
    });
  });

  afterAll(async () => {
    await mongoose.connection.close();
    server.close();
  });

  test('POST /api/auth/login - should login user and return token', async () => {
    const res = await request(server)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password', tenantId: 'tenant1' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('accessToken');
    token = res.body.accessToken;
  });

  test('GET /api/users - should get users with auth', async () => {
    const res = await request(server)
      .get('/api/users')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
  });

  test('GET /api/billing/customer - should get billing customer with auth', async () => {
    const res = await request(server)
      .get('/api/billing/customer')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
  });

  test('GET /api/clients - should get clients with auth', async () => {
    const res = await request(server)
      .get('/api/clients')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
  });
});
