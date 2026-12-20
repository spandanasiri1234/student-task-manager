require('dotenv').config();
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Task = require('../models/Task');

const TEST_DB = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/student-tasks-test';

beforeAll(async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret';
  await mongoose.connect(TEST_DB);
});

afterEach(async () => {
  await User.deleteMany({});
  await Task.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

const signup = async (email = 'a@test.com') => {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Test User', email, password: '123456' });
  return res.body.token;
};

const authed = (method, url, token) =>
  request(app)[method](url).set('Authorization', `Bearer ${token}`);

describe('Auth', () => {
  test('registers a user and returns a token', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Ravi', email: 'ravi@test.com', password: '123456' });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.password).toBeUndefined();
  });

  test('rejects a duplicate email', async () => {
    await signup('dup@test.com');
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Other', email: 'dup@test.com', password: '123456' });
    expect(res.status).toBe(400);
  });

  test('rejects a short password', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Ravi', email: 'r@test.com', password: '123' });
    expect(res.status).toBe(400);
  });

  test('login with wrong password returns 401', async () => {
    await signup('login@test.com');
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@test.com', password: 'wrongpass' });
    expect(res.status).toBe(401);
  });

  test('login with correct password returns a token', async () => {
    await signup('ok@test.com');
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'ok@test.com', password: '123456' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});

describe('Tasks', () => {
  test('requires a token', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(401);
  });

  test('rejects an invalid token', async () => {
    const res = await authed('get', '/api/tasks', 'not-a-real-token');
    expect(res.status).toBe(401);
  });

  test('creating a task without a title fails', async () => {
    const token = await signup();
    const res = await authed('post', '/api/tasks', token).send({ description: 'no title' });
    expect(res.status).toBe(400);
  });

  test('creates, lists, updates and deletes a task', async () => {
    const token = await signup();

    const created = await authed('post', '/api/tasks', token).send({
      title: 'Maths assignment',
      subject: 'Maths',
      priority: 'high',
    });
    expect(created.status).toBe(201);
    expect(created.body.status).toBe('todo');

    const list = await authed('get', '/api/tasks', token);
    expect(list.body).toHaveLength(1);

    const moved = await authed('put', `/api/tasks/${created.body._id}`, token).send({
      status: 'in-progress',
    });
    expect(moved.status).toBe(200);
    expect(moved.body.status).toBe('in-progress');

    const removed = await authed('delete', `/api/tasks/${created.body._id}`, token);
    expect(removed.status).toBe(200);

    const after = await authed('get', '/api/tasks', token);
    expect(after.body).toHaveLength(0);
  });

  test('rejects an invalid status', async () => {
    const token = await signup();
    const created = await authed('post', '/api/tasks', token).send({ title: 'Lab record' });
    const res = await authed('put', `/api/tasks/${created.body._id}`, token).send({
      status: 'finished',
    });
    expect(res.status).toBe(400);
  });

  test('filters by priority and searches by title', async () => {
    const token = await signup();
    await authed('post', '/api/tasks', token).send({ title: 'Physics lab', priority: 'low' });
    await authed('post', '/api/tasks', token).send({ title: 'Chemistry exam', priority: 'high' });

    const high = await authed('get', '/api/tasks?priority=high', token);
    expect(high.body).toHaveLength(1);
    expect(high.body[0].title).toBe('Chemistry exam');

    const found = await authed('get', '/api/tasks?search=physics', token);
    expect(found.body).toHaveLength(1);
  });

  test("a user cannot edit or delete another user's task", async () => {
    const tokenA = await signup('a@test.com');
    const tokenB = await signup('b@test.com');
    const created = await authed('post', '/api/tasks', tokenA).send({ title: 'Private task' });

    const edit = await authed('put', `/api/tasks/${created.body._id}`, tokenB).send({
      title: 'Hacked',
    });
    expect(edit.status).toBe(404);

    const del = await authed('delete', `/api/tasks/${created.body._id}`, tokenB);
    expect(del.status).toBe(404);

    const listB = await authed('get', '/api/tasks', tokenB);
    expect(listB.body).toHaveLength(0);
  });
});
