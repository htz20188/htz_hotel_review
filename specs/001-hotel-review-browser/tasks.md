# Tasks: 酒店评论浏览页面

**Input**: Design documents from `/specs/001-hotel-review-browser/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/

**Tests**: 根据宪法要求，包含单元测试、集成测试和 E2E 测试任务

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Frontend**: `frontend/src/`
- **Scripts**: `scripts/`
- **Tests**: `tests/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 [P] Create frontend directory structure in frontend/src/{app,components,lib,hooks,styles}
- [X] T002 [P] Create scripts and tests directories at repository root
- [X] T003 [P] Initialize Next.js project in frontend/ with TypeScript and App Router
- [X] T004 [P] Install frontend dependencies: Next.js, React, Tailwind CSS, lucide-react, clsx, tailwind-merge
- [X] T005 [P] Configure Tailwind CSS in frontend/tailwind.config.ts and frontend/src/app/globals.css
- [X] T006 [P] Configure TypeScript strict mode in frontend/tsconfig.json
- [X] T007 [P] Configure ESLint and Prettier in frontend/.eslintrc.json and .prettierrc
- [X] T008 [P] Create frontend/package.json scripts for dev, build, test, lint
- [X] T009 [P] Install testing dependencies: @testing-library/react, @testing-library/jest-dom, jest, @playwright/test
- [X] T010 [P] Create Jest configuration in frontend/jest.config.js
- [X] T011 [P] Create Playwright configuration in tests/e2e/playwright.config.ts

**Checkpoint**: Project structure and configuration complete ✓

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T012 Create Insforge database table "comments" with all fields per data-model.md
- [ ] T013 Create database indexes: idx_id (unique), idx_star, idx_room_type, idx_travel_type, idx_category1, idx_publish_date, idx_created_at
- [ ] T014 [P] Create CSV import script in scripts/import-csv.ts with CSV parsing logic
- [ ] T015 [P] Implement data type conversion in scripts/import-csv.ts (Array→JSON, String→Date)
- [ ] T016 [P] Implement star field mapping in scripts/import-csv.ts (score→star 1-5)
- [ ] T017 [P] Implement categories extraction in scripts/import-csv.ts (categories→category1/2/3)
- [ ] T018 Implement batch insert logic in scripts/import-csv.ts for Insforge database
- [ ] T019 Create data verification script in scripts/verify-import.ts to validate imported data
- [X] T020 [P] Create frontend/src/lib/types.ts with Comment, FilterParams, PaginationParams, GetCommentsResponse types
- [X] T021 [P] Create frontend/src/lib/constants.ts with PAGE_SIZE=20, and other constants
- [X] T022 [P] Create frontend/src/lib/utils.ts with cn() (classnames merge) and basic utility functions
- [X] T023 [P] Create frontend/src/lib/insforge-client.ts with Insforge MCP client initialization
- [X] T024 Implement getComments() in frontend/src/lib/insforge-client.ts with error handling
- [X] T025 Implement getCommentDetail() in frontend/src/lib/insforge-client.ts with error handling
- [X] T026 Add retry logic to frontend/src/lib/insforge-client.ts for failed requests
- [X] T027 [P] Create frontend/src/hooks/useFilters.ts with filter state management
- [X] T028 [P] Create frontend/src/hooks/usePagination.ts with pagination state management
- [X] T029 [P] Create frontend/src/hooks/useComments.ts with data fetching and caching logic
- [X] T030 [P] Create frontend/src/components/LoadingSpinner.tsx with loading indicator
- [X] T031 [P] Create frontend/src/components/EmptyState.tsx with empty state message
- [X] T032 [P] Create frontend/src/components/StarRating.tsx with star display component
- [X] T033 Create root layout in frontend/src/app/layout.tsx with meta tags and global styles

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel ✓ (Frontend complete, Database tasks pending)

---

## Phase 3: User Story 1 - 浏览评论列表 (Priority: P1) 🎯 MVP

