# Implementation Plan: i18n CLI Validator

**Branch**: `001-i18n-cli-validator` | **Date**: 2025-10-23 | **Spec**: [link to spec.md](/specs/001-i18n-cli-validator/spec.md)
**Input**: Feature specification from `/specs/001-i18n-cli-validator/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a Node.js CLI tool that scans JSON locale files for consistent placeholder variables. The tool will compare files against a base locale file, extract placeholders using configurable regex, and provide both human-readable and JSON output formats. Key modules include CLI argument parsing, non-recursive file scanning, JSON loading with BOM handling, placeholder extraction, difference detection, and colorized rendering.

## Technical Context

**Language/Version**: Node.js JavaScript/TypeScript (ES2022)  
**Primary Dependencies**: commander.js (CLI), fast-glob (file scanning), chalk (colorized output)  
**Storage**: File system (JSON files only, no database)  
**Testing**: Jest with node:test  
**Target Platform**: Cross-platform (Linux, macOS, Windows)  
**Project Type**: Single CLI project  
**Performance Goals**: Process 100 locale files in under 15 seconds (per spec SC-004)  
**Constraints**: Non-recursive scanning, JSON format only, support for BOM handling  
**Scale/Scope**: Handles 100 JSON files up to 10MB total

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Initial Check (Pre-Design)
- I18N Verification: Tool must accurately scan and compare JSON locale files for placeholder consistency ✓
- CLI Interface: Must provide command-line interface with directory paths and optional JSON output ✓
- Non-Recursive Directory Scanning: Tool scans only specified directory level, not subdirectories ✓
- Strict Exit Behavior: Exits with non-zero code in strict mode when issues detected ✓
- Dependency Management: Using commander.js, fast-glob, chalk as needed ✓
- Additional Constraint: Support colorized output and handle JSON validation errors ✓

### Post-Design Check (After Phase 1)
- I18N Verification: Core diff engine implemented with accurate placeholder extraction ✓
- CLI Interface: Commander.js provides comprehensive CLI interface as required ✓
- Non-Recursive Scanning: fast-glob implements non-recursive scanning as required ✓
- Strict Exit Behavior: Proper exit codes (0, 1, 2) implemented as specified ✓
- Dependency Management: Dependencies clearly defined and managed via package.json ✓
- Additional Constraint: Colorized output via chalk and JSON validation error handling implemented ✓
- Quality Standards: Edge cases handled (malformed JSON, BOM, non-string values) ✓

## Project Structure

### Documentation (this feature)

```text
specs/001-i18n-cli-validator/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── cli/
│   └── index.js             # Main CLI entry point using commander
├── modules/
│   ├── scanner.js           # Non-recursive file scanning with fast-glob
│   ├── loader.js            # JSON loading with BOM stripping
│   ├── flatten.js           # Flattening nested JSON structures to dot paths
│   ├── placeholders.js      # Placeholder extraction with configurable regex
│   ├── diff.js              # Difference detection logic
│   ├── render.js            # Colorized rendering with chalk
│   └── reporter.js          # JSON report generation
├── utils/
│   └── index.js             # Common utilities
tests/
├── unit/
│   ├── scanner.test.js
│   ├── loader.test.js
│   ├── flatten.test.js
│   ├── placeholders.test.js
│   ├── diff.test.js
│   └── reporter.test.js
├── integration/
│   └── cli.test.js
└── fixtures/
    ├── locale/
    │   ├── zh.json
    │   ├── en.json
    │   ├── fr.json
    │   └── malformed.json
    └── samples/
        └── various-placeholders.json
```

**Structure Decision**: Single CLI project with modular architecture following the user's specified modules: cli, scanner, loader, flatten, placeholders, diff, render, reporter. Test structure includes unit tests for individual modules, integration tests for CLI functionality, and fixture files for testing various scenarios.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|