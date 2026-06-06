import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
}

test('device CRUD is exposed through clean architecture layers', () => {
  const controller = read('backend/src/main/java/com/agri/interfaces/web/DeviceController.java')
  const useCase = read('backend/src/main/java/com/agri/application/device/DeviceUseCase.java')
  const repository = read('backend/src/main/java/com/agri/domain/repository/DeviceRepository.java')
  const mapper = read('backend/src/main/java/com/agri/mapper/DeviceMapper.java')

  assert.match(controller, /@PostMapping\s*\n\s*public Result/)
  assert.match(controller, /@DeleteMapping\("\/{id}"\)/)
  assert.match(useCase, /Device create\(Device device\)/)
  assert.match(useCase, /void delete\(Long id\)/)
  assert.match(repository, /int insert\(Device device\)/)
  assert.match(repository, /int deleteWithRelatedData\(Long id\)/)
  assert.match(mapper, /@Insert/)
  assert.match(mapper, /@Delete/)
})

test('monitor page lets users add and delete devices', () => {
  const api = read('client/src/api/device.js')
  const store = read('client/src/stores/device.js')
  const monitorView = read('client/src/views/MonitorView.vue')

  assert.match(api, /createDevice/)
  assert.match(api, /deleteDevice/)
  assert.match(store, /addDevice/)
  assert.match(store, /removeDevice/)
  assert.match(monitorView, /class="device-form"/)
  assert.match(monitorView, /handleAddDevice/)
  assert.match(monitorView, /handleDeleteDevice/)
})
