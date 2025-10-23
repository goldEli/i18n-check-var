import { compareLocales } from '../../src/modules/diff.js';

describe('Diff Module', () => {
  test('should detect missing keys in target', () => {
    const base = { key1: 'value1', key2: 'value2' };
    const target = { key1: 'value1' };
    
    const result = compareLocales(base, target);
    expect(result.missingKeys).toContain('key2');
    expect(result.passed).toBe(false);
  });

  test('should detect non-string values in target', () => {
    const base = { key1: 'string value' };
    const target = { key1: 123 };
    
    const result = compareLocales(base, target);
    expect(result.nonStringValues).toContain('key1');
    expect(result.passed).toBe(false);
  });

  test('should detect missing placeholders in target', () => {
    const base = { greeting: 'Hello {name}' };
    const target = { greeting: 'Hello user' };
    
    const result = compareLocales(base, target);
    expect(result.missingPlaceholders.greeting).toContain('name');
    expect(result.passed).toBe(false);
  });

  test('should detect extra placeholders in target', () => {
    const base = { greeting: 'Hello {name}' };
    const target = { greeting: 'Hello {name} and {title}' };
    
    const result = compareLocales(base, target);
    expect(result.extraPlaceholders.greeting).toContain('title');
    expect(result.passed).toBe(false);
  });

  test('should pass when no differences exist', () => {
    const base = { greeting: 'Hello {name}', farewell: 'Goodbye' };
    const target = { greeting: 'Hello {name}', farewell: 'Goodbye' };
    
    const result = compareLocales(base, target);
    expect(result.passed).toBe(true);
  });
});