import fg from 'fast-glob';
import path from 'path';

/**
 * Scans a directory for JSON files, non-recursively
 * @param {string} dirPath - Directory path to scan
 * @param {string[]} ignorePatterns - Array of glob patterns to ignore
 * @returns {Promise<string[]>} Array of JSON file paths
 */
export async function scanDirectory(dirPath, ignorePatterns = []) {
  // Create the glob pattern for JSON files in the specific directory (non-recursive)
  const pattern = '*.json';
  
  // Add ignore patterns
  const options = {
    dot: false,          // Don't match files starting with '.'
    ignore: ignorePatterns,
    onlyFiles: true,     // Only match files, not directories
    cwd: dirPath         // Set working directory to the target directory
  };
  
  // Find all JSON files in the directory (non-recursive)
  const files = await fg([pattern], options);
  // Convert to absolute paths
  return files.map(file => path.join(dirPath, file));
}