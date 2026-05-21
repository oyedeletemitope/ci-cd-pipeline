const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
  it('should return 200 and welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Welcome to the CI/CD Demo API');
  });
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('uptime');
    expect(res.body).toHaveProperty('timestamp');
  });
});

describe('GET /api/items', () => {
  it('should return a list of items', async () => {
    const res = await request(app).get('/api/items');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});

describe('GET /api/items/:id', () => {
  it('should return a single item by id', async () => {
    const res = await request(app).get('/api/items/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.data.id).toBe(1);
  });

  it('should return 404 for a non-existent item', async () => {
    const res = await request(app).get('/api/items/999');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Item not found');
  });
});

describe('POST /api/items', () => {
  it('should create a new item', async () => {
    const res = await request(app)
      .post('/api/items')
      .send({ name: 'Test Item' });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.name).toBe('Test Item');
  });

  it('should return 400 if name is missing', async () => {
    const res = await request(app).post('/api/items').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('name is required');
  });
});

describe('DELETE /api/items/:id', () => {
  it('should delete an existing item', async () => {
    const res = await request(app).delete('/api/items/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Item deleted');
  });

  it('should return 404 for a non-existent item', async () => {
    const res = await request(app).delete('/api/items/999');
    expect(res.statusCode).toBe(404);
  });
});
