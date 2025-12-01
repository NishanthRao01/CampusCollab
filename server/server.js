import http from 'http';
import app from './app.js';
import env from './config/env.js';
import { connectDB } from './config/db.js';

const PORT = env.port;

const startServer = async () => {
  await connectDB();
  const server = http.createServer(app);
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

