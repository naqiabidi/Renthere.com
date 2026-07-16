export async function register() {
  // Skip environment validation during the Next.js build compilation phase
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return;
  }

  // Dynamically load the Zod environment schema helper to validate environment variables
  const { envErrors } = await import('./lib/env');

  // Display the startup dashboard only in development mode on the Node.js runtime
  if (process.env.NODE_ENV === 'development' && process.env.NEXT_RUNTIME === 'nodejs') {
    const { runStartupDashboard } = await import('./lib/startup');
    await runStartupDashboard(envErrors);
  }
}
