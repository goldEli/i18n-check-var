import fs from 'fs/promises';

/**
 * Generates a JSON report of the scan results
 * @param {string} base - Path to the base locale file
 * @param {string} dir - Directory that was scanned
 * @param {string[]} scannedFiles - List of all JSON files that were scanned
 * @param {number} totalBaseKeys - Total number of keys in the base file
 * @param {Array} files - Array of individual scan results for each target file
 * @param {boolean} passed - Whether the overall scan passed
 * @returns {Object} The report object
 */
export function generateReport(base, dir, scannedFiles, totalBaseKeys, files, passed) {
  return {
    base,
    dir,
    scannedFiles,
    totalBaseKeys,
    files,
    passed
  };
}

/**
 * Writes the report to a file
 * @param {Object} report - The report object to write
 * @param {string} filePath - Path to the output file
 */
export async function writeReport(report, filePath) {
  try {
    await fs.writeFile(filePath, JSON.stringify(report, null, 2));
  } catch (error) {
    throw new Error(`Failed to write report to ${filePath}: ${error.message}`);
  }
}