**Goal**: 用户访问网页后，能够看到按时间倒序排列的酒店评论列表，每条评论显示摘要信息

**Independent Test**: 访问页面并验证评论列表显示，每条评论显示评论内容摘要（100字符）、评分、发布时间

### Tests for User Story 1

- [ ] T034 [P] [US1] Unit test for useComments hook in tests/unit/hooks/useComments.test.ts
- [ ] T035 [P] [US1] Integration test for CommentCard component in tests/integration/components/CommentCard.test.tsx
- [ ] T036 [P] [US1] E2E test for browsing comments in tests/e2e/comment-browsing.spec.ts

### Implementation for User Story 1

- [X] T037 [P] [US1] Create CommentCard component in frontend/src/components/CommentCard.tsx with summary display
- [X] T038 [P] [US1] Create CommentList component in frontend/src/components/CommentList.tsx with list rendering
- [X] T039 [P] [US1] Create Pagination component in frontend/src/components/Pagination.tsx with page navigation
- [X] T040 [US1] Implement truncateText() utility in frontend/src/lib/utils.ts for 100-character summary
- [X] T041 [US1] Implement formatDate() utility in frontend/src/lib/utils.ts for date display
- [X] T042 [US1] Create main page in frontend/src/app/page.tsx with CommentList and Pagination integration
- [X] T043 [US1] Add loading state handling in frontend/src/app/page.tsx with LoadingSpinner
- [X] T044 [US1] Add empty state handling in frontend/src/app/page.tsx with EmptyState
- [X] T045 [US1] Add error handling in frontend/src/app/page.tsx for data fetch failures
- [X] T046 [US1] Apply responsive styles to CommentCard in frontend/src/components/CommentCard.tsx (mobile/tablet/desktop)
- [X] T047 [US1] Apply responsive styles to Pagination in frontend/src/components/Pagination.tsx

**Checkpoint**: User Story 1 complete - comment browsing functional and independently testable

---

## Phase 4: User Story 2 - 按条件筛选评论 (Priority: P1)

**Goal**: 用户能够按照评分、房间类型、旅行类型等条件筛选评论

**Independent Test**: 选择筛选条件并验证只显示匹配的评论，多个筛选条件组合正确

### Tests for User Story 2

- [ ] T048 [P] [US2] Unit test for useFilters hook in tests/unit/hooks/useFilters.test.ts
- [ ] T049 [P] [US2] Integration test for filter functionality in tests/integration/filters.test.tsx
- [ ] T050 [P] [US2] E2E test for filtering comments in tests/e2e/comment-filtering.spec.ts

### Implementation for User Story 2

- [ ] T051 [P] [US2] Create FilterPanel component in frontend/src/components/FilterPanel.tsx as filter container
- [ ] T052 [P] [US2] Create StarFilter component in frontend/src/components/StarFilter.tsx for 1-5 star selection
- [ ] T053 [P] [US2] Create RoomTypeFilter component in frontend/src/components/RoomTypeFilter.tsx for room type selection
- [ ] T054 [P] [US2] Create TravelTypeFilter component in frontend/src/components/TravelTypeFilter.tsx for travel type selection
- [ ] T055 [US2] Implement filter combination logic in frontend/src/hooks/useFilters.ts (AND relation)
- [ ] T056 [US2] Implement reset filters functionality in frontend/src/hooks/useFilters.ts
- [ ] T057 [US2] Add filter parameters to getComments() call in frontend/src/hooks/useComments.ts
- [ ] T058 [US2] Integrate FilterPanel into frontend/src/app/page.tsx
- [ ] T059 [US2] Add reset filters button in frontend/src/components/FilterPanel.tsx
- [ ] T060 [US2] Add visual feedback for active filters in frontend/src/components/FilterPanel.tsx
- [ ] T061 [US2] Apply responsive styles to FilterPanel in frontend/src/components/FilterPanel.tsx (collapsible on mobile)
- [ ] T062 [US2] Apply responsive styles to filter components in frontend/src/components/StarFilter.tsx, RoomTypeFilter.tsx, TravelTypeFilter.tsx

