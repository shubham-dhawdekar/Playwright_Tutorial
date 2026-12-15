/**
 * CONCEPT: Environment config (dev / qa / prod)
 * ---------------------------------------------
 * WHY?
 * - Same tests, different base URLs and users per environment.
 * - Never hardcode QA passwords in page objects.
 *
 * HOW:
 * - Set TEST_ENV=qa (or dev/prod) before running.
 * - Defaults to demo if not set.
 */

 // Read environment name from process env, default "demo"
const envName = process.env.TEST_ENV || 'demo';

 // Map of environments → settings
const environments = {
  demo: {
    name: 'demo',
    baseURL: 'https://demo.playwright.dev',
  },
  qa: {
    name: 'qa',
    // Example only — replace with your real QA URL at work
    baseURL: 'https://demo.playwright.dev',
  },
  prod: {
    name: 'prod',
    baseURL: 'https://demo.playwright.dev',
  },
};

 // Pick the active env object (fallback to demo if unknown name)
const currentEnv = environments[envName] || environments.demo;

module.exports = { envName, currentEnv, environments };
