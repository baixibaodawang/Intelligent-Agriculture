import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function read(path) {
  return readFileSync(new URL(path, import.meta.url), 'utf8')
}

test('router exposes login and platform pages with auth guard', () => {
  const router = read('../src/router/index.js')

  for (const route of ['/login', '/home', '/monitor', '/aiHelper', '/encyclopedia', '/course', '/about']) {
    assert.match(router, new RegExp(`path:\\s*['"]${route}['"]`))
  }

  assert.match(router, /beforeEach/)
  assert.match(router, /isLoggedIn/)
})

test('front-end uses Pinia stores for user and device data', () => {
  const userStore = read('../src/stores/user.js')
  const deviceStore = read('../src/stores/device.js')
  const bootstrap = read('../src/app/bootstrap.js')
  const reveal = read('../src/utils/reveal.js')

  assert.match(bootstrap, /createPinia/)
  assert.match(bootstrap, /installReveal/)
  assert.match(reveal, /IntersectionObserver/)
  assert.match(userStore, /login/)
  assert.match(userStore, /startDemoSession/)
  assert.match(userStore, /logout/)
  assert.match(deviceStore, /environmentData/)
  assert.match(deviceStore, /historyData/)
})

test('axios API layer contains auth, monitor, course, and AI placeholders', () => {
  const request = read('../src/api/request.js')
  const fallback = read('../src/api/fallback.js')
  const auth = read('../src/api/auth.js')
  const monitor = read('../src/api/monitor.js')
  const ai = read('../src/api/ai.js')
  const course = read('../src/api/course.js')
  const dashboard = read('../src/api/dashboard.js')
  const device = read('../src/api/device.js')
  const alert = read('../src/api/alert.js')

  assert.match(request, /axios\.create/)
  assert.match(request, /interceptors\.response/)
  assert.match(request, /isBusinessError/)
  assert.match(fallback, /shouldUseMockFallback/)
  assert.match(auth, /\/auth\/login/)
  assert.match(monitor, /\/monitor\/latest/)
  assert.match(course, /\/courses/)
  assert.match(dashboard, /\/dashboard\/overview/)
  assert.match(device, /\/devices/)
  assert.match(device, /localMockDevices/)
  assert.match(device, /createMockDevice/)
  assert.match(alert, /\/alerts/)
  assert.match(ai, /API/)
})

test('core pages keep required interactive business modules', () => {
  const monitor = read('../src/views/MonitorView.vue')
  const aiHelper = read('../src/views/AiHelperView.vue')
  const encyclopedia = read('../src/views/EncyclopediaView.vue')
  const course = read('../src/views/CourseView.vue')

  assert.match(monitor, /echarts/)
  assert.match(monitor, /handleAddDevice/)
  assert.match(monitor, /handleDeleteDevice/)
  assert.match(aiHelper, /el-upload/)
  assert.match(aiHelper, /ai-ability-carousel/)
  assert.match(aiHelper, /ai-tool-tabs/)
  assert.match(aiHelper, /activeTool/)
  assert.match(encyclopedia, /pestEncyclopedia/)
  assert.match(encyclopedia, /cropProfiles/)
  assert.match(encyclopedia, /diseaseEncyclopedia/)
  assert.match(encyclopedia, /nutrientDisorders/)
  assert.match(encyclopedia, /农业百科/)
  assert.match(encyclopedia, /农业综合百科/)
  assert.match(encyclopedia, /缺素/)
  assert.match(encyclopedia, /pestResourceLibraries/)
  assert.match(encyclopedia, /pest-visual/)
  assert.match(encyclopedia, /发生规律/)
  assert.match(encyclopedia, /昆虫害虫/)
  assert.match(aiHelper, /v-reveal/)
  assert.doesNotMatch(aiHelper, /ai-timeline/)
  assert.match(course, /selectCategory/)
  assert.match(course, /filteredCourses/)
  assert.match(course, /course-video-card/)
  assert.match(course, /小小气象观察员/)
  assert.match(course, /MQTT数据上报演示/)
  assert.match(course, /病虫害早期识别与处理/)
  assert.match(course, /examBank/)
  assert.match(course, /currentExamQuestions/)
  assert.match(course, /submitExam/)
  assert.match(course, /20 题/)
})

