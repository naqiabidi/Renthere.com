import { z } from 'zod';

const envSchema = z.object({
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters long'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  JWT_EXPIRE: z.string().default('7d'),
  NEXTAUTH_SECRET: z.string().optional(),
  NEXTAUTH_URL: z.string().default('http://localhost:3000'),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().default('noreply@renthere.com'),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
});

// Safe validation bypass during next build compilation phase where secrets are unavailable
const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';

let parsedEnv: z.infer<typeof envSchema>;
const envErrors: string[] = [];

if (isBuildPhase) {
  // Use mock config parameters during compilation to avoid build crashes
  parsedEnv = {
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/build_mock',
    JWT_SECRET: process.env.JWT_SECRET || 'build_mock_secret_key_at_least_32_characters_long',
    NODE_ENV: 'production',
    JWT_EXPIRE: '7d',
    NEXTAUTH_URL: 'http://localhost:3000',
    SMTP_PORT: 587,
    SMTP_FROM: 'noreply@renthere.com',
  } as any;
} else {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const errorDetails = result.error.issues;
    envErrors.push(...errorDetails.map(err => err.path.join('.')).filter(Boolean));

    if (process.env.NODE_ENV !== 'development') {
      console.error('❌ Environment validation failed:');
      const formattedErrors = result.error.format();
      console.error(JSON.stringify(formattedErrors, null, 2));
      throw new Error(`Invalid environment configuration: ${JSON.stringify(formattedErrors._errors)}`);
    }
    
    // Fallback/Mock to prevent crashing in development mode before startup dashboard runs
    parsedEnv = process.env as any;
  } else {
    parsedEnv = result.data;
  }
}

export const env = parsedEnv;
export { envErrors };
export default env;
export type EnvType = z.infer<typeof envSchema>;
