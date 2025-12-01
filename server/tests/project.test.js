import request from 'supertest';
import app from '../app.js';

const registerAndLogin = async () => {
  const payload = {
    name: 'Project Owner',
    email: `owner${Date.now()}@test.com`,
    password: 'Password123!',
    university: 'Test University',
  };
  const res = await request(app).post('/api/auth/register').send(payload);
  return { cookie: res.headers['set-cookie'], payload };
};

describe('Project routes', () => {
  it('creates a project for authenticated user', async () => {
    const { cookie } = await registerAndLogin();
    const res = await request(app)
      .post('/api/projects')
      .set('Cookie', cookie)
      .field('title', 'My Project')
      .field('summary', 'Summary text')
      .field('tags', 'test,react')
      .field('techStack', 'React,Node');
    expect(res.status).toBe(201);
    expect(res.body.data.project.title).toBe('My Project');
  });

  it('lists projects publicly', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

