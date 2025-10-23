import { generateReport, writeReport } from '../../src/modules/reporter.js';

// For ES modules, the jest.mock needs to be at the top level
// Using manual mocks
jest.mock('fs/promises', () => ({
  writeFile: jest.fn()
}));

import { writeFile } from 'fs/promises';

describe('Reporter Module', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should generate a proper report structure', () => {
    const base = 'en.json';
    const dir = './locales';
    const scannedFiles = ['es.json', 'fr.json'];
    const totalBaseKeys = 10;
    const files = [
      { targetFilePath: 'es.json', passed: true },
      { targetFilePath: 'fr.json', passed: false }
    ];
    const passed = false;

    const report = generateReport(base, dir, scannedFiles, totalBaseKeys, files, passed);

    expect(report).toEqual({
      base: 'en.json',
      dir: './locales',
      scannedFiles: ['es.json', 'fr.json'],
      totalBaseKeys: 10,
      files: [
        { targetFilePath: 'es.json', passed: true },
        { targetFilePath: 'fr.json', passed: false }
      ],
      passed: false
    });
  });

  test('should write report to file correctly', async () => {
    const report = { test: 'data' };
    const filePath = 'output.json';
    
    writeFile.mockResolvedValue();

    await writeReport(report, filePath);

    expect(writeFile).toHaveBeenCalledWith(filePath, JSON.stringify(report, null, 2));
  });

  test('should throw error when unable to write report', async () => {
    const report = { test: 'data' };
    const filePath = 'output.json';
    
    writeFile.mockRejectedValue(new Error('Permission denied'));

    await expect(writeReport(report, filePath)).rejects.toThrow('Failed to write report to output.json: Permission denied');
  });
});