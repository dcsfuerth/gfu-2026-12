import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright-Konfiguration für die Bücherverwaltung (Angular 22)
 *
 * - webServer: startet bei Bedarf `npm start` (ng serve) und wartet auf Port 4200
 * - baseURL:   erlaubt relative Pfade, z. B. page.goto('/books')
 * - Die Tests mocken den json-server (Port 3000) per page.route() – kein Backend nötig
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'], // test.only in CI verbieten
  retries: process.env['CI'] ? 2 : 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{
    name: 'chromium', use: { ...devices['Desktop Chrome'] },
  }, {
    name: 'webkit', use: { ...devices['Desktop Safari'] },
  }],
  webServer: {
    command: 'npm start', // ng serve
    url: 'http://localhost:4200',
    reuseExistingServer: !process.env['CI'],
    timeout: 120_000,
  },
});