test('home, course, about, and login pages match platform positioning', () => {
  const home = read('../src/views/HomeView.vue')
  const course = read('../src/views/CourseView.vue')
  const about = read('../src/views/AboutView.vue')
  const login = read('../src/views/LoginView.vue')

  assert.match(home, /home-showcase/)
  assert.match(home, /v-reveal/)
  assert.doesNotMatch(home, /01\s*\/\s*Monitor/)
  assert.doesNotMatch(home, /02\s*\/\s*AI Helper/)
  assert.doesNotMatch(home, /03\s*\/\s*Course/)
  assert.doesNotMatch(home, /carousel-metrics/)
  assert.match(course, /v-reveal/)
  assert.match(course, /科普课程中心/)
  assert.match(course, /视频播放容器/)
  assert.match(about, /about-hero-rich/)
  assert.match(about, /让农业科技被看见/)
  assert.match(login, /login-feature-strip/)
})

test('pages include richer product UI modules beyond simple cards', () => {
  const layout = read('../src/components/AppLayout.vue')
  const home = read('../src/views/HomeView.vue')
  const monitor = read('../src/views/MonitorView.vue')
  const encyclopedia = read('../src/views/EncyclopediaView.vue')
  const course = read('../src/views/CourseView.vue')
  const about = read('../src/views/AboutView.vue')
  const login = read('../src/views/LoginView.vue')

  assert.match(layout, /layout-sidebar/)
  assert.match(layout, /layout-topbar/)
  assert.match(home, /project-intro-list/)
  assert.match(home, /project-intro-card/)
  assert.match(home, /scenario-section/)
  assert.match(home, /scenario-feature-card/)
  assert.doesNotMatch(home, /roadmap-panel/)
  assert.match(monitor, /alarm-list/)
  assert.match(monitor, /device-table/)
  assert.match(encyclopedia, /encyclopedia-hero/)
  assert.match(course, /course-filter/)
  assert.match(course, /achievement-wall/)
  assert.match(course, /achievement-card/)
  assert.match(course, /exam-center/)
  assert.match(course, /分层能力考试/)
  assert.match(about, /partner-grid/)
  assert.match(about, /about-role-grid/)
  assert.match(about, /about-path/)
  assert.match(login, /login-feature-strip/)
})

test('visual assets are generated locally instead of external stock URLs', () => {
  const home = read('../src/views/HomeView.vue')
  const aiHelper = read('../src/views/AiHelperView.vue')
  const encyclopedia = read('../src/views/EncyclopediaView.vue')
  const course = read('../src/views/CourseView.vue')
  const styles = read('../src/styles/main.css')
  const generatedImages = read('../src/assets/generatedImages.js')

  for (const source of [home, aiHelper, encyclopedia, course, styles]) {
    assert.doesNotMatch(source, /images\.unsplash/)
    assert.doesNotMatch(source, /auto=format/)
  }

  assert.match(generatedImages, /courseSeedTech/)
  assert.match(generatedImages, /homeCampusFarm/)
  assert.match(generatedImages, /loginHero/)
  assert.match(generatedImages, /pestAtlas/)
})

test('encyclopedia categories contain at least ten entries each', () => {
  const data = read('../src/data/pestEncyclopedia.js')

  for (const exportName of ['pestEncyclopedia', 'cropProfiles', 'diseaseEncyclopedia', 'nutrientDisorders']) {
    const start = data.indexOf(`export const ${exportName} = [`)
    assert.notEqual(start, -1, `${exportName} export should exist`)
    const nextExport = data.indexOf('\nexport const ', start + 1)
    const section = data.slice(start, nextExport === -1 ? data.length : nextExport)
    const count = (section.match(/key:\s*'/g) || []).length
    assert.ok(count >= 10, `${exportName} should have at least 10 entries, got ${count}`)
  }
})
