<!-- 
Sync Impact Report:
- Version change: N/A (initial constitution) → 1.0.0
- Modified principles: N/A
- Added sections: All principles and governance sections added
- Removed sections: N/A
- Templates requiring updates: 
  - .specify/templates/plan-template.md ⚠ pending
  - .specify/templates/spec-template.md ⚠ pending  
  - .specify/templates/tasks-template.md ⚠ pending
  - .specify/commands/*.toml ⚠ pending
  - README.md ⚠ pending
- Follow-up TODOs: None
-->
# i18n-check-var Constitution

## Core Principles

### I18N Verification
The tool must accurately scan and compare JSON locale files to identify missing or extra placeholder variables in string values, ensuring consistency across all locale files.

### CLI Interface
The application must provide a command-line interface that accepts directory paths, base locale files, and supports optional JSON output with colorized human-readable results.

### Non-Recursive Directory Scanning
The tool scans only the specified directory level, not subdirectories, focusing on *.json files for locale detection and comparison.

### Strict Exit Behavior
The application exits with non-zero code when strict mode is enabled and differences are detected, supporting CI/CD pipeline integration.

### Dependency Management
The tool may use third-party packages to implement functionality efficiently, with clear dependency management.

## Additional Constraints

The application must support colorized output in terminals, handle JSON validation errors gracefully, and provide specific error messages for debugging.

## Quality Standards

The tool must handle edge cases like missing base locale files, non-string values in locale files, and malformed JSON with appropriate error messages.

## Governance

All changes must preserve the tool's core functionality for internationalization consistency checking; any modification to comparison logic requires corresponding test updates.

**Version**: 1.0.0 | **Ratified**: 2025-10-23 | **Last Amended**: 2025-10-23