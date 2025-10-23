// Mock fast-glob
jest.mock('fast-glob', () => ({
  __esModule: true,
  default: jest.fn()
}));

// Mock path module
jest.mock('path', () => ({
  join: jest.fn((dir, file) => `${dir}/${file}`)
}));

import fg from 'fast-glob';
import { join } from 'path';
import { scanDirectory } from '../../src/modules/scanner.js';

describe('Scanner Module - Ignore Patterns', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    join.mockImplementation((dir, file) => `${dir}/${file}`);
  });

  test('should apply single ignore pattern correctly', async () => {
    fg.mockResolvedValue(['file1.json', 'file2.json']);
    
    await scanDirectory('/path', ['test*.json']);
    
    expect(fg).toHaveBeenCalledWith(['*.json'], {
      dot: false,
      ignore: ['test*.json'],
      onlyFiles: true,
      cwd: '/path'
    });
    
    expect(join).toHaveBeenCalledTimes(2);
  });

  test('should apply multiple ignore patterns correctly', async () => {
    fg.mockResolvedValue(['file1.json', 'file2.json']);
    
    await scanDirectory('/path', ['test*.json', '*.backup']);
    
    expect(fg).toHaveBeenCalledWith(['*.json'], {
      dot: false,
      ignore: ['test*.json', '*.backup'],
      onlyFiles: true,
      cwd: '/path'
    });
  });

  test('should work with no ignore patterns', async () => {
    fg.mockResolvedValue(['file1.json', 'file2.json']);
    
    await scanDirectory('/path', []);
    
    expect(fg).toHaveBeenCalledWith(['*.json'], {
      dot: false,
      ignore: [],
      onlyFiles: true,
      cwd: '/path'
    });
  });
});