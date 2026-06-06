# Clean Architecture Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep current product behavior unchanged while introducing clear backend and frontend clean architecture boundaries.

**Architecture:** Backend controllers depend on application use cases, use cases depend on domain repository interfaces, and infrastructure adapts existing MyBatis mappers. Frontend app code moves toward `app/shared/features/pages` boundaries while preserving route paths and imports through compatibility.

**Tech Stack:** Java 8, Spring Boot 2.7, MyBatis, MySQL, Vue3, Vite, Pinia, Axios, Element Plus, ECharts.

---

### Task 1: Add Architecture Guard Tests

**Files:**
- Create: `tests/clean-architecture-source.test.js`

- [ ] Write static tests requiring backend `application/domain/infrastructure/interfaces` packages and frontend `app/shared/features/pages` folders.
- [ ] Assert controllers import application use cases instead of old service classes.
- [ ] Assert domain repository interfaces do not import MyBatis or Spring.
- [ ] Run `node --test tests\clean-architecture-source.test.js` and confirm failure.

### Task 2: Backend Domain and Infrastructure Repositories

**Files:**
- Create: `backend/src/main/java/com/agri/domain/repository/*.java`
- Create: `backend/src/main/java/com/agri/infrastructure/persistence/*RepositoryImpl.java`

- [ ] Create repository interfaces for user, course, device, alert, monitor data, and QA records.
- [ ] Implement each repository by delegating to existing MyBatis mappers.
- [ ] Keep entity and DTO shapes unchanged.

### Task 3: Backend Application Use Cases

**Files:**
- Create: `backend/src/main/java/com/agri/application/*/*UseCase.java`
- Modify: old `backend/src/main/java/com/agri/service/*.java`

- [ ] Move use-case orchestration into application classes.
- [ ] Preserve cache annotations on read-heavy use cases.
- [ ] Convert old services into thin compatibility facades where tests still reference them.

### Task 4: Backend Interfaces and Infrastructure Packages

**Files:**
- Move package declarations for controllers to `com.agri.interfaces.web`.
- Move config/realtime classes to `com.agri.infrastructure.*`.
- Modify imports in `AgriApplication`, MQTT subscriber, and controllers.

- [ ] Controllers depend on application use cases.
- [ ] Existing endpoint paths remain unchanged.
- [ ] Mapper scanning remains `com.agri.mapper`.

### Task 5: Frontend Feature Boundaries

**Files:**
- Create: `client/src/app/router/index.js`
- Create: `client/src/app/plugins/element-plus.js`
- Create: `client/src/shared/*`
- Create: `client/src/features/*`
- Create: `client/src/pages/*`

- [ ] Move new source of truth into app/shared/features/pages.
- [ ] Keep old files as compatibility re-exports when useful.
- [ ] Preserve route paths and page behavior.

### Task 6: Docs and Verification

**Files:**
- Modify: `docs/ARCHITECTURE.md`
- Modify: `docs/FILE_STRUCTURE.md`
- Create: `docs/CLEAN_ARCHITECTURE_REFACTOR.md`

- [ ] Document new folder structure, dependency direction, and migration policy.
- [ ] Run all Node source tests.
- [ ] Run frontend tests and build.
- [ ] Run Maven tests and package.
- [ ] Restart services and smoke test login, health, and monitor history.
