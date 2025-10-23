# Research: i18n-check-var CLI Tool

## Overview
This document captures research and decisions for implementing the i18n-check-var CLI tool that validates internationalization files for consistent placeholder variables.

## Milestone 1: Core Diff Engine
**Decision**: Implement core diff engine with JSON flattening, placeholder extraction, and set comparison.
**Rationale**: This is the foundational component that enables the primary validation functionality.
**Implementation approach**:
- Flatten nested JSON structures using dot notation for paths
- Extract placeholder variables from string values using configurable regex
- Compare placeholder sets between base and target files using set operations

**Alternatives considered**:
- Direct object traversal vs flattening: Chose flattening for consistent key comparison
- Multiple regex engines: Using standard JavaScript RegExp for simplicity and consistency

## Milestone 2: CLI Args & IO with Commander
**Decision**: Use commander.js for robust CLI argument parsing and management.
**Rationale**: Commander provides comprehensive argument validation, help text generation, and subcommand support.
**Implementation approach**:
- Define required arguments: --dir, --base
- Define optional arguments: --report, --placeholder-regex, --ignore, --strict, --silent
- Implement argument validation and error handling

**Alternatives considered**:
- Built-in Node.js process.argv: Too low-level and would require significant validation logic
- yargs: Also good alternative, but commander is simpler for this use case

## Milestone 2: Non-Recursive Scan with fast-glob and Ignore Globs
**Decision**: Use fast-glob for efficient file scanning with ignore patterns.
**Rationale**: fast-glob provides cross-platform file system access and glob pattern support.
**Implementation approach**:
- Scan directory non-recursively using pattern `*.json`
- Apply ignore patterns from --ignore flag
- Filter to JSON files only

**Alternatives considered**:
- Built-in fs.readdir: Would require additional pattern matching logic
- glob package: Less performant than fast-glob

## JSON Report Generation
**Decision**: Generate structured JSON report with specified fields.
**Rationale**: Enables CI/CD pipeline integration with automated parsing.
**Implementation approach**:
- Structure: { base, dir, scannedFiles, totalBaseKeys, files[], passed }
- Write to file specified by --report flag
- Include detailed file-level results in files[] array

**Alternatives considered**:
- Different report formats: JSON is standard for CI/CD integration

## Milestone 3: Configurable Placeholder Regex
**Decision**: Support configurable regex patterns for different placeholder formats.
**Rationale**: Different projects may use different placeholder conventions (e.g., {name}, %name%, {{name}}).
**Default pattern**: `/{\s*([A-Za-z0-9_.]+)\s*}/g` to support {name} format with whitespace trimming
**Implementation approach**:
- Allow custom regex via --placeholder-regex flag
- Support presets for common formats: "{}", "%{}", "{{}}", or JS /.../flags

**Alternatives considered**:
- Fixed pattern only: Too inflexible for different projects
- Multiple built-in formats only: Less flexible than custom regex

## Milestone 4: CI-Friendly Modes
**Decision**: Implement strict and silent modes for CI/CD integration.
**Rationale**: CI environments need predictable exit codes and minimal output.
**Implementation approach**:
- Strict mode: Exit code 1 when issues detected and strict flag set
- Silent mode: Suppress human-readable output while keeping JSON reports functional
- Proper exit codes: 0=success, 1=strict+issues, 2=argument/runtime error

**Alternatives considered**:
- Single mode only: Would not meet CI/CD requirements

## Milestone 5: Robustness Features
**Decision**: Handle edge cases including malformed JSON, BOM, and non-string values.
**Rationale**: Production usage requires resilience to various data formats.
**Implementation approach**:
- BOM handling: Strip BOM from JSON files before parsing
- Error handling: Graceful error messages for malformed JSON
- Type checking: Validate that locale values are strings
- Sample fixtures: Include test cases for various edge cases

**Alternatives considered**:
- Strict input validation: Too rigid for real-world usage
- No error handling: Would make tool unusable with imperfect data

## Module Architecture
**Decision**: Organize code into distinct modules for maintainability.
**Modules identified**:
- cli: Main entry point and argument handling
- scanner: File system scanning and filtering
- loader: JSON loading with BOM handling
- flatten: Converting nested objects to flat structures
- placeholders: Extracting and comparing placeholders
- diff: Calculating differences between files
- render: Colorized human-readable output
- reporter: JSON report generation

**Rationale**: Modular architecture enables focused testing and easier maintenance.

**Alternatives considered**:
- Single monolithic file: Would be difficult to test and maintain
- Different module breakdown: This breakdown aligns with user specifications