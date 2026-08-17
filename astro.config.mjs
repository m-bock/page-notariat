// @ts-check
import { defineConfig } from 'astro/config';

// Project Pages: https://m-bock.github.io/page-notariat/
// For a custom domain later, set site to that domain and base to '/'.
export default defineConfig({
  site: 'https://m-bock.github.io',
  base: '/page-notariat/',
  trailingSlash: 'never',
  security: {
    // Emits a <meta http-equiv="content-security-policy"> with hashes for the
    // inline scripts/styles Astro generates.
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src https://fonts.bunny.net",
        "connect-src https://api.web3forms.com",
        "form-action https://api.web3forms.com",
        "base-uri 'self'",
        "frame-ancestors 'none'",
      ],
      styleDirective: {
        resources: ["'self'", 'https://fonts.bunny.net'],
      },
      scriptDirective: {
        resources: ["'self'"],
      },
    },
  },
});
