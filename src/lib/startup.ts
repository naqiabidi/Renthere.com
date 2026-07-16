import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import boxen from 'boxen';
import ora from 'ora';
import dbConnect from './mongodb';

// Helper to determine environment variable configuration status
function getEnvStatus(value: string | undefined): 'configured' | 'mock' | 'missing' {
  if (!value) return 'missing';
  const val = value.trim();
  if (val === '') return 'missing';

  // Define common default placeholder values
  const placeholders = [
    'your_jwt_secret_here_at_least_32_characters',
    'your_smtp_username',
    'your_smtp_password',
    'your_razorpay_secret_key',
    'your_razorpay_key_id',
    'rzp_test_your_key_id',
    'mock_cloudinary_cloud_name_placeholder',
    'mock_cloudinary_api_key_placeholder',
    'mock_cloudinary_api_secret_placeholder',
    'your_smtp_username',
    'your_smtp_password'
  ];

  if (placeholders.includes(val) || val.includes('placeholder')) {
    return 'missing';
  }

  if (val.startsWith('mock_')) {
    return 'mock';
  }

  return 'configured';
}

// Helper to format service status lines
function formatServiceStatus(name: string, status: 'configured' | 'mock' | 'missing') {
  if (status === 'configured') {
    return `${chalk.green('✅')} ${chalk.bold(name)}`;
  } else if (status === 'mock') {
    return `${chalk.yellow('⚠️')} ${chalk.bold(name)} ${chalk.gray('(Mock Configured)')}`;
  } else {
    return `${chalk.red('❌')} ${chalk.bold(name)} ${chalk.gray('(Not Configured)')}`;
  }
}

// Helper to format environment variable lines
function formatEnvVarStatus(key: string) {
  const status = getEnvStatus(process.env[key]);
  if (status === 'configured') {
    return `${chalk.green('✅')} ${key}`;
  } else if (status === 'mock') {
    return `${chalk.yellow('⚠️')} ${key}`;
  } else {
    return `${chalk.red('❌')} ${key}`;
  }
}

// Helper to scan for API route groups
function getApiRouteGroups(): string[] {
  try {
    const apiPath = path.join(process.cwd(), 'src/app/api');
    if (!fs.existsSync(apiPath)) return [];
    
    return fs.readdirSync(apiPath, { withFileTypes: true })
      .filter(item => item.isDirectory())
      .map(item => `/api/${item.name}`);
  } catch (error) {
    return [];
  }
}

