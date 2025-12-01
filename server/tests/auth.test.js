import request from 'supertest';
import app from '../app.js';
import User from '../models/User.js';

describe('Auth routes', () => {
  const userPayload = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'Password123!',
  };

  it('registers a user', async () => {
    const res = await request(app).post('/api/auth/register').send(userPayload);
    expect(res.status).toBe(201);
    expect(res.body.data.user.email).toBe(userPayload.email.toLowerCase());
  });

  it('logs in existing user', async () => {
    await User.create(userPayload);
    const res = await request(app).post('/api/auth/login').send({
      email: userPayload.email,
      password: userPayload.password,
    });
    expect(res.status).toBe(200);
    expect(res.headers['set-cookie']).toBeDefined();
  });
});

