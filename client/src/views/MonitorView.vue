<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { LineChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ElMessage } from 'element-plus/es/components/message/index.mjs'
import AppLayout from '../components/AppLayout.vue'
import { useDeviceStore } from '../stores/device'
import { formatSensorValue } from '../utils/format'
import { openMonitorStream } from '../api/monitor'

use([LineChart, GridComponent, LegendComponent, TooltipComponent, CanvasRenderer])

const deviceStore = useDeviceStore()
const chartRef = ref(null)
const showDeviceForm = ref(false)
const addingDevice = ref(false)
const deletingDeviceId = ref(null)
let chart = null
let stream = null
let resizeFrame = 0

// 设备表单只负责前端录入，真实设备联网参数后续可在这里继续扩展。
const deviceForm = reactive({
  deviceName: '',
  areaName: '',
  deviceType: 'SENSOR',
  status: 'ONLINE',
  batteryLevel: '90',
})

const cards = computed(() => [
  { label: '空气温度', value: deviceStore.environmentData.airTemperature, unit: '℃', tone: 'green' },
  { label: '空气湿度', value: deviceStore.environmentData.airHumidity, unit: '%', tone: 'blue' },
  { label: '土壤湿度', value: deviceStore.environmentData.soilHumidity, unit: '%', tone: 'earth' },
  { label: '光照强度', value: deviceStore.environmentData.lightIntensity, unit: 'lux', tone: 'gold' },
])

const alarms = computed(() => deviceStore.alerts)
const devices = computed(() => deviceStore.devices)
const controlActions = [
  {
    name: '灌溉',
    subtitle: 'A区滴灌管线',
    metric: '土壤湿度 47%',
    tone: 'water',
  },
  {
    name: '补光',
    subtitle: '育苗区补光灯',
    metric: '光照 13900lux',
    tone: 'sun',
  },
]

function resetDeviceForm() {
  deviceForm.deviceName = ''
  deviceForm.areaName = ''
  deviceForm.deviceType = 'SENSOR'
  deviceForm.status = 'ONLINE'
  deviceForm.batteryLevel = '90'
}

function resizeHandler() {
  if (resizeFrame) return
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0
    chart?.resize()
  })
}

function renderChart() {
  if (!chartRef.value) return
  chart ||= init(chartRef.value, null, { renderer: 'canvas' })
  const history = deviceStore.historyData
  const dates = []
  const airTemperature = []
  const airHumidity = []
  const soilHumidity = []

  history.forEach((item) => {
    dates.push(item.date)
    airTemperature.push(item.airTemperature)
    airHumidity.push(item.airHumidity)
    soilHumidity.push(item.soilHumidity)
  })

  chart.setOption(
    {
      tooltip: { trigger: 'axis' },
      legend: { top: 0 },
      grid: { left: 40, right: 24, top: 52, bottom: 30 },
      xAxis: { type: 'category', data: dates },
      yAxis: { type: 'value' },
      series: [
        { name: '空气温度', type: 'line', smooth: true, data: airTemperature },
        { name: '空气湿度', type: 'line', smooth: true, data: airHumidity },
        { name: '土壤湿度', type: 'line', smooth: true, data: soilHumidity },
      ],
    },
    true,
  )
}

function controlDevice(name) {
  ElMessage.info(`${name}指令已记录：当前为演示按钮，不执行真实硬件控制。`)
}

async function handleAddDevice() {
  const deviceName = deviceForm.deviceName.trim()
  if (!deviceName) {
    ElMessage.warning('请先填写设备名称')
    return
  }

  const batteryLevel = Number(deviceForm.batteryLevel)
  if (!Number.isFinite(batteryLevel) || batteryLevel < 0 || batteryLevel > 100) {
    ElMessage.warning('电量需要填写 0-100 之间的数字')
    return
  }

  addingDevice.value = true
  try {
    await deviceStore.addDevice({
      siteId: 1,
      deviceName,
      areaName: deviceForm.areaName.trim() || '未设置区域',
      deviceType: deviceForm.deviceType,
      status: deviceForm.status,
      batteryLevel,
    })
    resetDeviceForm()
    showDeviceForm.value = false
    ElMessage.success('设备已添加')
  } catch (error) {
    ElMessage.error(error?.message || '添加设备失败')
  } finally {
    addingDevice.value = false
  }
}

async function handleDeleteDevice(row) {
  if (!row?.id) {
    ElMessage.warning('该设备缺少ID，无法删除')
    return
  }
  const confirmed = window.confirm(`确认删除「${row.name}」吗？关联的模拟监测记录也会同步清理。`)
  if (!confirmed) return

  deletingDeviceId.value = row.id
  try {
    await deviceStore.removeDevice(row.id)
    ElMessage.success('设备已删除')
  } catch (error) {
    ElMessage.error(error?.message || '删除设备失败')
  } finally {
    deletingDeviceId.value = null
  }
}

