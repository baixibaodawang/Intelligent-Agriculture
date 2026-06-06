export const mockLatestData = {
  airTemperature: 26.4,
  airHumidity: 68,
  soilHumidity: 42,
  lightIntensity: 18600,
  updatedAt: new Date().toLocaleString(),
}

export const mockHistoryData = [
  { date: '周一', airTemperature: 24, airHumidity: 70, soilHumidity: 48, lightIntensity: 12800 },
  { date: '周二', airTemperature: 25, airHumidity: 69, soilHumidity: 46, lightIntensity: 14600 },
  { date: '周三', airTemperature: 27, airHumidity: 65, soilHumidity: 44, lightIntensity: 17200 },
  { date: '周四', airTemperature: 28, airHumidity: 62, soilHumidity: 43, lightIntensity: 19800 },
  { date: '周五', airTemperature: 27, airHumidity: 66, soilHumidity: 42, lightIntensity: 18600 },
  { date: '周六', airTemperature: 26, airHumidity: 68, soilHumidity: 45, lightIntensity: 16300 },
  { date: '周日', airTemperature: 25, airHumidity: 71, soilHumidity: 47, lightIntensity: 13900 },
]

export const mockDevices = [
  { id: 1, deviceName: '温室环境监测节点', areaName: 'A区番茄架', status: 'ONLINE', batteryLevel: 92 },
  { id: 2, deviceName: '智能滴灌控制器', areaName: 'A区滴灌管线', status: 'ONLINE', batteryLevel: 88 },
  { id: 3, deviceName: '补光灯控制器', areaName: '育苗区', status: 'MAINTENANCE', batteryLevel: 76 },
]

export const mockAlerts = [
  {
    id: 1,
    level: 'WARN',
    title: '补光灯需要维护',
    content: '育苗区补光灯连续30分钟未响应。',
    resolved: false,
    createdAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    level: 'CRITICAL',
    title: '露天监测节点离线',
    content: '示范田东侧监测节点超过2小时未上报数据。',
    resolved: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
]

export const mockCourses = [
  {
    id: 1,
    category: '小学启蒙',
    title: '农业里的黑科技',
    duration: '12分钟',
    level: '入门',
    description: '从种子发芽、无土栽培和智能种植箱认识智慧农业。',
  },
  {
    id: 2,
    category: '小学启蒙',
    title: '小小气象观察员',
    duration: '15分钟',
    level: '启蒙',
    description: '用温湿度和光照记录表观察植物每天的生长变化。',
  },
  {
    id: 3,
    category: '小学启蒙',
    title: '阳台菜园实验课',
    duration: '16分钟',
    level: '实践',
    description: '带学生完成一次简单的盆栽观察和浇水实验。',
  },
  {
    id: 4,
    category: '初中科创',
    title: '物联网与农业监测',
    duration: '18分钟',
    level: '进阶',
    description: '结合理化生知识理解传感器采集数据的基本原理。',
  },
  {
    id: 5,
    category: '初中科创',
    title: '传感器数据变成折线图',
    duration: '22分钟',
    level: '进阶',
    description: '把温湿度、土壤湿度等数据整理成可读的趋势图。',
  },
  {
    id: 6,
    category: '初中科创',
    title: 'AI识别植物病害入门',
    duration: '20分钟',
    level: '实验',
    description: '了解图像识别如何辅助发现叶片斑点、黄化等问题。',
  },
  {
    id: 7,
    category: '职教实训',
    title: '智慧农场搭建实训',
    duration: '32分钟',
    level: '实操',
    description: '从设备接线、数据采集到前端看板完成一次综合实训。',
  },
  {
    id: 8,
    category: '职教实训',
    title: 'MQTT数据上报演示',
    duration: '28分钟',
    level: '实操',
    description: '理解设备消息发布、后端订阅和前端实时展示流程。',
  },
  {
    id: 9,
    category: '职教实训',
    title: '智能温室控制逻辑',
    duration: '26分钟',
    level: '项目',
    description: '围绕灌溉、补光、通风等场景设计自动控制规则。',
  },
  {
    id: 10,
    category: '农户培训',
    title: '水肥一体化基础操作',
    duration: '20分钟',
    level: '应用',
    description: '面向农户讲解滴灌、水肥管理和设备日常维护。',
  },
  {
    id: 11,
    category: '农户培训',
    title: '病虫害早期识别与处理',
    duration: '24分钟',
    level: '应用',
    description: '用图片识别和田间观察结合，形成初步防治建议。',
  },
  {
    id: 12,
    category: '农户培训',
    title: '农事记录与产量预估',
    duration: '18分钟',
    level: '管理',
    description: '通过农事记录、环境数据和销售节点做轻量化经营管理。',
  },
]

export const mockOverview = {
  siteCount: 2,
  deviceCount: 4,
  onlineDeviceCount: 2,
  unresolvedAlertCount: 2,
  courseCount: 12,
  highlights: [
    { title: '技术落地', key: 'IoT', description: '预留 MQTT、SSE 和设备控制闭环' },
    { title: '科普育人', key: 'Course', description: '课程、章节、实践活动独立建模' },
    { title: '乡村振兴', key: 'PublicGood', description: '校园和乡村示范田双场景复制' },
  ],
}
