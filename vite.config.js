import { defineConfig } from 'vitest/config';
export default defineConfig({ base: '/flashcards-web/', test: { environment: 'jsdom', include: ['tests/**/*.test.js'], exclude: ['tests/e2e/**'] } });
