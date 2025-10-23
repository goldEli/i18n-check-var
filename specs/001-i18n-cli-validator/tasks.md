---
description: "Task list for i18n-check-var CLI tool implementation"
---

# Tasks: i18n-check-var CLI Tool

**Input**: Design documents from `/specs/001-i18n-cli-validator/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Unit and integration tests will be included to ensure quality
**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/`, `package.json`, etc. at repository root
- **CLI Project structure**: Based on plan.md: `src/cli/`, `src/modules/`, `src/utils/`, `tests/`, `tests/fixtures/`

<!-- 
  ============================================================================
  The tasks below are actual implementation tasks for the i18n-check-var CLI tool
  based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/cli-interface.md
  
  Tasks are organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  ============================================================================ 
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure with src/, tests/, package.json
- [x] T002 Initialize Node.js project with dependencies (commander, fast-glob, chalk, jest)
- [x] T003 [P] Configure ESLint and Prettier for code formatting

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create base project configuration (package.json with proper entry point)
- [x] T005 [P] Set up testing framework with Jest configuration
- [x] T006 [P] Create basic CLI structure with commander.js in src/cli/index.js
- [x] T007 Create base modules directory structure (src/modules/, src/utils/)
- [x] T008 [P] Create placeholder module files for all required modules

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Validate Internationalization Files (Priority: P1) 🎯 MVP

**Goal**: Basic functionality to scan JSON locale files and compare against base file to identify placeholder differences

**Independent Test**: Can be fully tested by providing a directory with base zh.json and target locale files, running the tool, and validating that it correctly identifies any missing placeholders, extra placeholders, missing keys, and non-string values.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T009 [P] [US1] Create unit tests for loader module in tests/unit/loader.test.js
- [x] T010 [P] [US1] Create unit tests for flatten module in tests/unit/flatten.test.js
- [x] T011 [P] [US1] Create unit tests for placeholders module in tests/unit/placeholders.test.js
- [x] T012 [P] [US1] Create unit tests for diff module in tests/unit/diff.test.js

### Implementation for User Story 1

- [x] T013 [P] [US1] Create loader module with JSON loading and BOM stripping in src/modules/loader.js
- [x] T014 [P] [US1] Create flatten module for converting nested JSON to dot notation in src/modules/flatten.js
- [x] T015 [P] [US1] Create placeholders module for regex-based placeholder extraction in src/modules/placeholders.js
- [x] T016 [P] [US1] Create diff module for comparing locale files in src/modules/diff.js
- [x] T017 [P] [US1] Create render module for colorized output in src/modules/render.js
- [x] T018 [US1] Implement scanner module for non-recursive directory scanning in src/modules/scanner.js
- [x] T019 [US1] Implement basic CLI argument parsing with commander.js in src/cli/index.js
- [x] T020 [US1] Integrate modules to implement core comparison logic
- [x] T021 [US1] Add basic error handling for missing files and malformed JSON
- [x] T022 [US1] Implement exit codes (0 for success, 1 for issues, 2 for runtime errors)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Generate JSON Report (Priority: P2)

**Goal**: Add functionality to generate structured JSON reports for CI/CD pipeline integration

**Independent Test**: Can be tested by running the tool with the --report flag and validating that a properly formatted JSON report is generated with the specified structure.

### Tests for User Story 2 ⚠️

- [x] T023 [P] [US2] Create unit tests for reporter module in tests/unit/reporter.test.js
- [x] T024 [P] [US2] Create integration test for JSON report format in tests/integration/cli.test.js

### Implementation for User Story 2

- [x] T025 [P] [US2] Create reporter module for JSON output generation in src/modules/reporter.js
- [x] T026 [US2] Add --report argument to CLI interface in src/cli/index.js
- [x] T027 [US2] Integrate reporter module with core scanning logic
- [x] T028 [US2] Validate JSON report structure matches contract specification
- [x] T029 [US2] Add error handling for file write failures in report output

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Customize Placeholder Pattern (Priority: P3)

**Goal**: Add support for configurable regex patterns to handle different placeholder formats

**Independent Test**: Can be tested by providing a custom regex pattern and validating that the tool correctly identifies placeholders in that format.

### Tests for User Story 3 ⚠️

- [x] T030 [P] [US3] Create unit tests for custom regex patterns in tests/unit/placeholders.test.js
- [x] T031 [P] [US3] Create integration tests for custom placeholder patterns in tests/integration/cli.test.js

### Implementation for User Story 3

- [x] T032 [US3] Add --placeholder-regex argument to CLI interface in src/cli/index.js
- [x] T033 [US3] Update placeholders module to accept custom regex in src/modules/placeholders.js
- [x] T034 [US3] Add validation for custom regex patterns
- [x] T035 [US3] Test with various placeholder formats (%, {{}}, etc.)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Additional Features from Requirements

**Goal**: Implement remaining requirements from spec and contract

### Tests for Additional Features ⚠️

- [x] T036 [P] [US4] Create tests for --ignore functionality in tests/unit/scanner.test.js
- [x] T037 [P] [US4] Create tests for --strict and --silent flags in tests/integration/cli.test.js

### Implementation for Additional Features

- [x] T038 [US4] Add --ignore argument for file exclusion patterns in src/cli/index.js
- [x] T039 [US4] Implement file exclusion logic in scanner module
- [x] T040 [US4] Add --strict flag for exit behavior in src/cli/index.js
- [x] T041 [US4] Add --silent flag for output suppression in src/cli/index.js
- [x] T042 [US4] Implement proper exit code logic (0, 1, 2) based on requirements

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T043 [P] Add README.md with usage instructions
- [x] T044 [P] Add comprehensive error handling and user-friendly messages
- [x] T045 Add performance optimization for processing many files
- [x] T046 [P] Add additional unit tests to reach 90% coverage
- [x] T047 Add integration tests covering all user stories
- [x] T048 Create sample fixture files for testing various scenarios
- [x] T049 Update package.json with proper bin entry for CLI
- [x] T050 Run through quickstart.md validation scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on US1 modules
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on US1 modules
- **Additional Features (US4)**: Can start after Foundational (Phase 2) - Depends on US1 modules

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add Additional Features → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence