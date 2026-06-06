<script setup>
import { computed, ref } from 'vue'
import { ElMessage } from 'element-plus/es/components/message/index.mjs'
import AppLayout from '../components/AppLayout.vue'
import { askAgricultureModel, recognizeCropImage } from '../api/ai'
import { generatedImages } from '../assets/generatedImages'

const activeTool = ref('vision')
const imageUrl = ref('')
const recognitionResult = ref(null)
const question = ref('')
const answer = ref('')
const loading = ref(false)
const activePest = ref('aphid')

const knowledgeSlides = [
  {
    title: '病虫害识别',
    subtitle: 'Crop Vision',
    text: '上传叶片、果实或虫害图片，返回识别结果、置信度和防治建议，适合课堂演示与农户初步判断。',
    image: generatedImages.aiPestRecognition,
    tags: ['图片上传', '置信度', '防治建议'],
  },
  {
    title: '农业大模型问答',
    subtitle: 'Agri Chat',
    text: '围绕水肥管理、作物生长、课程讲解和农户培训提供问答，后续可接入真实农业知识库。',
    image: generatedImages.aiChatModel,
    tags: ['水肥管理', '课程讲解', '农技咨询'],
  },
  {
    title: '知识库扩展',
    subtitle: 'RAG Ready',
    text: '后续可加入种植手册、政策补贴、地方农技资料做RAG增强，让AI回答更贴近本地生产。',
    image: generatedImages.aiKnowledgeBase,
    tags: ['种植手册', '政策资料', '本地农技'],
  },
]

const toolTabs = [
  { key: 'vision', title: '图片识别', text: '上传作物图片，查看AI识别结果' },
  { key: 'chat', title: 'AI问答', text: '输入农业问题，获取农技建议' },
]

const visionHints = ['叶片正反面清晰', '避免强反光', '保留病斑细节']
const chatSuggestions = [
  '黄瓜叶片发黄应该如何处理？',
  '番茄结果期怎么安排水肥？',
  '校园无土栽培实验怎么设计？',
  '连续阴雨天温室需要注意什么？',
]
const chatScenes = ['水肥管理', '病虫害判断', '课程讲解', '农户培训']

const pestResourceLibraries = [
  { name: 'UC IPM', text: '综合虫害识别与综合防治资料库', url: 'https://ipm.ucanr.edu/' },
  { name: 'UMN Extension', text: '园艺与作物虫害科普资料', url: 'https://extension.umn.edu/garden' },
  { name: 'USU Vegetable Guide', text: '蔬菜害虫巡查和管理指南', url: 'https://extension.usu.edu/vegetableguide/' },
]

