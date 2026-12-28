const app = require('../src/app');

let server;

beforeAll((done) => {
  server = app.listen(0, done);
});

afterAll((done) => {
  server.close(done);
});

test('GET / returns a greeting', async () => {
  const res = await fetch(`http://localhost:${server.address().port}/`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ message: 'Hello, World' });
});