export async function runStartupDashboard(envErrors: string[] = []) {
  // Prevent run if not in Node.js runtime or during build phase
  if (process.env.NODE_ENV !== 'development' || process.env.NEXT_RUNTIME !== 'nodejs') {
    return;
  }

  // Use a global flag to avoid double running during Next.js startup compilation/reload cycles
  if ((global as any).__startupDashboardShown) {
    return;
  }
  (global as any).__startupDashboardShown = true;

  // Clear console for a fresh and clean dashboard experience
  console.clear();

  // Read app metadata from package.json
  let nextVersion = '16.x';
  let nodeVersion = process.version;
  let projectName = 'RentHere';
  let projectVersion = '0.1.0';

  try {
    const pkgPath = path.join(process.cwd(), 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      projectName = pkg.name ? pkg.name.charAt(0).toUpperCase() + pkg.name.slice(1) : 'RentHere';
      projectVersion = pkg.version || '0.1.0';
      if (pkg.dependencies && pkg.dependencies.next) {
        nextVersion = pkg.dependencies.next.replace(/[\^~]/, '');
      }
    }
  } catch (e) {
    // Ignore
  }

  // 1. Startup Banner
  const bannerText = chalk.bold.cyan(`🚀 ${projectName}`);
  const banner = boxen(bannerText, {
    padding: { top: 0, bottom: 0, left: 14, right: 14 },
    borderStyle: 'double',
    borderColor: 'cyan',
    textAlignment: 'center',
    margin: { bottom: 1 }
  });
  console.log(banner);

  // General App Server Info
  const serverUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  console.log(`${chalk.cyan('🌐 Environment :')} Development`);
  console.log(`${chalk.cyan('🌍 URL         :')} ${serverUrl}`);
  console.log(`${chalk.cyan('📦 Next.js     :')} ${nextVersion}`);
  console.log(`${chalk.cyan('🟢 Node        :')} ${nodeVersion}`);
  console.log();

  // 2. Database Connection Check
  console.log(chalk.gray('──────── Database ────────'));
  const spinner = ora({
    text: chalk.blue('Connecting to MongoDB database...'),
    color: 'cyan'
  }).start();

  const startDbTime = performance.now();
  let dbName = '';
  let dbHost = '';
  let dbError: any = null;
  let isDbConnected = false;

  try {
    const db = await dbConnect();
    isDbConnected = true;
    dbName = db.connection.name || 'renthere';
    dbHost = db.connection.host || 'localhost';
    spinner.succeed(chalk.green('MongoDB Connected'));
  } catch (err: any) {
    dbError = err;
    spinner.fail(chalk.red('MongoDB Connection Failed'));
  }

  if (isDbConnected) {
    console.log(`${chalk.cyan('Database :')} ${dbName}`);
    console.log(`${chalk.cyan('Host     :')} ${dbHost}`);
  }
  console.log();

  // 3. Services Configuration Status
  console.log(chalk.gray('──────── Services ────────'));
  
  // Calculate status for each service
  const jwtStatus = getEnvStatus(process.env.JWT_SECRET);
  const mongoStatus = getEnvStatus(process.env.MONGODB_URI);
  
  // Cloudinary: cloud name, api key, api secret
  const hasCloudinary = 
    getEnvStatus(process.env.CLOUDINARY_CLOUD_NAME) !== 'missing' &&
    getEnvStatus(process.env.CLOUDINARY_API_KEY) !== 'missing' &&
    getEnvStatus(process.env.CLOUDINARY_API_SECRET) !== 'missing';
  const isCloudinaryMock = 
    getEnvStatus(process.env.CLOUDINARY_CLOUD_NAME) === 'mock' ||
    getEnvStatus(process.env.CLOUDINARY_API_KEY) === 'mock' ||
    getEnvStatus(process.env.CLOUDINARY_API_SECRET) === 'mock';
  const cloudinaryStatus = !hasCloudinary ? 'missing' : isCloudinaryMock ? 'mock' : 'configured';

  // Razorpay: key id, key secret
  const hasRazorpay = 
    getEnvStatus(process.env.RAZORPAY_KEY_ID) !== 'missing' &&
    getEnvStatus(process.env.RAZORPAY_KEY_SECRET) !== 'missing';
  const isRazorpayMock = 
    getEnvStatus(process.env.RAZORPAY_KEY_ID) === 'mock' ||
    getEnvStatus(process.env.RAZORPAY_KEY_SECRET) === 'mock';
  const razorpayStatus = !hasRazorpay ? 'missing' : isRazorpayMock ? 'mock' : 'configured';

  // SMTP: host, port, user, pass
  const hasSMTP = 
    getEnvStatus(process.env.SMTP_HOST) !== 'missing' &&
    getEnvStatus(process.env.SMTP_USER) !== 'missing' &&
    getEnvStatus(process.env.SMTP_PASS) !== 'missing';
  const isSMTPMock = 
    getEnvStatus(process.env.SMTP_HOST) === 'mock' ||
    getEnvStatus(process.env.SMTP_USER) === 'mock' ||
    getEnvStatus(process.env.SMTP_PASS) === 'mock';
  const smtpStatus = !hasSMTP ? 'missing' : isSMTPMock ? 'mock' : 'configured';

  // Gemini AI
  const geminiStatus = getEnvStatus(process.env.GEMINI_API_KEY);

  // OpenAI
  const openaiStatus = getEnvStatus(process.env.OPENAI_API_KEY);

  // Google OAuth
  const hasGoogle = 
    getEnvStatus(process.env.GOOGLE_CLIENT_ID) !== 'missing' &&
    getEnvStatus(process.env.GOOGLE_CLIENT_SECRET) !== 'missing';
  const isGoogleMock = 
    getEnvStatus(process.env.GOOGLE_CLIENT_ID) === 'mock' ||
    getEnvStatus(process.env.GOOGLE_CLIENT_SECRET) === 'mock';
  const googleStatus = !hasGoogle ? 'missing' : isGoogleMock ? 'mock' : 'configured';

  console.log(formatServiceStatus('JWT', jwtStatus));
  console.log(formatServiceStatus('MongoDB', mongoStatus));
  console.log(formatServiceStatus('Cloudinary', cloudinaryStatus));
  console.log(formatServiceStatus('Razorpay', razorpayStatus));
  console.log(formatServiceStatus('SMTP', smtpStatus));
  console.log(formatServiceStatus('Gemini', geminiStatus));
  console.log(formatServiceStatus('OpenAI', openaiStatus));
  console.log(formatServiceStatus('Google OAuth', googleStatus));
  console.log();

  // 4. Environment variables validation
  console.log(chalk.gray('──────── Environment ────────'));
  console.log(formatEnvVarStatus('MONGODB_URI'));
  console.log(formatEnvVarStatus('JWT_SECRET'));
  console.log(formatEnvVarStatus('CLOUDINARY_API_KEY'));
  console.log(formatEnvVarStatus('SMTP_USER'));
  console.log(formatEnvVarStatus('SMTP_PASS'));
  if (process.env.GEMINI_API_KEY) console.log(formatEnvVarStatus('GEMINI_API_KEY'));
  if (process.env.OPENAI_API_KEY) console.log(formatEnvVarStatus('OPENAI_API_KEY'));
  console.log();

  // 5. System status
  console.log(chalk.gray('──────── System ────────'));
  const osName = process.platform === 'win32' ? 'Windows' : process.platform === 'darwin' ? 'macOS' : 'Linux';
  const memoryUsage = `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`;
  const startupSeconds = process.uptime().toFixed(1);
  const startupMs = Math.round(process.uptime() * 1000);

  console.log(`${chalk.cyan('OS          :')} ${osName}`);
  console.log(`${chalk.cyan('PID         :')} ${process.pid}`);
  console.log(`${chalk.cyan('Memory      :')} ${memoryUsage}`);
  console.log(`${chalk.cyan('Startup     :')} ${startupSeconds} seconds`);
  console.log();

  // 6. API Routes
  console.log(chalk.gray('──────── Routes ────────'));
  const routeGroups = getApiRouteGroups();
  if (routeGroups.length > 0) {
    routeGroups.forEach(route => console.log(chalk.blue(route)));
  } else {
    console.log(chalk.gray('No API route groups found.'));
  }
  console.log();

  // 7. Startup completion time
  console.log(chalk.gray('──────────────────────────────────────────────'));
  console.log(chalk.green(`🚀 Startup completed in ${startupMs} ms`));
  console.log(chalk.gray('──────────────────────────────────────────────'));
  console.log();

  // 8. Error reporting and exit if env errors exist
  if (envErrors.length > 0) {
    console.log(chalk.bold.red('❌ Missing Environment Variables'));
    envErrors.forEach(err => {
      console.log(chalk.red(`  - ${err}`));
    });
    console.log();
    process.exit(1);
  }

  if (dbError) {
    console.log(chalk.bold.red('❌ MongoDB Connection Failed'));
    console.log(chalk.red(`Reason: ${dbError.message || dbError}`));
    console.log();
  }
}
