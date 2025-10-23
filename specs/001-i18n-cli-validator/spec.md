# Feature Specification: i18n CLI Validator

**Feature Branch**: `001-i18n-cli-validator`  
**Created**: 2025-10-23  
**Status**: Draft  
**Input**: User description: "Define CLI: i18n-check-var --dir <dir> --base <zh.json> [--report <file>] [--placeholder-regex \"/{\\s*([A-Za-z0-9_.]+)\\s*}/g\"] [--ignore \"<glob1,glob2>\"] [--strict] [--silent]. Behavior: non-recursive scan of <dir>; treat <zh.json> as base; compare only keys present in base; extract placeholders from strings via regex (default supports {name}, trims spaces, allows [A-Za-z0-9_.]+); per target file output missingKeys, nonString, and per-key missingPlaceholders/extraPlaceholders; summary + optional JSON report { base, dir, scannedFiles, totalBaseKeys, files[], passed }. Exit codes: 0=ok, 1=strict & issues, 2=arg/runtime error."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Validate Internationalization Files (Priority: P1)

A developer needs to ensure that all locale JSON files in a project have consistent placeholder variables across all languages. They run the tool against a directory containing multiple locale files, using a base file (zh.json) as reference, to identify any discrepancies in placeholder variables or missing keys.

**Why this priority**: This is the core functionality of the tool - ensuring i18n consistency across locale files, which directly addresses the main requirement of identifying placeholder differences between locale files.

**Independent Test**: Can be fully tested by providing a directory with base zh.json and target locale JSON files, running the tool, and validating that it correctly identifies any missing placeholders, extra placeholders, missing keys, and non-string values.

**Acceptance Scenarios**:

1. **Given** a directory with zh.json as base and en.json as target file, **When** the CLI is executed with appropriate directory and base file arguments, **Then** it outputs detailed information about any missing/extra placeholders, missing keys, and non-string values
2. **Given** a directory with properly formatted locale files with consistent placeholders, **When** the CLI is executed in strict mode, **Then** it exits with code 0 and reports no issues

---

### User Story 2 - Generate JSON Report (Priority: P2)

A CI/CD pipeline needs to validate i18n consistency automatically and requires a structured JSON output to parse results programmatically. The tool should generate a JSON report with details about the scan.

**Why this priority**: This enables automation in build pipelines, which is a common use case for validation tools and important for integration into development workflows.

**Independent Test**: Can be tested by running the tool with the --report flag and validating that a properly formatted JSON report is generated with the specified structure.

**Acceptance Scenarios**:

1. **Given** a directory containing locale files, **When** the CLI is executed with the --report flag pointing to a file, **Then** it creates a JSON report with the structure { base, dir, scannedFiles, totalBaseKeys, files[], passed }

---

### User Story 3 - Customize Placeholder Pattern (Priority: P3)

A development team uses a specific placeholder format different from the default {name} format and needs to customize the regex pattern to match their format.

**Why this priority**: While not essential for basic functionality, this customization capability ensures the tool can support teams with different i18n standards and placeholder conventions.

**Independent Test**: Can be tested by providing a custom regex pattern and validating that the tool correctly identifies placeholders in that format.

**Acceptance Scenarios**:

1. **Given** locale files with a custom placeholder format, **When** the CLI is executed with a custom placeholder-regex, **Then** it correctly identifies placeholders according to the provided pattern

---

### Edge Cases

- What happens when the base JSON file is missing or malformed?
- How does system handle directories with no JSON files?
- What if a target locale file has JSON syntax errors?
- How does the tool handle circular references or extremely large JSON files?
- What happens when the output report file path is not writable?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST scan a specified directory non-recursively for JSON files
- **FR-002**: System MUST use the specified base JSON file as reference for comparison
- **FR-003**: System MUST extract placeholder variables from string values using a configurable regex pattern (default: `/{\s*([A-Za-z0-9_.]+)\s*}/g`)
- **FR-004**: System MUST compare placeholder variables between base file and target files, identifying missing and extra placeholders per key
- **FR-005**: System MUST identify missing keys in target files that exist in the base file
- **FR-006**: System MUST identify non-string values in locale files that should only contain strings
- **FR-007**: System MUST support an optional --report flag to output results to a JSON file with structure { base, dir, scannedFiles, totalBaseKeys, files[], passed }
- **FR-008**: System MUST support an optional --ignore flag to exclude files matching specified glob patterns
- **FR-009**: System MUST support a --strict mode that causes non-zero exit code when issues are detected
- **FR-010**: System MUST support a --silent mode that suppresses human-readable output
- **FR-011**: System MUST use appropriate exit codes: 0=success, 1=strict mode with issues, 2=argument or runtime error
- **FR-012**: System MUST provide colorized human-readable output by default

### Key Entities

- **Locale File**: A JSON file containing key-value pairs where values are strings that may contain placeholder variables
- **Placeholder Variable**: A pattern within string values that represents a dynamic value, extracted using a regex pattern
- **Base File**: The reference locale file against which other files are compared
- **Scan Result**: The outcome of comparing a target file against the base file, containing information about missing/extra placeholders, missing keys, and non-string values

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can identify all placeholder inconsistencies between locale files in under 10 seconds for a directory with up to 100 JSON files
- **SC-002**: Tool correctly identifies 100% of missing/extra placeholders, missing keys, and non-string values when compared to manual verification
- **SC-003**: 95% of developers can successfully run the tool against their i18n directory without needing detailed documentation
- **SC-004**: Tool processes directories with 100 locale files in under 15 seconds on standard hardware
- **SC-005**: JSON report output contains all specified fields and can be successfully parsed by automated systems 100% of the time