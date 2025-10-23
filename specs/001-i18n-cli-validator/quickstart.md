# Quickstart: i18n-check-var CLI Tool

## Overview
The i18n-check-var CLI tool validates internationalization files for consistent placeholder variables across different locale files. It compares all locale files in a directory against a base file and reports any discrepancies.

## Installation
```bash
# Install globally
npm install -g i18n-check-var

# Or run with npx without installing
npx i18n-check-var --dir ./locales --base zh.json
```

## Basic Usage
```bash
# Basic validation - compares all JSON files in ./locales against zh.json
i18n-check-var --dir ./locales --base zh.json

# With a specific base file
i18n-check-var --dir ./translations --base en.json
```

## Common Use Cases

### 1. Basic Validation
```bash
# Validate all locale files in the current directory against base.json
i18n-check-var --dir . --base base.json
```

### 2. Generate JSON Report for CI/CD
```bash
# Generate a JSON report for automated processing
i18n-check-var --dir ./locales --base zh.json --report results.json
```

### 3. Custom Placeholder Patterns
```bash
# Use custom placeholder format (e.g., %name% instead of {name})
i18n-check-var --dir ./locales --base zh.json --placeholder-regex "/%([A-Za-z0-9_.]+)%/g"
```

### 4. Exclude Specific Files
```bash
# Ignore test files and templates
i18n-check-var --dir ./locales --base zh.json --ignore "**/test*,**/*template*"
```

### 5. CI/CD Integration
```bash
# Strict mode - exits with code 1 if any issues found
i18n-check-var --dir ./locales --base zh.json --strict

# Silent mode with report - only output JSON report
i18n-check-var --dir ./locales --base zh.json --report results.json --silent
```

## Example Output
Running the command:
```bash
i18n-check-var --dir ./locales --base en.json
```

Will produce output similar to:
```
✓ Scanning directory: ./locales
✓ Base file: en.json
✓ Found 3 files to scan

🔍 Comparing en.json with es.json:
  - Missing keys: []
  - Non-string values: []
  - Key "welcome_msg" has issues:
    • Missing placeholders: ["name"]
    • Extra placeholders: []

🔍 Comparing en.json with fr.json:
  - Missing keys: ["footer_msg"]
  - Non-string values: ["title"] 
  - Key "welcome_msg" has issues:
    • Missing placeholders: []
    • Extra placeholders: ["greeting"]

✅ Overall result: 1 of 3 files passed validation
```

## JSON Report Structure
When using `--report <file>`, the tool outputs a structured JSON:

```json
{
  "base": "en.json",
  "dir": "./locales",
  "scannedFiles": ["es.json", "fr.json", "de.json"],
  "totalBaseKeys": 15,
  "files": [
    {
      "targetFilePath": "es.json",
      "missingKeys": [],
      "nonStringValues": [],
      "missingPlaceholders": {
        "welcome_msg": ["name"]
      },
      "extraPlaceholders": {},
      "passed": false
    }
  ],
  "passed": false
}
```

## Exit Codes
- `0`: Success (no issues found or strict mode not enabled)
- `1`: Validation issues found (only when using `--strict` flag)
- `2`: Runtime errors (invalid arguments, missing files, etc.)

## Troubleshooting
- **Error: Base file not found** - Ensure the base file exists in the specified directory
- **No files found** - Verify that the directory contains `.json` files
- **Malformed JSON** - Check that all locale files contain valid JSON
- **Performance issues** - For large directories, consider using `--ignore` to exclude unnecessary files