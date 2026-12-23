import {defineConfig} from 'cypress'

export default defineConfig({
    reporter: 'cypress-multi-reporters',
    reporterOptions: {
        configFile: 'reporter-config.json'
    },
    screenshotsFolder: './results/screenshots',
    video: true,
    videosFolder: './results/videos',
    viewportWidth: 1366,
    viewportHeight: 768,
    watchForFileChanges: false,
    e2e: {
        setupNodeEvents(on, config) {
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            return require('./cypress/plugins/index.js')(on, config)
        },
        excludeSpecPattern: '*.ignore.ts',
        // A cold visit of /jahia/administration waits until app-shell has loaded every UI extension, which can take longer than the 4 s default.
        defaultCommandTimeout: 15000,
        baseUrl: 'http://localhost:8080'
    },
    env: {}
})
