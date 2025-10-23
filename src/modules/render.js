import chalk from 'chalk';

/**
 * Renders the comparison results in a colorized format
 * @param {Object} scanResult - The result of comparing a target file with the base file
 * @param {string} targetFilePath - Path of the target file being compared
 * @returns {string} Formatted output string
 */
export function renderResults(scanResult, targetFilePath) {
  let output = `\n🔍 Comparing base with ${targetFilePath}:\n`;

  // Render missing keys
  if (scanResult.missingKeys && scanResult.missingKeys.length > 0) {
    output += chalk.yellow(`  - Missing keys: [${scanResult.missingKeys.join(', ')}]\n`);
  } else {
    output += chalk.green('  - Missing keys: []\n');
  }

  // Render non-string values
  if (scanResult.nonStringValues && scanResult.nonStringValues.length > 0) {
    output += chalk.red(`  - Non-string values: [${scanResult.nonStringValues.join(', ')}]\n`);
  } else {
    output += chalk.green('  - Non-string values: []\n');
  }

  // Render placeholder issues
  let hasPlaceholderIssues = false;
  
  if (scanResult.missingPlaceholders) {
    for (const [key, placeholders] of Object.entries(scanResult.missingPlaceholders)) {
      if (placeholders.length > 0) {
        hasPlaceholderIssues = true;
        output += chalk.yellow(`  - Key "${key}" missing placeholders: [${placeholders.join(', ')}]\n`);
      }
    }
  }
  
  if (scanResult.extraPlaceholders) {
    for (const [key, placeholders] of Object.entries(scanResult.extraPlaceholders)) {
      if (placeholders.length > 0) {
        hasPlaceholderIssues = true;
        output += chalk.red(`  - Key "${key}" extra placeholders: [${placeholders.join(', ')}]\n`);
      }
    }
  }

  if (!hasPlaceholderIssues) {
    output += chalk.green('  - Placeholder issues: None\n');
  }

  // Render summary
  if (scanResult.passed) {
    output += chalk.green('  ✅ File passed validation\n');
  } else {
    output += chalk.red('  ❌ File failed validation\n');
  }

  return output;
}

/**
 * Renders the summary results for all files
 * @param {Object} report - The full scan report
 * @returns {string} Summary output string
 */
export function renderSummary(report) {
  let output = `\n📊 Summary:\n`;
  output += `  - Base file: ${report.base}\n`;
  output += `  - Scanned directory: ${report.dir}\n`;
  output += `  - Files scanned: ${report.scannedFiles.length}\n`;
  output += `  - Total base keys: ${report.totalBaseKeys}\n`;
  
  const failedFiles = report.files.filter(file => !file.passed).length;
  const passedFiles = report.files.length - failedFiles;
  
  if (report.passed) {
    output += chalk.green(`  - Overall result: All ${report.files.length} files passed validation\n`);
  } else {
    output += chalk.red(`  - Overall result: ${passedFiles} of ${report.files.length} files passed validation\n`);
  }

  return output;
}