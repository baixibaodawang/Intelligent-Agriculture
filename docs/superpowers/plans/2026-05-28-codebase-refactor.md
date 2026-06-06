# Codebase Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve maintainability of the full-stack MVP without changing user-facing behavior.

**Architecture:** Keep the existing Vue/Spring Boot split. Add thin normalization and DTO boundaries where data crosses module or API edges.

**Tech Stack:** Vue3, Pinia, Axios, Spring Boot, MyBatis, MySQL, Node test runner, Maven.

---

### Task 1: Add Refactor Guard Tests

**Files:**
- Create: `client/tests/refactor.test.js`
- Create: `tests/refactor-source.test.js`

- [x] Write failing tests for monitor data normalization, source boundaries, DTOs, sanitized exception handling, and Maven dependency coordinates.
- [x] Run tests and confirm failures point to missing modules and missing DTOs.

### Task 2: Refactor Front-End Data Boundaries

**Files:**
- Create: `client/src/api/mockData.js`
- Create: `client/src/utils/storage.js`
- Create: `client/src/utils/monitorData.js`
- Modify: `client/src/api/*.js`
- Modify: `client/src/stores/device.js`
- Modify: `client/src/stores/user.js`
- Modify: `client/src/views/MonitorView.vue`

- [x] Centralize mock data.
- [x] Centralize user storage helpers.
- [x] Normalize backend monitor, device, and alert rows before rendering.
- [x] Remove page-local hardcoded monitor devices and alerts.
- [x] Remove resize listener on component unmount.

### Task 3: Refactor Back-End API Boundaries

**Files:**
- Create: `backend/src/main/java/com/agri/dto/DashboardOverviewResponse.java`
- Create: `backend/src/main/java/com/agri/dto/DashboardNavItem.java`
- Create: `backend/src/main/java/com/agri/dto/AiChatResponse.java`
- Create: `backend/src/main/java/com/agri/dto/AiRecognizeResponse.java`
- Modify: `backend/src/main/java/com/agri/service/DashboardService.java`
- Modify: `backend/src/main/java/com/agri/service/AiService.java`
- Modify: `backend/src/main/java/com/agri/exception/GlobalExceptionHandler.java`
- Modify: `backend/pom.xml`

- [x] Replace `Map<String, Object>` response shapes with DTOs.
- [x] Sanitize generic exception responses and log server details.
- [x] Update MySQL dependency to the current Maven coordinate.

### Task 4: Verify

**Commands:**
- `npm.cmd test --prefix client`
- `node --test tests/backend-source.test.js tests/refactor-source.test.js`
- `npm.cmd run build --prefix client`
- `mvn -DskipTests package`

- [x] Run all verification commands.
- [x] Restart the Spring Boot service if backend code changed.
- [x] Smoke test login and monitor APIs through the Vite proxy.
