/**
 * Extracts placeholder variables from a string using a regex pattern
 * @param {string} str - The string to extract placeholders from
 * @param {string} regexPattern - The regex pattern to use for extraction (default: /{\s*([A-Za-z0-9_.]+)\s*}/g)
 * @returns {string[]} Array of unique placeholder names
 */
export function extractPlaceholders(str, regexPattern = '/{\\s*([A-Za-z0-9_.]+)\\s*}/g') {
  if (typeof str !== 'string') {
    return [];
  }

  try {
    // Different handling for string pattern vs regex object
    let regex;
    if (typeof regexPattern === 'string') {
      // Remove leading/trailing slashes and flags to get the pattern
      const pattern = regexPattern.replace(/^\/|\/[gimuy]*$/g, '');
      const flags = (regexPattern.match(/\/([gimuy]*)$/) || ['', 'g'])[1] || 'g';
      
      // Create the regex with the extracted pattern and flags
      regex = new RegExp(pattern, flags);
    } else {
      // If it's already a regex object, use it directly
      regex = regexPattern;
    }

    // Extract placeholder names (captured group 1)
    const matches = [...str.matchAll(regex)];
    const placeholders = matches.map(match => match[1]).filter(Boolean).map(p => p.trim());

    // Return unique placeholders
    return [...new Set(placeholders)];
  } catch (error) {
    // Return empty array if regex is invalid
    return [];
  }
}