onMounted(async () => {
  await deviceStore.loadMonitorData()
  renderChart()
  window.addEventListener('resize', resizeHandler)

  try {
    // 后端已预留 MQTT -> SSE 实时推送接口；连接失败不影响模拟数据展示。
    stream = openMonitorStream((payload) => {
      deviceStore.updateRealtimeData(payload)
    })
  } catch {
    stream = null
  }
})

onUnmounted(() => {
  stream?.close()
  window.removeEventListener('resize', resizeHandler)
  if (resizeFrame) cancelAnimationFrame(resizeFrame)
  chart?.dispose()
})
</script>

<template>
  <AppLayout>
    <section class="section-title">
      <p class="section-kicker">FARM MONITOR</p>
      <h1>智慧农场监测页</h1>
      <span>实时环境数据 + 近7天历史数据 + 设备控制占位</span>
    </section>

    <section class="monitor-card-grid">
      <article v-for="card in cards" :key="card.label" class="monitor-card" :class="card.tone">
        <span>{{ card.label }}</span>
        <strong>{{ formatSensorValue(card.value, card.unit) }}</strong>
        <p>更新时间：{{ deviceStore.environmentData.updatedAt || '模拟数据' }}</p>
      </article>
    </section>

    <section class="dashboard-grid">
      <div class="page-card">
        <div class="panel-header">
          <div>
            <p class="section-kicker">7 DAYS</p>
            <h2>近7天历史数据</h2>
          </div>
          <el-button @click="renderChart">刷新图表</el-button>
        </div>
        <div ref="chartRef" class="monitor-chart" />
      </div>

      <aside class="page-card control-panel">
        <div class="control-head">
          <div>
            <p class="section-kicker">CONTROL HUB</p>
            <h2>设备控制台</h2>
          </div>
          <span>演示模式</span>
        </div>

        <div class="control-status">
          <span>当前不执行真实硬件控制</span>
          <strong>MQTT接口已预留</strong>
        </div>

        <div class="control-action-list">
          <article v-for="action in controlActions" :key="action.name" class="control-action" :class="action.tone">
            <div>
              <span>{{ action.subtitle }}</span>
              <strong>{{ action.name }}</strong>
              <small>{{ action.metric }}</small>
            </div>
            <el-button type="primary" @click="controlDevice(action.name)">执行</el-button>
          </article>
        </div>

        <div class="control-log">
          <span>最近指令</span>
          <p>等待设备接入后显示执行回执与耗时。</p>
        </div>
      </aside>
    </section>

    <section class="monitor-extra-grid">
      <div class="page-card alarm-list">
        <h2>告警与农事提醒</h2>
        <article v-for="alarm in alarms" :key="alarm.text">
          <strong>{{ alarm.level }}</strong>
          <span>{{ alarm.text }}</span>
          <small>{{ alarm.time }}</small>
        </article>
      </div>

      <div class="page-card device-table">
        <div class="panel-header device-table-header">
          <div>
            <p class="section-kicker">DEVICE STATUS</p>
            <h2>设备状态</h2>
          </div>
          <el-button type="primary" @click="showDeviceForm = !showDeviceForm">
            {{ showDeviceForm ? '收起' : '添加设备' }}
          </el-button>
        </div>

        <form v-if="showDeviceForm" class="device-form" @submit.prevent="handleAddDevice">
          <el-input v-model="deviceForm.deviceName" placeholder="设备名称，如：温室温湿度节点" />
          <el-input v-model="deviceForm.areaName" placeholder="安装位置，如：A区番茄架" />
          <select v-model="deviceForm.deviceType" class="device-select">
            <option value="SENSOR">传感器</option>
            <option value="CONTROLLER">控制器</option>
            <option value="CAMERA">摄像头</option>
          </select>
          <select v-model="deviceForm.status" class="device-select">
            <option value="ONLINE">在线</option>
            <option value="OFFLINE">离线</option>
            <option value="MAINTENANCE">维护</option>
          </select>
          <el-input v-model="deviceForm.batteryLevel" placeholder="电量 0-100" />
          <el-button type="primary" native-type="submit" :loading="addingDevice">保存设备</el-button>
        </form>

        <el-table :data="devices" stripe>
          <el-table-column prop="name" label="设备" />
          <el-table-column prop="area" label="位置" width="120" />
          <el-table-column prop="status" label="状态" width="100" />
          <el-table-column prop="battery" label="电量/供电" width="120" />
          <el-table-column label="操作" width="96">
            <template #default="{ row }">
              <el-button
                size="small"
                type="danger"
                plain
                :loading="deletingDeviceId === row.id"
                @click="handleDeleteDevice(row)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>
  </AppLayout>
</template>
