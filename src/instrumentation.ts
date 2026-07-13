export async function register() {
  // Skip environment validation during the Next.js build compilation phase
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return;
  }

  // Dynamically load the Zod environment schema helper to validate environment variables
  await import('./lib/env');
}
