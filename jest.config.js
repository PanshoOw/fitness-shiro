export default {
  testEnvironment: 'jest-fixed-jsdom',

  extensionsToTreatAsEsm: ['.jsx'],

  transform: {
    '^.+\\.[jt]sx?$': [
      'babel-jest',
      {
        presets: [
          [
            '@babel/preset-env',
            {
              targets: { node: 'current' },
              modules: false
            }
          ],
          [
            '@babel/preset-react',
            {
              runtime: 'automatic'
            }
          ]
        ]
      }
    ]
  },

  setupFilesAfterEnv: [
    '<rootDir>/tests/setup.js'
  ],

  testMatch: [
    '<rootDir>/tests/**/*.test.{js,jsx}'
  ],

  moduleNameMapper: {
    '\\.css$': '<rootDir>/tests/styleMock.js'
  },

  collectCoverageFrom: [
    'src/**/*.{js,jsx}'
  ],

  coverageProvider: 'v8',

  coverageDirectory: '<rootDir>/coverage',

  coverageReporters: [
    'text',
    'text-summary',
    'html',
    'json-summary',
    'lcov'
  ],

    coverageThreshold: {
    global: {
      statements: 90,
      branches: 90,
      functions: 90,
      lines: 90
    }
  },

  clearMocks: true
}