/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/dist/'],

  // Chỉ tính coverage cho code trong src/app, bỏ qua file khởi động/cấu hình
  collectCoverageFrom: [
    'src/app/**/*.ts',
    '!src/app/app.config.ts',
    '!src/app/app.routes.ts',
    '!src/app/**/*.routes.ts'
  ],
  coverageReporters: ['text', 'lcov', 'cobertura'],

  // Coverage dưới 85% → lệnh test FAIL → CI chặn merge
  coverageThreshold: {
    global: {
      statements: 85,
      branches: 85,
      functions: 85,
      lines: 85
    }
  }
};