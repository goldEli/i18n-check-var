// Common utilities

export function isValidJson(str) {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}

export function isString(value) {
  return typeof value === 'string';
}