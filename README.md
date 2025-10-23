# i18n-check-var

A CLI tool to validate internationalization files for consistent placeholder variables across different locale files.

## Purpose

This tool compares JSON locale files to ensure that all placeholder variables are consistent across different language files. It uses a base locale file as reference and identifies any discrepancies in placeholder variables, missing keys, and non-string values in target files.

## Installation

```bash
npm install -g i18n-check-var
```

Or run without installation:

```bash
npx i18n-check-var --dir ./locales --base en.json
```

## Usage

```bash
i18n-check-var --dir <directory> --base <base-file> [options]
```

### Required Options

- `--dir <directory>`: Directory containing JSON locale files to scan (non-recursive)
- `--base <file>`: Base locale file to use as reference (e.g., en.json)

### Optional Options

- `--report <file>`: Output JSON report to specified file
- `--placeholder-regex <pattern>`: Custom regex pattern for placeholder extraction (default: `/{\s*([A-Za-z0-9_.]+)\s*}/g`)
- `--ignore <patterns>`: Comma-separated list of glob patterns to ignore (e.g., `"**/test*,**/*template*"` )
- `--strict`: Exit with code 1 if any issues are found
- `--silent`: Suppress human-readable output (still outputs JSON report if specified)

## Examples

### Basic Usage
```bash
# Compare all JSON files in ./locales against en.json
i18n-check-var --dir ./locales --base en.json
```

### With JSON Report
```bash
# Generate a JSON report for CI/CD integration
i18n-check-var --dir ./locales --base en.json --report results.json
```

### Custom Placeholder Pattern
```bash
# Use custom placeholder format like %name% instead of {name}
i18n-check-var --dir ./locales --base en.json --placeholder-regex "/%([A-Za-z0-9_.]+)%/g"
```

### With Ignore Patterns
```bash
# Ignore test and backup files
i18n-check-var --dir ./locales --base en.json --ignore "**/test*,*.backup"
```

### CI/CD Integration
```bash
# Strict mode for CI - exits with code 1 if issues found
i18n-check-var --dir ./locales --base en.json --strict

# Silent mode with report
i18n-check-var --dir ./locales --base en.json --report results.json --silent
```

## Exit Codes

- `0`: Success (no issues found or strict mode not enabled)
- `1`: Validation issues found (only when using `--strict` flag)
- `2`: Runtime errors (invalid arguments, missing files, etc.)

## Features

- **Non-recursive scanning**: Scans only the specified directory level, not subdirectories
- **Customizable placeholder patterns**: Supports different placeholder formats via regex
- **JSON report generation**: Structured output for CI/CD integration
- **File exclusion**: Ignore patterns to exclude specific files from scanning
- **Colorized output**: Visual feedback in terminal
- **BOM handling**: Properly handles files with Byte Order Mark
- **Comprehensive validation**: Checks for missing keys, non-string values, and placeholder mismatches

## Development

To run tests:

```bash
npm test
```

To run with watch mode:

```bash
npm run test:watch
```

To lint the code:

```bash
npm run lint
```

To format the code:

```bash
npm run format
```

### Example

```
node ./src/cli/index.js --dir /xxx/web-language --base en.json --report results.json
```