# CLI Contract: i18n-check-var

## Overview
This contract defines the interface, inputs, outputs, and behavior of the i18n-check-var CLI tool.

## Command Interface

### Arguments
```
i18n-check-var --dir <dir> --base <zh.json> [--report <file>] [--placeholder-regex "/{\s*([A-Za-z0-9_.]+)\s*}/g"] [--ignore "<glob1,glob2>"] [--strict] [--silent]
```

### Required Arguments
- `--dir <dir>`: Directory containing JSON locale files to scan (non-recursive)
- `--base <zh.json>`: Base locale file to use as reference (path relative to dir or absolute)

### Optional Arguments
- `--report <file>`: Output JSON report to specified file
- `--placeholder-regex <pattern>`: Custom regex pattern for placeholder extraction (default: `/{\s*([A-Za-z0-9_.]+)\s*}/g`)
- `--ignore "<glob1,glob2>"`: Comma-separated list of glob patterns to ignore
- `--strict`: Exit with code 1 if any issues are found
- `--silent`: Suppress human-readable output (still outputs JSON report if specified)

## Input Format

### Locale File Format
- Standard JSON format with key-value pairs
- Values should be strings that may contain placeholder variables
- Nested objects are supported and will be flattened using dot notation
- BOM (Byte Order Mark) handling: Tool strips BOM before processing

### Example Locale File
```json
{
  "welcome_message": "Welcome, {name}!",
  "items_count": "You have {count} items in your {container}",
  "nested": {
    "deeply": {
      "greeting": "Hello {firstName} {lastName}"
    }
  }
}
```

## Output Format

### Human-Readable Output (Terminal)
- Colorized output using chalk for different types of issues
- For each target file:
  - File name and path
  - Missing keys (if any)
  - Keys with non-string values (if any)
  - For each key with placeholder issues:
    - Missing placeholders in the key
    - Extra placeholders in the key

### JSON Report Format (when --report specified)
```json
{
  "base": "string (path to base file)",
  "dir": "string (scanned directory)",
  "scannedFiles": "string[] (list of all JSON files scanned)",
  "totalBaseKeys": "number (total keys in base file)",
  "files": [
    {
      "targetFilePath": "string (path to target file)",
      "missingKeys": "string[] (keys in base but missing in target)",
      "nonStringValues": "string[] (keys with non-string values in target)",
      "missingPlaceholders": "{ [key: string]: string[] } (for each key, placeholders missing in target)",
      "extraPlaceholders": "{ [key: string]: string[] } (for each key, extra placeholders in target)",
      "passed": "boolean (whether this file passed validation)"
    }
  ],
  "passed": "boolean (whether overall scan passed)"
}
```

## Behavior Specification

### Scanning Process
1. Non-recursively scan directory for `*.json` files
2. Apply ignore patterns to exclude matching files
3. Load base file as reference
4. For each target file:
   - Flatten nested JSON to dot notation keys
   - Extract placeholders from string values using regex
   - Compare against base file
   - Identify missing keys, non-string values, missing placeholders, extra placeholders

### Placeholder Extraction
- Default regex: `/{\s*([A-Za-z0-9_.]+)\s*}/g`
- Extracts placeholder names like: `name` from `{name}`, `firstName` from `{ firstName }`
- Trims whitespace around placeholder names
- Allows alphanumeric characters, dots, and underscores in placeholder names

### Exit Codes
- `0`: Success (no issues or strict mode not enabled)
- `1`: Issues found and strict mode enabled
- `2`: Argument error or runtime error (malformed JSON, inaccessible files, etc.)

### Error Handling
- Invalid arguments: Display help and exit with code 2
- Missing base file: Error message and exit with code 2
- Malformed JSON: Error message for specific file and continue with other files
- Unreadable files: Error message and skip file
- Unwritable report file: Error message and exit with code 2