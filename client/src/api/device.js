import request from './request'
import { shouldUseMockFallback } from './fallback'
import { mockDevices } from './mockData'

let localMockDevices = mockDevices.map((device) => ({ ...device }))

function createMockDevice(device) {
  return {
    id: Date.now(),
    siteId: device.siteId || 1,
    deviceCode: device.deviceCode || `MOCK-${Date.now()}`,
    deviceName: device.deviceName,
    areaName: device.areaName || '未设置区域',
    deviceType: device.deviceType || 'SENSOR',
    status: device.status || 'ONLINE',
    batteryLevel: device.batteryLevel ?? 100,
  }
}

export async function getDevices() {
  try {
    return await request.get('/devices', { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return localMockDevices
  }
}

export async function createDevice(device) {
  try {
    return await request.post('/devices', device, { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    const createdDevice = createMockDevice(device)
    localMockDevices = [createdDevice, ...localMockDevices]
    return createdDevice
  }
}

export async function deleteDevice(id) {
  try {
    return await request.delete(`/devices/${id}`, { silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    localMockDevices = localMockDevices.filter((device) => device.id !== id)
    return 'MOCK_DELETED'
  }
}

export async function sendDeviceCommand(id, action) {
  try {
    return await request.post(`/devices/${id}/command`, null, { params: { action }, silent: true })
  } catch (error) {
    if (!shouldUseMockFallback(error)) throw error
    return { deviceId: id, action, status: 'MOCK_ACCEPTED' }
  }
}
