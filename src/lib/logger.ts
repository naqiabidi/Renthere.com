import chalk from 'chalk';

export const logger = {
  info: (message: string) => {
    console.log(`${chalk.blue('ℹ')} ${message}`);
  },
  success: (message: string) => {
    console.log(`${chalk.green('✅')} ${message}`);
  },
  warn: (message: string) => {
    console.log(`${chalk.yellow('⚠️')} ${message}`);
  },
  error: (message: string, error?: any) => {
    console.error(`${chalk.red('❌')} ${message}`);
    if (error) {
      console.error(error);
    }
  },
  debug: (message: string) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`${chalk.gray('🔍')} ${chalk.gray(message)}`);
    }
  },
  divider: (title?: string) => {
    if (title) {
      const pad = Math.max(0, Math.floor((40 - title.length) / 2));
      const line = '─'.repeat(pad);
      console.log(chalk.gray(`${line} ${title} ${line}`));
    } else {
      console.log(chalk.gray('─'.repeat(50)));
    }
  }
};

export default logger;
