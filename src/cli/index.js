#!/usr/bin/env node

import { program } from 'commander';
import { checkI18n } from './check-i18n.js';

// Set up the CLI program
program
  .name('i18n-check-var')
  .description('CLI tool to validate internationalization files for consistent placeholder variables')
  .version('1.0.0')
  .requiredOption('--dir <dir>', 'directory containing JSON locale files to scan')
  .requiredOption('--base <base>', 'base locale file to use as reference')
  .option('--report <file>', 'output JSON report to specified file')
  .option('--placeholder-regex <pattern>', 'custom regex pattern for placeholder extraction', '/{\\s*([A-Za-z0-9_.]+)\\s*}/g')
  .option('--ignore <patterns>', 'comma-separated list of glob patterns to ignore')
  .option('--strict', 'exit with code 1 if any issues are found')
  .option('--silent', 'suppress human-readable output')
  .action(async (options) => {
    try {
      await checkI18n(options);
    } catch (error) {
      console.error('Error:', error.message);
      process.exit(2);
    }
  });

program.parse();