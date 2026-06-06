import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('clean architecture documents and backend packages exist', () => {
  for (const file of [
    'docs/superpowers/specs/2026-05-29-clean-architecture-design.md',
    'docs/superpowers/plans/2026-05-29-clean-architecture-refactor.md',
    'docs/CLEAN_ARCHITECTURE_REFACTOR.md',
    'backend/src/main/java/com/agri/application/auth/AuthUseCase.java',
    'backend/src/main/java/com/agri/application/ai/AiUseCase.java',
    'backend/src/main/java/com/agri/application/monitor/MonitorUseCase.java',
    'backend/src/main/java/com/agri/application/dashboard/DashboardUseCase.java',
    'backend/src/main/java/com/agri/application/course/CourseUseCase.java',
    'backend/src/main/java/com/agri/application/device/DeviceUseCase.java',
    'backend/src/main/java/com/agri/application/alert/AlertUseCase.java',
    'backend/src/main/java/com/agri/application/system/SystemUseCase.java',
    'backend/src/main/java/com/agri/domain/repository/UserRepository.java',
    'backend/src/main/java/com/agri/domain/repository/EnvironmentDataRepository.java',
    'backend/src/main/java/com/agri/infrastructure/persistence/MyBatisUserRepository.java',
    'backend/src/main/java/com/agri/interfaces/web/AuthController.java',
  ]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }
})

test('active web controllers depend on application use cases instead of legacy service layer', () => {
  for (const controller of [
    'backend/src/main/java/com/agri/interfaces/web/AuthController.java',
    'backend/src/main/java/com/agri/interfaces/web/AiController.java',
    'backend/src/main/java/com/agri/interfaces/web/DashboardController.java',
    'backend/src/main/java/com/agri/interfaces/web/MonitorController.java',
    'backend/src/main/java/com/agri/interfaces/web/CourseController.java',
    'backend/src/main/java/com/agri/interfaces/web/DeviceController.java',
    'backend/src/main/java/com/agri/interfaces/web/AlertController.java',
    'backend/src/main/java/com/agri/interfaces/web/SystemController.java',
  ]) {
    const source = read(controller)
    assert.match(source, /package com\.agri\.interfaces\.web;/)
    assert.match(source, /com\.agri\.application\./)
    assert.doesNotMatch(source, /com\.agri\.service\./)
  }
})

test('domain repositories are framework independent ports', () => {
  for (const repository of [
    'backend/src/main/java/com/agri/domain/repository/UserRepository.java',
    'backend/src/main/java/com/agri/domain/repository/QaRecordRepository.java',
    'backend/src/main/java/com/agri/domain/repository/CourseRepository.java',
    'backend/src/main/java/com/agri/domain/repository/DeviceRepository.java',
    'backend/src/main/java/com/agri/domain/repository/AlertRepository.java',
    'backend/src/main/java/com/agri/domain/repository/EnvironmentDataRepository.java',
  ]) {
    const source = read(repository)
    assert.doesNotMatch(source, /org\.apache\.ibatis/)
    assert.doesNotMatch(source, /org\.springframework/)
  }
})

test('front-end exposes app shared features pages boundaries while preserving compatibility', () => {
  for (const file of [
    'client/src/app/bootstrap.js',
    'client/src/app/router/index.js',
    'client/src/app/plugins/element-plus.js',
    'client/src/shared/api/request.js',
    'client/src/shared/utils/storage.js',
    'client/src/features/auth/api.js',
    'client/src/features/monitor/store.js',
    'client/src/features/system/api.js',
    'client/src/pages/HomePage.vue',
    'client/src/pages/MonitorPage.vue',
  ]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} should exist`)
  }

  const main = read('client/src/main.js')
  const oldRouter = read('client/src/router/index.js')
  assert.match(main, /app\/bootstrap/)
  assert.match(oldRouter, /app\/router/)
})

test('architecture docs describe dependency direction and migration policy', () => {
  const doc = read('docs/CLEAN_ARCHITECTURE_REFACTOR.md')
  assert.match(doc, /Controller -> Application Use Case -> Domain Repository Interface -> Infrastructure Repository/)
  assert.match(doc, /行为不变/)
  assert.match(doc, /兼容/)
})

test('mysql connection allows public key retrieval for MySQL 8 local development', () => {
  const yml = read('backend/src/main/resources/application.yml')
  assert.match(yml, /allowPublicKeyRetrieval=true/)
})

test('legacy service layer is a thin compatibility facade over application use cases', () => {
  for (const service of [
    'backend/src/main/java/com/agri/service/AuthService.java',
    'backend/src/main/java/com/agri/service/AiService.java',
    'backend/src/main/java/com/agri/service/CourseService.java',
    'backend/src/main/java/com/agri/service/DeviceService.java',
    'backend/src/main/java/com/agri/service/AlertService.java',
    'backend/src/main/java/com/agri/service/MonitorService.java',
    'backend/src/main/java/com/agri/service/DashboardService.java',
    'backend/src/main/java/com/agri/service/SystemService.java',
  ]) {
    const source = read(service)
    assert.match(source, /com\.agri\.application\./)
    assert.doesNotMatch(source, /com\.agri\.mapper\./)
  }
})
