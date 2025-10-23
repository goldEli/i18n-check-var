import fs from 'fs/promises';

/**
 * Loads a JSON file and strips the BOM if present
 * @param {string} filePath - Path to the JSON file
 * @returns {Promise<Object>} Parsed JSON object
 */
export async function loadJsonFile(filePath) {
  try {
    let content = await fs.readFile(filePath, 'utf8');
    
    // Strip BOM if present (Byte Order Mark: \uFEFF)
    if (content.charCodeAt(0) === 0xFEFF) {
      content = content.slice(1);
    }
    
    return JSON.parse(content);
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON in file ${filePath}: ${error.message}`);
    }
    throw error;
  }
}