**Checkpoint**: User Story 2 complete - filtering functional and independently testable

---

## Phase 5: User Story 3 - 关键词搜索评论 (Priority: P1)

**Goal**: 用户能够通过输入关键词搜索评论内容

**Independent Test**: 输入关键词并验证显示匹配的评论，清空搜索恢复显示全部评论

### Tests for User Story 3

- [ ] T063 [P] [US3] Unit test for search functionality in tests/unit/hooks/useComments.test.ts
- [ ] T064 [P] [US3] Integration test for search in tests/integration/search.test.tsx
- [ ] T065 [P] [US3] E2E test for searching comments in tests/e2e/comment-searching.spec.ts

### Implementation for User Story 3

- [ ] T066 [P] [US3] Create SearchBar component in frontend/src/components/SearchBar.tsx with input and search button
- [ ] T067 [US3] Add keyword parameter to useFilters state in frontend/src/hooks/useFilters.ts
- [ ] T068 [US3] Add keyword parameter to getComments() call in frontend/src/hooks/useComments.ts
- [ ] T069 [US3] Integrate SearchBar into frontend/src/app/page.tsx
- [ ] T070 [US3] Implement search-on-enter functionality in frontend/src/components/SearchBar.tsx
- [ ] T071 [US3] Implement clear search functionality in frontend/src/components/SearchBar.tsx
- [ ] T072 [US3] Add loading state for search in frontend/src/components/SearchBar.tsx
- [ ] T073 [US3] Highlight keyword in search results in frontend/src/components/CommentCard.tsx (optional)
- [ ] T074 [US3] Apply responsive styles to SearchBar in frontend/src/components/SearchBar.tsx

**Checkpoint**: User Story 3 complete - search functional and independently testable

---

## Phase 6: User Story 4 - 查看评论详情和图片 (Priority: P2)

**Goal**: 用户点击评论可以查看完整内容和相关图片，图片可以放大查看

**Independent Test**: 点击评论查看完整内容，点击图片缩略图查看大图，点击大图外部关闭

### Tests for User Story 4

- [ ] T075 [P] [US4] Integration test for comment detail in tests/integration/comment-detail.test.tsx
- [ ] T076 [P] [US4] Integration test for image viewer in tests/integration/image-viewer.test.tsx
- [ ] T077 [P] [US4] E2E test for viewing comment detail in tests/e2e/comment-detail.spec.ts
- [ ] T078 [P] [US4] E2E test for viewing images in tests/e2e/image-viewing.spec.ts

### Implementation for User Story 4

- [ ] T079 [P] [US4] Create CommentDetail component in frontend/src/components/CommentDetail.tsx with full content display
- [ ] T080 [P] [US4] Create CommentHeader component in frontend/src/components/CommentHeader.tsx with meta information
- [ ] T081 [P] [US4] Create CommentContent component in frontend/src/components/CommentContent.tsx with full comment text
- [ ] T082 [P] [US4] Create ImageGallery component in frontend/src/components/ImageGallery.tsx with thumbnail grid
- [ ] T083 [P] [US4] Create ImageViewer component in frontend/src/components/ImageViewer.tsx with modal display
- [ ] T084 [US4] Create comment detail page in frontend/src/app/comments/[id]/page.tsx
- [ ] T085 [US4] Add getCommentDetail() call in frontend/src/app/comments/[id]/page.tsx
- [ ] T086 [US4] Add loading state in frontend/src/app/comments/[id]/page.tsx
- [ ] T087 [US4] Add error handling in frontend/src/app/comments/[id]/page.tsx
- [ ] T088 [US4] Add click handler to CommentCard in frontend/src/components/CommentCard.tsx to navigate to detail
- [ ] T089 [US4] Add image lazy loading in frontend/src/components/ImageGallery.tsx
- [ ] T090 [US4] Add image zoom in ImageViewer in frontend/src/components/ImageViewer.tsx
- [ ] T091 [US4] Add click-outside-to-close in ImageViewer in frontend/src/components/ImageViewer.tsx
- [ ] T092 [US4] Add keyboard navigation (ESC to close) in frontend/src/components/ImageViewer.tsx
- [ ] T093 [US4] Apply responsive styles to CommentDetail in frontend/src/components/CommentDetail.tsx
- [ ] T094 [US4] Apply responsive styles to ImageGallery in frontend/src/components/ImageGallery.tsx
- [ ] T095 [US4] Apply responsive styles to ImageViewer in frontend/src/components/ImageViewer.tsx