const pestEncyclopedia = [
  {
    key: 'aphid',
    name: '蚜虫',
    latin: 'Aphids',
    risk: '嫩梢聚集型',
    damage: '常聚集在嫩叶背面、花芽和新梢处吸食汁液，严重时叶片卷曲、发黄，新梢生长受阻，并可能产生蜜露诱发煤污。',
    crops: ['黄瓜', '番茄', '豆类', '瓜类', '叶菜'],
    scouting: '重点翻看嫩叶背面和生长点，观察是否有密集小虫、卷叶、蜜露或蚂蚁活动。',
    management: ['保护瓢虫、草蛉等天敌', '小规模可用水流冲洗', '严重时选择低风险药剂并避开授粉昆虫活动期'],
    aiClues: ['叶背密集小虫', '嫩叶卷曲', '蜜露发亮'],
    lifecycle: '卵或若虫越冬，温暖季节繁殖很快，温室中可连续发生。',
    prevention: '控制氮肥过量、保持通风，定期检查嫩梢和叶背。',
    imagePosition: '0% 0%',
    source: 'UMN Extension - Aphids',
    url: 'https://extension.umn.edu/yard-and-garden-insects/aphids',
  },
  {
    key: 'spider-mite',
    name: '叶螨/红蜘蛛',
    latin: 'Spider mites',
    risk: '高温干旱型',
    damage: '刺吸叶片细胞后形成细小黄白斑点，常从下部叶片开始，严重时叶片黄化、变褐、脱落，叶背可见细网。',
    crops: ['豆类', '茄果类', '草莓', '温室作物'],
    scouting: '从田边、温室热区和干旱胁迫区域开始检查，翻看叶背，必要时用白纸轻敲叶片观察微小活动点。',
    management: ['改善通风和水分管理', '避免高温干旱胁迫', '保护捕食螨等天敌', '需要用药时注意卵不易被一次处理清除'],
    aiClues: ['叶片针点状失绿', '叶背细网', '局部黄褐化'],
    lifecycle: '高温干旱环境下世代周期缩短，温室和田边热区容易先爆发。',
    prevention: '避免作物长期缺水，减少扬尘，定期查看下部老叶叶背。',
    imagePosition: '33.333% 0%',
    source: 'UMN Extension - Spider mites',
    url: 'https://extension.umn.edu/soybean-pest-management/managing-spider-mite-soybean',
  },
  {
    key: 'whitefly',
    name: '白粉虱',
    latin: 'Whiteflies',
    risk: '温室迁飞型',
    damage: '成虫和若虫在叶背吸汁，受害叶片可黄化、脱落，植株长势下降，也可能产生蜜露。',
    crops: ['番茄', '黄瓜', '辣椒', '花卉', '温室蔬菜'],
    scouting: '轻拍植株观察是否有白色小虫飞起，重点检查中下部叶背的若虫和卵。',
    management: ['使用黄色粘虫板监测', '清除杂草和残株', '控制温室虫源', '必要时分批处理叶背虫态'],
    aiClues: ['叶背白色小虫', '触碰飞起', '叶片黄化'],
    lifecycle: '卵、若虫多在叶背，温室条件适宜时可多代重叠发生。',
    prevention: '新苗入棚前隔离检查，粘虫板监测成虫，清理老叶和杂草虫源。',
    imagePosition: '66.666% 0%',
    source: 'UMN Extension - Whiteflies',
    url: 'https://apps.extension.umn.edu/garden/diagnose/insect/garden/flies/small/whitefly.html',
  },
  {
    key: 'leafminer',
    name: '潜叶蝇',
    latin: 'Leafminers',
    risk: '叶内隧道型',
    damage: '幼虫在叶片内部取食，形成弯曲白色虫道或不规则斑块，叶菜类商品价值受影响明显。',
    crops: ['菠菜', '甜菜', '番茄', '黄瓜', '芹菜', '莴苣'],
    scouting: '观察第一片真叶和嫩叶是否出现白色线状虫道，虫道后期会变褐。',
    management: ['及时摘除重害叶', '清理藜科等寄主杂草', '利用防虫网阻隔成虫产卵', '多数情况下天敌可压低虫量'],
    aiClues: ['白色弯曲虫道', '叶内透明斑', '后期褐色坏死'],
    lifecycle: '成虫产卵于叶片组织，幼虫在叶内潜食，化蛹后继续循环。',
    prevention: '苗期使用防虫网，及时摘除虫道明显叶片，避免虫源叶进入堆肥区。',
    imagePosition: '100% 0%',
    source: 'UMN Extension - Leafminers',
    url: 'https://extension.umn.edu/node/1346',
  },
  {
    key: 'flea-beetle',
    name: '跳甲',
    latin: 'Flea beetles',
    risk: '苗期孔洞型',
    damage: '成虫跳跃性强，会在叶片上咬出许多细小圆孔或不规则孔洞，幼苗受害重时萎蔫、生长受阻。',
    crops: ['萝卜', '白菜', '甘蓝', '茄子', '番茄', '马铃薯'],
    scouting: '播种或移栽后早期重点巡查，留意叶片“筛孔状”小洞和跳跃黑色小甲虫。',
    management: ['覆盖防虫网保护幼苗', '清除田边杂草和残体', '黄色粘板辅助监测', '苗期受害达到阈值再考虑处理'],
    aiClues: ['密集针孔状孔洞', '幼苗叶片破损', '小型跳跃甲虫'],
    lifecycle: '成虫越冬后在苗期集中为害，幼虫多在土壤或根部附近活动。',
    prevention: '避开连作虫源地，移栽初期覆盖防虫网，保持苗床周边清洁。',
    imagePosition: '0% 50%',
    source: 'UMN Extension - Flea beetles',
    url: 'https://extension.umn.edu/node/3671',
  },
  {
    key: 'caterpillar',
    name: '菜青虫/小菜蛾类',
    latin: 'Cole crop caterpillars',
    risk: '咀嚼缺刻型',
    damage: '幼虫在叶脉之间取食，小龄虫造成浅层小孔或窗斑，大龄虫形成较大破洞，并留下虫粪。',
    crops: ['白菜', '甘蓝', '花椰菜', '西兰花', '芥蓝', '萝卜'],
    scouting: '检查叶背、心叶和叶脉附近是否有绿色幼虫、虫卵、虫粪和不规则孔洞。',
    management: ['小龄期及时处理效果更好', '人工摘除虫卵和幼虫', '保护寄生蜂等天敌', '避免叶片受害超过可接受阈值'],
    aiClues: ['叶片大孔洞', '虫粪颗粒', '绿色幼虫'],
    lifecycle: '成虫产卵后幼虫分龄取食，小龄期更隐蔽，大龄期取食量明显增加。',
    prevention: '重点检查心叶和叶背，诱捕或人工摘除卵块，优先处理小龄幼虫。',
    imagePosition: '33.333% 50%',
    source: 'UMN Extension - Caterpillars on cole crops',
    url: 'https://extension.umn.edu/node/8331',
  },
  {
    key: 'potato-beetle',
    name: '马铃薯甲虫',
    latin: 'Colorado potato beetle',
    risk: '快速取食型',
    damage: '成虫和幼虫均取食叶片，老龄幼虫危害尤其重，严重时可造成马铃薯等作物大面积失叶。',
    crops: ['马铃薯', '茄子', '番茄', '酸浆类作物'],
    scouting: '春季马铃薯出苗后开始检查叶背橙黄色卵块、红色幼虫和条纹成虫。',
    management: ['轮作并远离上年虫源地', '清除茄科杂草', '覆盖或覆盖物干扰生活史', '警惕抗药性并综合管理'],
    aiClues: ['条纹甲虫', '橙黄色卵块', '叶片快速缺失'],
    lifecycle: '成虫越冬后到茄科作物上产卵，幼虫快速取食，老熟后入土化蛹。',
    prevention: '轮作、早期巡查卵块和幼虫，避免连续依赖单一药剂。',
    imagePosition: '66.666% 50%',
    source: 'UMN Extension - Colorado potato beetle',
    url: 'https://extension.umn.edu/yard-and-garden-insects/colorado-potato-beetle',
  },
  {
    key: 'thrips',
    name: '蓟马',
    latin: 'Thrips',
    risk: '银斑锉吸型',
    damage: '以锉吸式口器取食叶片、花和幼果，常造成银白色擦伤、黑色粪点、花器畸形，也可能传播病毒病。',
    crops: ['辣椒', '番茄', '黄瓜', '葱蒜', '草莓', '花卉'],
    scouting: '轻拍花朵或嫩叶到白纸上观察细小黄褐色虫体，温室可布置蓝色或黄色粘虫板。',
    management: ['防虫网阻隔迁飞虫源', '使用反光膜或覆盖物干扰取食', '保护小花蝽和捕食螨', '避免高毒广谱药剂破坏天敌'],
    aiClues: ['银白擦伤', '黑色粪点', '花叶畸形'],
    lifecycle: '成虫和若虫体型很小，常藏在花和叶缝中，高温干燥时更活跃。',
    prevention: '清除杂草寄主，苗期隔离检查，温室入口设置防虫网。',
    imagePosition: '100% 50%',
    source: 'UC IPM - Thrips',
    url: 'https://ipm.ucanr.edu/home-and-landscape/thrips',
  },
  {
    key: 'mealybug',
    name: '粉蚧',
    latin: 'Mealybugs',
    risk: '棉絮隐蔽型',
    damage: '常躲在叶腋、枝杈和叶背，体表有白色蜡粉或棉絮状卵囊，吸汁后造成黄化、落叶和蜜露煤污。',
    crops: ['柑橘', '葡萄', '温室花卉', '盆栽作物', '部分蔬菜苗'],
    scouting: '重点查看叶柄基部、枝条缝隙、盆沿和叶背，寻找白色棉絮、蜜露和蚂蚁活动。',
    management: ['隔离新进植株', '人工擦除小范围虫体', '修剪重害枝叶', '保护瓢虫和寄生蜂等天敌'],
    aiClues: ['白色棉絮团', '叶腋聚集', '蜜露煤污'],
    lifecycle: '雌虫可产大量卵，若虫会扩散到新叶和隐蔽缝隙，温室中持续发生。',
    prevention: '新苗入场隔离观察，减少植株过密，保持棚室清洁。',
    imagePosition: '0% 100%',
    source: 'UMN Extension - Mealybugs',
    url: 'https://extension.umn.edu/yard-and-garden-news/mealybugs',
  },
  {
    key: 'stink-bug',
    name: '蝽象',
    latin: 'Stink bugs',
    risk: '果实刺吸型',
    damage: '刺吸嫩果、豆荚或茎叶后形成凹陷斑、硬化斑或畸形果，部分种类会迁飞进入菜田和果园。',
    crops: ['番茄', '辣椒', '豆类', '玉米', '果树', '浆果'],
    scouting: '清晨或傍晚查看田边、果实和叶背卵块，注意是否有盾形虫体和果面针刺斑。',
    management: ['清理田边杂草和越冬场所', '保护寄生蜂', '使用诱捕和人工捕捉辅助监测', '在虫量达到阈值后再处理'],
    aiClues: ['盾形虫体', '果面凹陷斑', '成排卵块'],
    lifecycle: '成虫迁飞能力强，常从田边进入，卵块多产在叶背。',
    prevention: '加强田边巡查，减少杂草桥梁寄主，果实膨大期重点监测。',
    imagePosition: '33.333% 100%',
    source: 'UC IPM - Brown marmorated stink bug',
    url: 'https://ipm.ucanr.edu/home-and-landscape/brown-marmorated-stink-bug/',
  },
  {
    key: 'scale',
    name: '介壳虫',
    latin: 'Scale insects',
    risk: '固定吸汁型',
    damage: '虫体像小壳或蜡质斑点固定在枝、茎和叶片上吸食汁液，可导致黄化、落叶、枝条衰弱，并伴随蜜露或煤污。',
    crops: ['柑橘', '果树', '茶树', '观赏植物', '温室作物'],
    scouting: '用放大镜查看枝条、叶脉和叶背是否有固定小壳，轻刮可判断是否为虫体。',
    management: ['修剪重害枝条', '保护寄生蜂和瓢虫', '关注若虫孵化期处理', '避免长期使用破坏天敌的广谱药剂'],
    aiClues: ['枝叶小壳斑', '叶片黄化', '蜜露煤污'],
    lifecycle: '多数阶段固定取食，若虫爬行期更容易扩散，也更容易被防治措施命中。',
    prevention: '新苗检疫，定期查看枝条隐蔽处，保持树体通风透光。',
    imagePosition: '66.666% 100%',
    source: 'UMN Extension - Indoor plant insects',
    url: 'https://extension.umn.edu/node/7506',
  },
  {
    key: 'armyworm',
    name: '夜蛾/黏虫类',
    latin: 'Armyworms and cutworms',
    risk: '暴食迁移型',
    damage: '幼虫夜间取食活跃，可造成叶片缺刻、孔洞甚至快速失叶，部分种类也会咬断幼苗或集中迁移为害。',
    crops: ['玉米', '小麦', '叶菜', '豆类', '牧草', '温室苗'],
    scouting: '傍晚或清晨检查叶片缺刻、虫粪和植株基部，田边杂草多的区域要优先巡查。',
    management: ['清理杂草和作物残体', '苗期使用物理屏障保护', '小龄幼虫期及时处理', '结合诱捕和田间阈值决策'],
    aiClues: ['大面积缺刻', '虫粪颗粒', '夜间幼虫'],
    lifecycle: '成虫迁飞产卵，幼虫龄期越大食量越高，田边和残体多的地块风险更高。',
    prevention: '播前清洁田块，监测迁飞高峰，苗期加强夜间巡查。',
    imagePosition: '100% 100%',
    source: 'USU Extension - Armyworms and cutworms',
    url: 'https://extension.usu.edu/vegetableguide/leafy-greens/armyworms-cutworms.php',
  },
]

