const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://restful-booker.herokuapp.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    env: {
      requestMode: true,
      AUTH_URL : '/auth',
      USER_NAME: "admin",
      PASSWORD : "password123",

      BOOKING_URL : '/booking',
    }
  },
});
