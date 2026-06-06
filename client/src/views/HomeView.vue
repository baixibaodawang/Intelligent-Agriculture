<script setup>
import { computed, ref } from 'vue'
import AppLayout from '../components/AppLayout.vue'
import { generatedImages } from '../assets/generatedImages'

const activeScene = ref(0)

const carouselScenes = [
  {
    title: '校园智慧农场',
    tag: '教育助学',
    image: generatedImages.homeCampusFarm,
    desc: '把劳动教育、AI科普和物联网监测放进校园，让学生能观察、记录、提问和实践。',
    metrics: ['12套实验箱', '480人次课程', '36份观察记录'],
    path: '/course',
  },
  {
    title: '乡村助农示范田',
    tag: '科技助农',
    image: generatedImages.homeRuralField,
    desc: '用低成本传感器和AI农技助手辅助农户判断水肥、光照和病虫害风险。',
    metrics: ['7天趋势监测', '4类环境指标', '2类控制预留'],
    path: '/monitor',
  },
  {
    title: 'AI农技问答站',
    tag: 'AI服务',
    image: generatedImages.homeAiStation,
    desc: '图片识别和文字问答两种入口，后续可接入农业图像识别API与大模型知识库。',
    metrics: ['图片上传', '文字问答', '结果归档'],
    path: '/aiHelper',
  },
]

const currentScene = computed(() => carouselScenes[activeScene.value])

const projectSections = [
  {
    title: '技术落地：把智慧农业做成看得见的实践场景',
    label: 'SMART FARM',
    image: generatedImages.projectSmartFarm,
    text: '平台围绕校园温室、屋顶农场和乡村示范田，把传感器监测、设备控制、数据看板和AI问答组织成一条完整学习链路。学生看到的不只是概念，而是空气温湿度、土壤湿度、光照变化和农事提醒这些真实农业数据。',
    points: ['环境数据可视化', '设备控制接口预留', '适合校园与乡村复制'],
  },
  {
    title: '科普育人：让学生从观察走向提问和实操',
    label: 'SCIENCE EDUCATION',
    image: generatedImages.projectScienceEducation,
    text: '课程中心、AI农技助手和实践记录共同服务劳动教育、科学课和科创社团。学生可以先学习农业科普课程，再到监测页观察数据，最后通过AI助手提出问题，形成“学、看、问、做”的闭环。',
    points: ['分层农业课程', 'AI问答演示', '研学实践入口'],
  },
  {
    title: '乡村振兴：为农户提供轻量化智慧农业入口',
    label: 'RURAL REVITALIZATION',
    image: generatedImages.projectRuralRevival,
    text: '第一版先用模拟数据和数据库打通业务流程，后续可逐步接入真实物联网设备、MQTT实时数据、AI病虫害识别和农技知识库，让项目从展示平台成长为可落地的公益助农工具。',
    points: ['低成本设备接入', '农技咨询服务', '公益助学与助农结合'],
  },
]

const entryCards = [
  {
    title: '查看农场数据',
    label: 'Monitor',
    text: '进入智慧农场监测页，查看温湿度、土壤湿度、光照趋势和设备状态，理解智慧农业如何用数据指导农事。',
    path: '/monitor',
    image: generatedImages.entryMonitor,
  },
  {
    title: '体验AI农技',
    label: 'AI Helper',
    text: '上传作物图片或输入农业问题，体验病虫害识别、种植建议和农业知识问答的基础流程。',
    path: '/aiHelper',
    image: generatedImages.entryAiHelper,
  },
  {
    title: '学习科普课程',
    label: 'Course',
    text: '进入课程中心，按学段查看农业科普、物联网监测、无土栽培和AI农业实训内容。',
    path: '/course',
    image: generatedImages.entryCourse,
  },
]

</script>

<template>
  <AppLayout>
    <section class="home-showcase" v-reveal>
      <div class="showcase-copy" v-reveal="'left'">
        <p class="section-kicker">INTERACTIVE PLATFORM</p>
        <h1>智慧农业AI科普助学平台</h1>
        <p>通过轮播场景、实时指标、科普入口和AI互动，把平台从静态展示升级成可探索的农业科技助学系统。</p>
        <div class="showcase-actions">
          <RouterLink :to="currentScene.path">进入{{ currentScene.title }}</RouterLink>
          <RouterLink to="/about">查看项目理念</RouterLink>
        </div>
      </div>

      <div class="interactive-carousel" v-reveal="'right'">
        <el-carousel v-model="activeScene" height="360px" indicator-position="outside" arrow="always">
          <el-carousel-item v-for="scene in carouselScenes" :key="scene.title">
            <article class="carousel-scene" :style="{ backgroundImage: `url(${scene.image})` }">
              <div>
                <span>{{ scene.tag }}</span>
                <h2>{{ scene.title }}</h2>
                <p>{{ scene.desc }}</p>
              </div>
            </article>
          </el-carousel-item>
        </el-carousel>

      </div>
    </section>

    <section class="project-intro-list">
      <article v-for="item in projectSections" :key="item.title" class="project-intro-card" v-reveal>
        <img :src="item.image" :alt="item.title" />
        <div>
          <p class="section-kicker">{{ item.label }}</p>
          <h2>{{ item.title }}</h2>
          <p>{{ item.text }}</p>
          <ul>
            <li v-for="point in item.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </article>
    </section>

    <section class="scenario-section" v-reveal>
      <div class="section-title compact scenario-title">
        <p class="section-kicker">SCENARIO MAP</p>
        <h2>从一个入口进入不同农业科技场景</h2>
        <span>不再把入口挤成小卡片，而是按“看数据、问AI、学课程”的学习路径展开，让用户知道每个页面能完成什么。</span>
      </div>

      <div class="scenario-feature-list">
        <RouterLink v-for="entry in entryCards" :key="entry.title" :to="entry.path" class="scenario-feature-card" v-reveal>
          <img :src="entry.image" :alt="entry.title" />
          <div>
            <span>{{ entry.label }}</span>
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.text }}</p>
            <strong>进入场景</strong>
          </div>
        </RouterLink>
      </div>
    </section>

  </AppLayout>
</template>
