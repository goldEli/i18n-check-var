import { extractPlaceholders } from '../../src/modules/placeholders.js';

describe('Placeholders Module - Custom Patterns', () => {
  test('should extract placeholders with custom %name% pattern', () => {
    const str = 'Hello %name%, you have %count% messages';
    const placeholders = extractPlaceholders(str, /%([A-Za-z0-9_.]+)%/g);
    expect(placeholders).toEqual(['name', 'count']);
  });

  test('should extract placeholders with {{name}} pattern', () => {
    const str = 'Welcome {{firstName}} {{lastName}}';
    const placeholders = extractPlaceholders(str, /\{\{([A-Za-z0-9_.]+)\}\}/g);
    expect(placeholders).toEqual(['firstName', 'lastName']);
  });

  test('should extract placeholders with custom [name] pattern', () => {
    const str = 'Greetings [user] and [title]';
    const placeholders = extractPlaceholders(str, /\[([A-Za-z0-9_.]+)\]/g);
    expect(placeholders).toEqual(['user', 'title']);
  });

  test('should handle invalid regex patterns gracefully', () => {
    const str = 'Any string';
    const placeholders = extractPlaceholders(str, 'invalid[pattern[');
    // Should not crash and return empty array for invalid regex
    expect(placeholders).toEqual([]);
  });
});