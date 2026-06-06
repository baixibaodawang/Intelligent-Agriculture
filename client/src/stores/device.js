import { defineStore } from 'pinia'
import { getAlerts } from '../api/alert'
import { getDashboardOverview } from '../api/dashboard'
import { createDevice, deleteDevice, getDevices, sendDeviceCommand } from '../api/device'
import { getLatestMonitorData, getMonitorHistory } from '../api/monitor'
import { normalizeAlertRows, normalizeDeviceRows, normalizeHistoryData } from '../utils/monitorData'

const MONITOR_DATA_CACHE_TTL = 10000

export const useDeviceStore = defineStore('device', {
  state: () => ({
    // 当前环境数据用于监测页指标卡，也可由 MQTT/SSE 实时数据覆盖。
    environmentData: {
      airTemperature: 26.4,
      airHumidity: 68,
      soilHumidity: 42,
      lightIntensity: 18600,
      updatedAt: '',
    },
    // 近 7 天历史数据用于 ECharts 折线图。
    historyData: [],
    // 设备、告警和首页总览均支持“后端真实接口 + 前端模拟兜底”。
    devices: [],
    alerts: [],
    dashboardOverview: null,
    monitorLoadedAt: 0,
  }),
  actions: {
    async loadMonitorData(force = false) {
      const hasWarmData = this.historyData.length > 0 && this.devices.length > 0
      const isFresh = Date.now() - this.monitorLoadedAt < MONITOR_DATA_CACHE_TTL
      if (!force && hasWarmData && isFresh) {
        return
      }

      const [latest, history, devices, alerts] = await Promise.all([
        getLatestMonitorData(),
        getMonitorHistory(),
        getDevices(),
        getAlerts(),
      ])
      this.environmentData = {
        ...latest,
        updatedAt: latest.updatedAt || latest.createdAt || new Date().toLocaleString(),
      }
      this.historyData = normalizeHistoryData(history)
      this.devices = normalizeDeviceRows(devices)
      this.alerts = normalizeAlertRows(alerts)
      this.monitorLoadedAt = Date.now()
    },
    async loadDashboardOverview() {
      this.dashboardOverview = await getDashboardOverview()
      return this.dashboardOverview
    },
    async controlDevice(id, action) {
      return sendDeviceCommand(id, action)
    },
    async addDevice(payload) {
      await createDevice(payload)
      await this.loadMonitorData(true)
    },
    async removeDevice(id) {
      await deleteDevice(id)
      await this.loadMonitorData(true)
    },
    updateRealtimeData(payload) {
      this.environmentData = { ...this.environmentData, ...payload, updatedAt: new Date().toLocaleString() }
    },
  },
})