**Checkpoint**: User Story 4 complete - comment detail and image viewing functional

---

## Phase 7: User Story 5 - 网页美观的视觉呈现 (Priority: P2)

**Goal**: 网页具有美观的视觉设计，包括合理的布局、配色和交互效果

**Independent Test**: 访问页面并评估视觉设计、响应式布局、交互动效

### Implementation for User Story 5

- [ ] T096 [P] [US5] Design and implement color scheme in frontend/src/app/globals.css (primary, secondary, accent colors)
- [ ] T097 [P] [US5] Design and implement typography in frontend/src/app/globals.css (font sizes, line heights)
- [ ] T098 [P] [US5] Add hover effects to buttons in frontend/src/components/ with Tailwind hover classes
- [ ] T099 [P] [US5] Add hover effects to CommentCard in frontend/src/components/CommentCard.tsx with shadow/transform
- [ ] T100 [P] [US5] Add transition animations for page changes in frontend/src/app/layout.tsx
- [ ] T101 [P] [US5] Add transition animations for modal open/close in frontend/src/components/ImageViewer.tsx
- [ ] T102 [US5] Integrate Design System (if available) in frontend/src/app/globals.css and components
- [ ] T103 [US5] Apply consistent spacing using Design System tokens in all components
- [ ] T104 [US5] Add loading animations in frontend/src/components/LoadingSpinner.tsx
- [ ] T105 [US5] Verify WCAG 2.1 AA accessibility compliance in frontend/src/app/page.tsx and frontend/src/app/comments/[id]/page.tsx
- [ ] T106 [US5] Add keyboard navigation support to all interactive elements

**Checkpoint**: User Story 5 complete - visual design polished

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T107 [P] Add image optimization in frontend/src/components/ImageGallery.tsx (Next.js Image component)
- [ ] T108 [P] Implement code splitting in frontend/src/app/ with dynamic imports
- [ ] T109 [P] Add client-side caching in frontend/src/hooks/useComments.ts (30s for lists, 5min for details)
- [ ] T110 [P] Add performance monitoring in frontend/src/lib/insforge-client.ts (log response times)
- [ ] T111 [P] Update README.md with project description, installation steps, usage instructions
- [ ] T112 [P] Update quickstart.md with actual commands and troubleshooting tips
- [ ] T113 [P] Run ESLint and fix all issues in frontend/src/
- [ ] T114 [P] Run TypeScript type check and fix all errors in frontend/src/
- [ ] T115 Run all unit tests and ensure >80% coverage
- [ ] T116 Run all integration tests and ensure passing
- [ ] T117 Run all E2E tests and ensure passing
- [ ] T118 Verify all User Stories acceptance scenarios pass
- [ ] T119 Verify all Edge Cases handle correctly
- [ ] T120 Verify all Success Criteria met (load time < 2s, search < 3s, etc.)
- [ ] T121 Build production version and verify no build errors
- [ ] T122 Deploy to test environment and validate all functionality

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User Stories 1, 2, 3 (P1) can proceed in parallel after Foundational
  - User Stories 4, 5 (P2) can proceed after US1-US3 complete
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational - Integrates with US1 components but independently testable
- **User Story 3 (P1)**: Can start after Foundational - Integrates with US1, US2 but independently testable
- **User Story 4 (P2)**: Depends on US1 (CommentCard) - Adds detail viewing functionality
- **User Story 5 (P2)**: Depends on US1-US4 - Adds visual polish to existing components

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD)
- Component creation before integration
- Core implementation before styling
- Story complete before moving to next priority

