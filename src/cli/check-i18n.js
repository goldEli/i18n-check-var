import { scanDirectory } from '../modules/scanner.js';
import { loadJsonFile } from '../modules/loader.js';
import { flattenObject } from '../modules/flatten.js';
import { compareLocales } from '../modules/diff.js';
import { renderResults, renderSummary } from '../modules/render.js';
import { generateReport, writeReport } from '../modules/reporter.js';

export async function checkI18n(options) {
  const { dir, base, report, placeholderRegex, ignore, strict, silent } = options;

  // Parse ignore patterns if provided
  const ignorePatterns = ignore ? ignore.split(',').map(pattern => pattern.trim()).filter(Boolean) : [];

  // Load base file
  const basePath = base.startsWith('/') ? base : `${dir}/${base}`;
  const baseContent = await loadJsonFile(basePath);
  const flattenedBase = flattenObject(baseContent);
  const totalBaseKeys = Object.keys(flattenedBase).length;

  // Scan directory for JSON files
  const allFiles = await scanDirectory(dir, ignorePatterns);
  
  // Filter out the base file from the target files
  const targetFiles = allFiles.filter(file => !file.endsWith(`/${base}`) && !file.endsWith(base));

  // Process each target file
  const scanResults = [];
  let allPassed = true;

  for (const filePath of targetFiles) {
    try {
      const targetContent = await loadJsonFile(filePath);
      const flattenedTarget = flattenObject(targetContent);
      
      const comparisonResult = compareLocales(
        flattenedBase, 
        flattenedTarget, 
        placeholderRegex
      );
      
      // Create scan result object
      const scanResult = {
        targetFilePath: filePath,
        missingKeys: comparisonResult.missingKeys,
        nonStringValues: comparisonResult.nonStringValues,
        missingPlaceholders: comparisonResult.missingPlaceholders,
        extraPlaceholders: comparisonResult.extraPlaceholders,
        passed: comparisonResult.passed
      };
      
      scanResults.push(scanResult);
      
      // Update overall status
      if (!comparisonResult.passed) {
        allPassed = false;
      }
      
      // Output results if not silent
      if (!silent) {
        console.log(renderResults(scanResult, filePath));
      }
    } catch (error) {
      console.error(`Error processing file ${filePath}: ${error.message}`);
      allPassed = false;
      // Add error result
      scanResults.push({
        targetFilePath: filePath,
        missingKeys: [],
        nonStringValues: [],
        missingPlaceholders: {},
        extraPlaceholders: {},
        passed: false,
        error: error.message
      });
    }
  }

  // Generate overall report
  const reportData = generateReport(
    basePath,
    dir,
    targetFiles,
    totalBaseKeys,
    scanResults,
    allPassed
  );

  // Output summary if not silent
  if (!silent) {
    console.log(renderSummary(reportData));
  }

  // Write JSON report if specified
  if (report) {
    await writeReport(reportData, report);
  }

  // Exit with appropriate code
  if (strict && !allPassed) {
    process.exit(1);
  } else if (!allPassed && !strict) {
    // For non-strict mode, we don't exit with error if there are differences
  }
  
  // Exit with success if everything passed
  if (allPassed) {
    process.exit(0);
  }
}