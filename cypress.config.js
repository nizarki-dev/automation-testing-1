const { defineConfig } = require('cypress')

module.exports = defineConfig({
  reporter: 'mochawesome',
  
  reporterOptions: {
    reportDir: 'mochawesome-report',
    overwrite: false,
    html: false,
    json: true
  },

  e2e: {
    setupNodeEvents(on, config) {
      return config
    },

    baseUrl: 'https://www.demoblaze.com'
  }
})
