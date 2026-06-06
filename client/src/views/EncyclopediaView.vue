<script setup>
import { computed, ref } from 'vue'
import AppLayout from '../components/AppLayout.vue'
import { generatedImages } from '../assets/generatedImages'
import {
  cropProfiles,
  diseaseEncyclopedia,
  nutrientDisorders,
  pestAtlasImage,
  pestEncyclopedia,
  pestResourceLibraries,
} from '../data/pestEncyclopedia'

const knowledgeCategories = [
  { key: 'insects', title: '昆虫害虫', sub: '叶片取食与刺吸', items: pestEncyclopedia },
  { key: 'crops', title: '作物档案', sub: '生长管理与监测', items: cropProfiles },
  { key: 'diseases', title: '作物病害', sub: '真菌/细菌/高湿风险', items: diseaseEncyclopedia },
  { key: 'nutrition', title: '营养缺素', sub: '叶色异常与生理障碍', items: nutrientDisorders },
]

const activeCategory = ref('insects')
const activeItem = ref(pestEncyclopedia[0].key)
const currentCategory = computed(() => knowledgeCategories.find((category) => category.key === activeCategory.value) || knowledgeCategories[0])
const currentItems = computed(() => currentCategory.value.items)
const currentKnowledge = computed(() => currentItems.value.find((item) => item.key === activeItem.value) || currentItems.value[0])
const isInsectCategory = computed(() => activeCategory.value === 'insects')
const atlasPositions = ['0% 0%', '25% 0%', '50% 0%', '75% 0%', '100% 0%', '0% 100%', '25% 100%', '50% 100%', '75% 100%', '100% 100%']
const categoryAtlasMap = {
  crops: generatedImages.cropAtlas,
  diseases: generatedImages.diseaseAtlas,
  nutrition: generatedImages.nutrientAtlas,
}

const currentVisual = computed(() => {
  if (isInsectCategory.value) {
    return {
      image: pestAtlasImage,
      position: currentKnowledge.value.imagePosition,
      className: 'pest-atlas-image',
      label: 'AI识别参考图',
    }
  }

  const currentIndex = Math.max(currentItems.value.findIndex((item) => item.key === currentKnowledge.value.key), 0)
  return {
    image: categoryAtlasMap[activeCategory.value] || currentKnowledge.value.image,
    position: atlasPositions[currentIndex] || 'center',
    className: 'knowledge-atlas-image',
    label: currentCategory.value.title,
  }
})

const currentSections = computed(() => {
  const item = currentKnowledge.value
  if (item.sections) return item.sections
  return [
    { title: '常见寄主', tags: item.crops },
    { title: '田间巡查', text: item.scouting },
    { title: '发生规律', text: item.lifecycle },
    { title: '预防要点', text: item.prevention },
    { title: '绿色防控', list: item.management },
    { title: 'AI识别线索', tags: item.aiClues },
  ]
})

function selectCategory(category) {
  activeCategory.value = category.key
  activeItem.value = category.items[0].key
}
</script>

<template>
  <AppLayout>
    <section class="encyclopedia-hero" v-reveal>
      <div>
        <p class="section-kicker">PEST ENCYCLOPEDIA</p>
        <h1>农业百科</h1>
        <p>把昆虫害虫、作物档案、作物病害和缺素营养障碍放进同一个知识页，辅助学生科普学习和农户田间初筛。</p>
        <div>
          <span>昆虫</span>
          <span>作物</span>
          <span>病害</span>
          <span>缺素</span>
          <span>外部资料</span>
        </div>
      </div>
      <img :src="generatedImages.aiPestRecognition" alt="AI虫害识别示意" />
    </section>

    <section class="pest-encyclopedia page-card encyclopedia-page-card" v-reveal>
      <div class="pest-encyclopedia-head">
        <div>
          <p class="section-kicker">KNOWLEDGE BASE</p>
          <h2>农业综合百科</h2>
          <span>站内整理昆虫害虫、作物生长、作物病害和营养缺素，并保留权威资料来源，后续可继续扩展为真实农业知识库。</span>
        </div>
        <a :href="currentKnowledge.url" target="_blank" rel="noreferrer">查看当前资料</a>
      </div>

      <div class="knowledge-category-tabs">
        <button
          v-for="category in knowledgeCategories"
          :key="category.key"
          type="button"
          :class="{ active: activeCategory === category.key }"
          @click="selectCategory(category)"
        >
          <strong>{{ category.title }}</strong>
          <span>{{ category.sub }}</span>
        </button>
      </div>

      <div class="pest-library-strip">
        <a v-for="library in pestResourceLibraries" :key="library.name" :href="library.url" target="_blank" rel="noreferrer">
          <strong>{{ library.name }}</strong>
          <span>{{ library.text }}</span>
        </a>
      </div>

      <div class="pest-encyclopedia-body">
        <aside class="pest-list">
          <button
            v-for="item in currentItems"
            :key="item.key"
            type="button"
            :class="{ active: activeItem === item.key }"
            @click="activeItem = item.key"
          >
            <strong>{{ item.name }}</strong>
            <span>{{ item.risk }}</span>
          </button>
        </aside>

        <article class="pest-detail">
          <div class="pest-detail-hero">
            <div
              class="pest-visual"
              :style="{
                backgroundImage: `url(${isInsectCategory ? pestAtlasImage : currentKnowledge.image})`,
                backgroundPosition: isInsectCategory ? currentKnowledge.imagePosition : 'center',
              }"
              :class="{ 'full-image': !isInsectCategory }"
            >
              <span>{{ isInsectCategory ? 'AI识别参考图' : currentCategory.title }}</span>
            </div>

            <div class="pest-hero-copy">
              <div class="pest-title-row">
                <div>
                  <span>{{ currentKnowledge.latin }}</span>
                  <h3>{{ currentKnowledge.name }}</h3>
                </div>
                <b>{{ currentKnowledge.risk }}</b>
              </div>

              <p class="pest-damage">{{ currentKnowledge.damage || currentKnowledge.overview }}</p>
            </div>
          </div>

          <div class="pest-detail-grid">
            <section v-for="section in currentSections" :key="section.title">
              <h4>{{ section.title }}</h4>
              <p v-if="section.text">{{ section.text }}</p>
              <ul v-else-if="section.list">
                <li v-for="item in section.list" :key="item">{{ item }}</li>
              </ul>
              <div v-else-if="section.tags" class="pest-tags">
                <span v-for="tag in section.tags" :key="tag">{{ tag }}</span>
              </div>
            </section>
          </div>

          <div class="pest-tags knowledge-tags">
            <span v-for="tag in currentKnowledge.tags" :key="tag">{{ tag }}</span>
          </div>

          <footer>
            <span>资料参考：{{ currentKnowledge.source }}</span>
            <a :href="currentKnowledge.url" target="_blank" rel="noreferrer">打开原文</a>
          </footer>
        </article>
      </div>
    </section>
  </AppLayout>
</template>
