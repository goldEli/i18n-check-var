import { flattenObject } from '../../src/modules/flatten.js';

describe('Flatten Module', () => {
  test('should flatten a nested object correctly', () => {
    const nestedObj = {
      level1: {
        level2: {
          value: 'test'
        },
        another: 'value'
      },
      topLevel: 'data'
    };
    
    const expected = {
      'level1.level2.value': 'test',
      'level1.another': 'value',
      'topLevel': 'data'
    };
    
    expect(flattenObject(nestedObj)).toEqual(expected);
  });

  test('should handle empty object', () => {
    expect(flattenObject({})).toEqual({});
  });

  test('should handle object with no nesting', () => {
    const obj = { a: 1, b: 'test' };
    expect(flattenObject(obj)).toEqual(obj);
  });
});