---

## Parallel Opportunities

### Setup Phase (T001-T011)

```bash
# All setup tasks can run in parallel:
T001: Create frontend directory structure
T002: Create scripts and tests directories
T003: Initialize Next.js project
T004: Install frontend dependencies
T005: Configure Tailwind CSS
T006: Configure TypeScript
T007: Configure ESLint and Prettier
T008: Create package.json scripts
T009: Install testing dependencies
T010: Create Jest configuration
T011: Create Playwright configuration
```

### Foundational Phase (T014-T029)

```bash
# Database and client tasks can run in parallel:
T014: Create CSV import script
T015: Implement data type conversion
T016: Implement star field mapping
T017: Implement categories extraction
T020: Create types.ts
T021: Create constants.ts
T022: Create utils.ts
T023: Create insforge-client.ts initialization
T027: Create useFilters hook
T028: Create usePagination hook
T029: Create useComments hook
T030: Create LoadingSpinner component
T031: Create EmptyState component
T032: Create StarRating component
```

### User Story 1 (T034-T047)

```bash
# All tests for US1 can run in parallel:
T034: Unit test for useComments hook
T035: Integration test for CommentCard
T036: E2E test for browsing comments

# All components for US1 can run in parallel:
T037: Create CommentCard component
T038: Create CommentList component
T039: Create Pagination component
```

### User Story 2 (T048-T062)

```bash
# All tests for US2 can run in parallel:
T048: Unit test for useFilters
T049: Integration test for filters
T050: E2E test for filtering

# All filter components can run in parallel:
T051: Create FilterPanel
T052: Create StarFilter
T053: Create RoomTypeFilter
T054: Create TravelTypeFilter
```

### User Story 3 (T063-T074)

```bash
# All tests for US3 can run in parallel:
T063: Unit test for search
T064: Integration test for search
T065: E2E test for searching
```

### User Story 4 (T075-T095)

```bash
# All tests for US4 can run in parallel:
T075: Integration test for comment detail
T076: Integration test for image viewer
T077: E2E test for viewing detail
T078: E2E test for viewing images

# All detail components can run in parallel:
T079: Create CommentDetail
T080: Create CommentHeader
T081: Create CommentContent
T082: Create ImageGallery
T083: Create ImageViewer
```

### User Story 5 (T096-T106)

```bash
# All visual polish tasks can run in parallel:
T096: Design color scheme
T097: Design typography
T098: Add button hover effects
T099: Add card hover effects
T100: Add page transitions
T101: Add modal animations
```

### Polish Phase (T107-T112)

```bash
# All optimization tasks can run in parallel:
T107: Add image optimization
T108: Implement code splitting
T109: Add client-side caching
T110: Add performance monitoring
T111: Update README.md
T112: Update quickstart.md
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T011)
2. Complete Phase 2: Foundational (T012-T033)
3. Complete Phase 3: User Story 1 (T034-T047)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Add User Story 5 → Test independently → Deploy/Demo
7. Complete Polish → Final production release

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (T034-T047)
   - Developer B: User Story 2 (T048-T062)
   - Developer C: User Story 3 (T063-T074)
3. After P1 stories complete:
   - Developer A: User Story 4 (T075-T095)
   - Developer B: User Story 5 (T096-T106)
4. All: Polish phase (T107-T122)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing (TDD approach)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- CSV import must be completed before frontend development (data dependency)
- Insforge MCP connection must be validated before starting user stories
