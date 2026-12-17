
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    fullyParallel: false,

    workers: 2,

    reporter: 'html',

    timeout: 60000,

    expect: {
        timeout: 5000
    },

    use: {
        baseURL: 'https://www.myntra.com',

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure'
    }

});
