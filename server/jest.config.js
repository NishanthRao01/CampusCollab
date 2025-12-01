export default {
  testEnvironment: 'node',
  verbose: true,
  setupFiles: ['dotenv/config'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['**/tests/**/*.test.js'],
  transform: {},
  collectCoverageFrom: ['**/*.js', '!server.js', '!app.js', '!config/**', '!uploads/**'],
};