const currentPest = computed(() => pestEncyclopedia.find((pest) => pest.key === activePest.value) || pestEncyclopedia[0])

async function handleUpload(file) {
  try {
    imageUrl.value = URL.createObjectURL(file.raw)
    recognitionResult.value = await recognizeCropImage(file.raw)
    ElMessage.success('图片已接收，已走病虫害识别API占位逻辑')
  } catch (error) {
    ElMessage.error(error.message || '图片识别失败，请稍后重试')
  }
}

async function askQuestion() {
  const normalizedQuestion = question.value.trim()
  if (!normalizedQuestion) {
    ElMessage.warning('请输入农业问题')
    return
  }
  if (normalizedQuestion.length > 1000) {
    ElMessage.warning('农业问题不能超过1000个字符')
    return
  }

  loading.value = true
  try {
    const result = await askAgricultureModel(normalizedQuestion)
    answer.value = result.answer
  } catch (error) {
    ElMessage.error(error.message || 'AI问答失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

function useSuggestion(text) {
  question.value = text
}
</script>

<template>
  <AppLayout>
    <section class="section-title" v-reveal>
      <p class="section-kicker">AI HELPER</p>
      <h1>AI农技助手页</h1>
      <span>图片上传识别 + 农业大模型问答 + 结果展示区域</span>
    </section>

    <section class="ai-ability-carousel" v-reveal>
      <el-carousel height="280px" indicator-position="outside" arrow="always">
        <el-carousel-item v-for="slide in knowledgeSlides" :key="slide.title">
          <article class="ai-ability-slide" :style="{ backgroundImage: `url(${slide.image})` }">
            <div>
              <span>{{ slide.subtitle }}</span>
              <h2>{{ slide.title }}</h2>
              <p>{{ slide.text }}</p>
              <ul>
                <li v-for="tag in slide.tags" :key="tag">{{ tag }}</li>
              </ul>
            </div>
          </article>
        </el-carousel-item>
      </el-carousel>
    </section>

    <section class="ai-tool-shell" v-reveal>
      <div class="ai-tool-tabs">
        <button
          v-for="tab in toolTabs"
          :key="tab.key"
          type="button"
          :class="{ active: activeTool === tab.key }"
          @click="activeTool = tab.key"
        >
          <strong>{{ tab.title }}</strong>
          <span>{{ tab.text }}</span>
        </button>
      </div>

      <div v-if="activeTool === 'vision'" class="ai-tool-page vision-page">
        <div class="page-card upload-page-card" v-reveal="'left'">
          <div class="ai-card-head">
            <div>
              <p class="section-kicker">VISION API</p>
              <h2>作物图片上传</h2>
            </div>
            <span>本地演示</span>
          </div>
          <p>上传叶片、果实或虫害图片，平台会模拟返回作物识别、病害判断和绿色防控建议。</p>
          <el-upload drag :auto-upload="false" :show-file-list="false" accept="image/*" @change="handleUpload">
            <div class="upload-box large upload-dropzone">
              <strong>拖拽图片到这里</strong>
              <span>或点击选择本地作物图片</span>
              <small>支持叶片、果实、虫害场景图片</small>
            </div>
          </el-upload>

          <div class="vision-hints">
            <span v-for="hint in visionHints" :key="hint">{{ hint }}</span>
          </div>

          <div v-if="imageUrl" class="upload-preview">
            <img :src="imageUrl" class="preview-image" alt="作物图片预览" />
            <div>
              <strong>图片已接收</strong>
              <span>识别结果会同步刷新到右侧面板</span>
            </div>
          </div>
        </div>

        <div class="page-card result-page-card" v-reveal="'right'">
          <div class="ai-card-head">
            <div>
              <p class="section-kicker">RESULT</p>
              <h2>识别结果展示</h2>
            </div>
            <span :class="{ ready: recognitionResult }">{{ recognitionResult ? '已生成' : '待上传' }}</span>
          </div>

          <div v-if="recognitionResult" class="vision-result">
            <div class="result-hero">
              <div>
                <span>识别作物</span>
                <strong>{{ recognitionResult.crop }}</strong>
              </div>
              <b>{{ recognitionResult.confidence }}</b>
            </div>
            <div class="result-info-grid">
              <article>
                <span>病虫害识别</span>
                <strong>{{ recognitionResult.disease }}</strong>
              </article>
              <article>
                <span>处理建议</span>
                <p>{{ recognitionResult.suggestion }}</p>
              </article>
            </div>
          </div>

          <div v-else class="vision-empty-state">
            <img :src="generatedImages.aiPestRecognition" alt="AI识别示例" />
            <div>
              <strong>等待作物图片</strong>
              <span>上传后将在这里展示识别摘要、置信度和农技建议。</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="ai-tool-page chat-page">
        <div class="page-card ai-chat-card" v-reveal>
          <aside class="chat-side-panel">
            <p class="section-kicker">AGRI CHAT</p>
            <h2>农业大模型问答</h2>
            <p>围绕作物生长、水肥管理、课程讲解和农户培训，模拟农业大模型问答流程。</p>

            <div class="chat-scene-tags">
              <span v-for="scene in chatScenes" :key="scene">{{ scene }}</span>
            </div>

            <div class="question-bank">
              <strong>推荐问题</strong>
              <button
                v-for="item in chatSuggestions"
                :key="item"
                type="button"
                @click="useSuggestion(item)"
              >
                {{ item }}
              </button>
            </div>
          </aside>

          <section class="chat-workbench">
            <div class="chat-thread">
              <article class="chat-bubble assistant">
                <span>AI农技助手</span>
                <p>你好，我可以帮你梳理农业科普知识、农事处理思路和课堂实验方案。</p>
              </article>
              <article v-if="question" class="chat-bubble user">
                <span>你的问题</span>
                <p>{{ question }}</p>
              </article>
              <article v-if="answer" class="chat-bubble assistant answer">
                <span>农技建议</span>
                <p>{{ answer }}</p>
              </article>
              <article v-else class="chat-empty-tip">
                <span>选择左侧推荐问题，或在下方直接输入你的农业问题。</span>
              </article>
            </div>

            <div class="chat-input-panel">
              <el-input
                v-model="question"
                type="textarea"
                :rows="4"
                placeholder="请输入问题，例如：黄瓜叶片发黄应该如何处理？"
              />
              <div>
                <span>{{ question.length }}/1000</span>
                <el-button type="primary" :loading="loading" @click="askQuestion">提交问题</el-button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

  </AppLayout>
</template>
