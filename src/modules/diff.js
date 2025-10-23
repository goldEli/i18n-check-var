import { isString } from '../utils/index.js';
import { extractPlaceholders } from './placeholders.js';

/**
 * Compares two locale objects to find differences in keys and placeholders
 * @param {Object} baseObj - The base locale object
 * @param {Object} targetObj - The target locale object to compare against base
 * @param {string} regexPattern - The regex pattern for placeholder extraction
 * @returns {Object} Differences between the two locale objects
 */
export function compareLocales(baseObj, targetObj, regexPattern = '/{\\s*([A-Za-z0-9_.]+)\\s*}/g') {
  const result = {
    missingKeys: [],
    nonStringValues: [],
    missingPlaceholders: {},
    extraPlaceholders: {},
    passed: true // Will be set to false if any issues are found
  };

  // Check for missing keys in target compared to base
  for (const key in baseObj) {
    if (baseObj.hasOwnProperty(key)) {
      if (!(key in targetObj)) {
        result.missingKeys.push(key);
        result.passed = false;
      }
    }
  }

  // Check all keys in target for differences
  for (const key in targetObj) {
    if (targetObj.hasOwnProperty(key)) {
      const targetValue = targetObj[key];
      const baseValue = baseObj[key];

      // Check if both values are strings
      if (!isString(targetValue)) {
        result.nonStringValues.push(key);
        result.passed = false;
      }

      if (isString(baseValue) && isString(targetValue)) {
        // Extract placeholders from both values
        const basePlaceholders = extractPlaceholders(baseValue, regexPattern);
        const targetPlaceholders = extractPlaceholders(targetValue, regexPattern);

        // Find missing and extra placeholders
        const missingInTarget = basePlaceholders.filter(placeholder => 
          !targetPlaceholders.includes(placeholder)
        );
        
        const extraInTarget = targetPlaceholders.filter(placeholder => 
          !basePlaceholders.includes(placeholder)
        );

        if (missingInTarget.length > 0) {
          result.missingPlaceholders[key] = missingInTarget;
          result.passed = false;
        }

        if (extraInTarget.length > 0) {
          result.extraPlaceholders[key] = extraInTarget;
          result.passed = false;
        }
      }
    }
  }

  return result;
}