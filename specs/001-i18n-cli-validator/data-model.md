# Data Model: i18n-check-var CLI Tool

## Overview
This document describes the data structures and relationships for the i18n-check-var CLI tool.

## Key Entities

### Locale File
**Definition**: A JSON file containing key-value pairs where values are strings that may contain placeholder variables.

**Fields**:
- filePath: string - Path to the locale file
- content: Object - The parsed JSON content
- keys: string[] - List of all keys in the file (flattened using dot notation)
- placeholders: Map<string, string[]> - Mapping from key paths to arrays of placeholder variables found in the string value

**Relationships**:
- One base file compared against multiple target files
- Each locale file contains multiple key-value pairs

### Placeholder Variable
**Definition**: A pattern within string values that represents a dynamic value, extracted using a regex pattern.

**Fields**:
- pattern: string - The regex pattern used to extract placeholders
- value: string - The extracted placeholder name (e.g., "name" from "{name}")
- keyPath: string - The dot notation path where this placeholder was found

**Relationships**:
- Belongs to a specific key in a locale file
- Multiple placeholders can exist within a single string value

### Base File
**Definition**: The reference locale file against which other files are compared.

**Fields**:
- filePath: string - Path to the base locale file (typically zh.json)
- content: Object - The parsed JSON content of the base file
- keys: string[] - List of all keys in the base file (flattened using dot notation)
- placeholders: Map<string, string[]> - Mapping from key paths to arrays of placeholder variables in the base file

**Relationships**:
- Compared against multiple target files
- Serves as the reference for all validation operations

### Scan Result
**Definition**: The outcome of comparing a target file against the base file, containing information about inconsistencies.

**Fields**:
- targetFilePath: string - Path to the compared target locale file
- missingKeys: string[] - Keys present in base file but missing in target file
- nonStringValues: string[] - Keys that have non-string values in the target file
- missingPlaceholders: Map<string, string[]> - For each key, placeholders that exist in base but not in target
- extraPlaceholders: Map<string, string[]> - For each key, placeholders that exist in target but not in base
- passed: boolean - Whether the scan passed (no issues found)

**Relationships**:
- Generated from comparison between base file and one target file
- Part of the overall scan report

### Scan Report
**Definition**: The comprehensive output from scanning multiple locale files against a base file.

**Fields**:
- base: string - Path to the base locale file used for comparison
- dir: string - Directory that was scanned
- scannedFiles: string[] - List of all JSON files that were scanned
- totalBaseKeys: number - Total number of keys in the base file
- files: ScanResult[] - Array of individual scan results for each target file
- passed: boolean - Whether the overall scan passed (no issues found across all files)

**Relationships**:
- Composed of multiple scan results
- Generated from one base file and multiple target files in a directory

## Data Flow
1. **Input**: Base file and directory of target locale files
2. **Processing**: 
   - Load base file and extract keys and placeholders
   - For each target file, extract keys and placeholders
   - Compare each target file against base file
   - Generate scan result for each target file
3. **Output**: Scan report with comprehensive results

## Validation Rules
- Locale file content must be valid JSON
- All values in locale files should be strings (non-string values are flagged as errors)
- Placeholder patterns must be valid regex
- Base file must exist and be accessible
- Target files must exist and be accessible
- Output report file path must be writable (if specified)

## State Transitions
- **Locale File**: [Not Loaded] → [Loaded] → [Flattened] → [Placeholders Extracted]
- **Comparison**: [Base Loaded] + [Target Loaded] → [Compared] → [Scan Result Generated]
- **Overall Process**: [Start] → [Base Processed] → [Targets Processed] → [Report Generated] → [Output Delivered]