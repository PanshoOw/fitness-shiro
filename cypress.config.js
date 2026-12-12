import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: false,
    testIsolation: true
  },

  viewportWidth: 1280,
  viewportHeight: 720,

  defaultCommandTimeout: 8000,

  screenshotOnRunFailure: true,
  video: false
})