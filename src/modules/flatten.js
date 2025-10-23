/**
 * Flattens a nested object using dot notation for keys
 * @param {Object} obj - The object to flatten
 * @param {string} prefix - Prefix for the keys (used for recursion)
 * @param {Object} result - Result object (used for recursion)
 * @returns {Object} Flattened object with dot notation keys
 */
export function flattenObject(obj, prefix = '', result = {}) {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = prefix ? `${prefix}.${key}` : key;
      const value = obj[key];

      if (value && typeof value === 'object' && !Array.isArray(value)) {
        flattenObject(value, newKey, result);
      } else {
        result[newKey] = value;
      }
    }
  }
  return result;
}