export async function register() {
  // Skip environment validation during the Next.js build compilation phase
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return;
  }

  const requiredEnvVars = [
    'MONGODB_URI',
    'JWT_SECRET',
  ];

  const missing = requiredEnvVars.filter((v) => !process.env[v]);

  if (missing.length > 0) {
    const errorMsg =
      `\n======================================================================\n` +
      `🔥 STARTUP ERROR: MISSING REQUIRED ENVIRONMENT VARIABLES!\n\n` +
      `The RentHere application cannot start because the following required\n` +
      `environment variables are not defined in the runtime environment:\n\n` +
      missing.map((v) => `  👉 process.env.${v}`).join('\n') +
      `\n\nSolution:\n` +
      `  - For local development: Define these in your .env.local file.\n` +
      `  - For Render deployment: Add them in the environment settings dashboard.\n` +
      `======================================================================\n`;

    console.error(errorMsg);

    // Throw exception in production environment to prevent startup in a broken state
    if (process.env.NODE_ENV === 'production') {
      throw new Error(`Startup blocked: Missing required environment variables (${missing.join(', ')})`);
    }
  }
}
