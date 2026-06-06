<script setup>
import AppLayout from '../components/AppLayout.vue'
import { generatedImages } from '../assets/generatedImages'

const values = [
  {
    title: '技术落地',
    text: '把传感器、数据看板、AI识别和课程活动组合成真实可操作的学习场景。',
  },
  {
    title: '科普育人',
    text: '让学生从观察、提问、记录、实验中理解农业科技，而不是只听概念。',
  },
  {
    title: '科技助农',
    text: '用低成本设备和AI农技问答帮助农户做环境判断、病虫害初筛和农事记录。',
  },
  {
    title: '乡村振兴',
    text: '把校园劳动教育、乡村示范田和公益课程连接起来，形成可复制的助学助农路径。',
  },
]

const learningPath = [
  '看见数据：温度、湿度、光照和土壤湿度实时呈现',
  '理解原理：把物联网、AI识别和农业生长知识拆成课程',
  '动手实践：在校园农场、实验箱、示范田完成观察与任务',
  '服务乡村：把学生作品、农技建议和示范经验带回真实生产',
]

const roles = [
  {
    title: '前端体验组',
    text: '负责平台页面、数据可视化、互动考试、AI问答和课程入口体验。',
    image: generatedImages.projectScienceEducation,
  },
  {
    title: '后端与数据组',
    text: '负责登录、课程、监测数据、问答记录、MQTT与第三方AI接口预留。',
    image: generatedImages.aiChatModel,
  },
  {
    title: '农业课程组',
    text: '把种植、植保、水肥和农事管理转化为学生能理解的实验任务。',
    image: generatedImages.projectSmartFarm,
  },
  {
    title: '乡村实践组',
    text: '对接学校、合作社和示范田，把平台能力放进真实教学与助农现场。',
    image: generatedImages.projectRuralRevival,
  },
]

const partners = ['乡村学校', '农业农村局', '高校农学院', '科技企业', '公益基金会', '村级合作社']
</script>

<template>
  <AppLayout>
    <section class="about-hero-rich" v-reveal>
      <div>
        <p class="section-kicker">ABOUT US</p>
        <h1>让农业科技被看见、被学会、被带回乡村</h1>
        <p>
          智慧农业AI科普助学平台不是单纯展示技术，而是把校园课程、农场数据、AI问答和乡村实践串成一条完整学习链路。学生能在这里理解新农人的技术工具，农户也能用低门槛方式获得农技辅助。
        </p>
        <div class="about-hero-actions">
          <span>可看</span>
          <span>可学</span>
          <span>可实操</span>
          <span>可复制</span>
        </div>
      </div>
      <img :src="generatedImages.homeRuralField" alt="智慧农业乡村实践场景" />
    </section>

    <section class="about-value-grid" v-reveal>
      <article v-for="value in values" :key="value.title" class="page-card about-value-card">
        <span>{{ value.title }}</span>
        <p>{{ value.text }}</p>
      </article>
    </section>

    <section class="about-story page-card" v-reveal>
      <div class="about-story-copy">
        <p class="section-kicker">PROJECT STORY</p>
        <h2>我们想解决的，不只是“会不会用AI”</h2>
        <p>
          很多学生接触农业仍停留在课本和参观，很多农户接触数字技术又被成本、设备和使用门槛拦住。这个平台把两端放到同一张桌上：学生通过真实数据学习，农户通过轻量工具受益，学校和乡村共同沉淀可复用课程。
        </p>
      </div>
      <div class="about-path">
        <div v-for="item in learningPath" :key="item">
          <i></i>
          <span>{{ item }}</span>
        </div>
      </div>
    </section>

    <section class="about-role-section" v-reveal>
      <div class="section-title">
        <p class="section-kicker">TEAM SYSTEM</p>
        <h2>团队如何协作</h2>
        <span>项目需要技术、课程、农业和乡村组织一起工作，每个角色都对最终落地负责。</span>
      </div>
      <div class="about-role-grid">
        <article v-for="role in roles" :key="role.title" class="about-role-card">
          <img :src="role.image" :alt="role.title" />
          <div>
            <strong>{{ role.title }}</strong>
            <p>{{ role.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="partner-grid page-card about-partners" v-reveal>
      <div>
        <p class="section-kicker">ECOSYSTEM</p>
        <h2>合作生态</h2>
        <p>平台未来可与学校课程、政府科普项目、高校农学院、科技企业和村级合作社协同建设。</p>
      </div>
      <div>
        <span v-for="partner in partners" :key="partner">{{ partner }}</span>
      </div>
    </section>
  </AppLayout>
</template>
