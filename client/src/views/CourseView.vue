<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import AppLayout from '../components/AppLayout.vue'
import { getCourses } from '../api/course'
import { generatedImages } from '../assets/generatedImages'

const courses = ref([])
const currentCourse = ref(null)
const currentCategory = ref('全部')

const categories = ['全部', '小学启蒙', '初中科创', '职教实训', '农户培训']

const videoByCategory = {
  小学启蒙: {
    title: '农业里的黑科技',
    subtitle: '从一粒种子开始认识智慧农业',
    cover: generatedImages.courseSeedTech,
    description: '适合小学劳动实践课，讲解种子发芽、无土栽培、智能种植箱等趣味内容。',
  },
  初中科创: {
    title: '物联网与农业监测',
    subtitle: '传感器如何读懂一片田',
    cover: generatedImages.courseIotMonitor,
    description: '结合理化生知识，演示温湿度、光照、土壤湿度数据如何辅助农业判断。',
  },
  职教实训: {
    title: '智慧农场搭建实训',
    subtitle: '从设备接线到数据看板',
    cover: generatedImages.courseFarmBuild,
    description: '面向职教和科创社团，展示传感器、控制器、MQTT与前端看板的基础联动。',
  },
  农户培训: {
    title: '水肥一体化基础操作',
    subtitle: '低成本智慧农业助农课',
    cover: generatedImages.courseWaterFertilizer,
    description: '面向农户和合作社，讲解滴灌、水肥管理、病虫害识别和农事记录。',
  },
}

const courseCovers = {
  农业里的黑科技: generatedImages.courseSeedTech,
  小小气象观察员: generatedImages.courseWeatherObserver,
  阳台菜园实验课: generatedImages.courseBalconyGarden,
  物联网与农业监测: generatedImages.courseIotMonitor,
  传感器数据变成折线图: generatedImages.courseDataChart,
  AI识别植物病害入门: generatedImages.courseAiDisease,
  智慧农场搭建实训: generatedImages.courseFarmBuild,
  MQTT数据上报演示: generatedImages.courseMqttStream,
  智能温室控制逻辑: generatedImages.courseGreenhouseControl,
  水肥一体化基础操作: generatedImages.courseWaterFertilizer,
  病虫害早期识别与处理: generatedImages.coursePestCheck,
  农事记录与产量预估: generatedImages.courseFarmRecord,
}

const fallbackCourses = [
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

const achievements = [
  {
    title: '校园观察记录',
    text: '完成校园智慧农场观察记录36份',
    image: generatedImages.achievementObservation,
  },
  {
    title: '农业科普微课',
    text: '沉淀AI农业科普微课12节',
    image: generatedImages.achievementMicroCourse,
  },
  {
    title: '乡村研学路线',
    text: '形成乡村示范田研学路线3条',
    image: generatedImages.achievementStudyRoute,
  },
]

const examLevels = ['小学启蒙', '初中科创', '职教实训', '农户培训']
const activeExamLevel = ref('小学启蒙')
const examSubmitted = ref(false)
const examAnswers = reactive({})

function makeExamQuestions(prefix, rows) {
  return rows.map((row, index) => ({
    id: `${prefix}-${index + 1}`,
    question: row[0],
    options: row[1],
    answer: row[2],
    explain: row[3],
  }))
}

const examBank = {
  小学启蒙: makeExamQuestions('primary', [
    ['种子发芽最需要的条件是哪一组？', ['水分、空气、适宜温度', '每天施肥、强光直晒', '只需要土壤', '越冷越容易发芽'], '水分、空气、适宜温度', '种子萌发需要吸水、呼吸和合适温度，强光和过量肥料反而可能影响发芽。'],
    ['智能种植箱最常记录哪类数据？', ['温度、湿度、光照', '学生身高', '电视频道', '道路车流'], '温度、湿度、光照', '这些环境数据能帮助学生观察植物生长条件。'],
    ['叶片发黄时，第一步更适合做什么？', ['观察浇水、光照和土壤情况', '马上全部拔掉', '停止所有观察', '只看叶片颜色不记录'], '观察浇水、光照和土壤情况', '科普实践强调先观察和记录，再判断原因。'],
    ['劳动实践课记录表最应该包含什么？', ['日期、天气、植物变化', '游戏得分', '同学座位号', '电视节目'], '日期、天气、植物变化', '连续记录能帮助发现植物生长规律。'],
    ['无土栽培中的“无土”指什么？', ['不用普通土壤，使用营养液或基质', '植物不需要水', '植物不需要光', '不能在室内做'], '不用普通土壤，使用营养液或基质', '无土栽培用营养液或椰糠等基质提供生长条件。'],
    ['下列哪个属于农业里的“黑科技”？', ['传感器监测温湿度', '随便浇水', '不看植物', '把花盆藏起来'], '传感器监测温湿度', '传感器让环境变化可以被看见和记录。'],
    ['光照不足时，幼苗可能出现什么现象？', ['徒长、颜色变浅', '马上开花结果', '叶片变成蓝色', '不再需要水'], '徒长、颜色变浅', '光照不足常导致幼苗细长、叶色偏淡。'],
    ['给植物浇水最好的学习方法是？', ['先摸土壤湿度再决定', '每天越多越好', '只在下雨天浇', '完全不记录'], '先摸土壤湿度再决定', '观察土壤湿度能避免过干或过湿。'],
    ['校园菜园里安装小摄像头的作用是？', ['观察植物变化并保存图片', '代替所有劳动', '让植物不用阳光', '自动变成水果'], '观察植物变化并保存图片', '图像记录可以作为生长观察资料。'],
    ['土壤湿度太高可能造成什么问题？', ['根部缺氧或烂根', '植物永远不生病', '光照自动增加', '温度一定下降'], '根部缺氧或烂根', '长期积水会影响根系呼吸。'],
    ['以下哪项是科学观察的好习惯？', ['固定时间记录', '只记录好看的照片', '忘记日期', '随意改数据'], '固定时间记录', '固定时间记录的数据更容易比较。'],
    ['AI农业助手可以帮助学生做什么？', ['解释农业问题和识别图片线索', '替学生完成所有种植', '让植物不用管理', '改变天气'], '解释农业问题和识别图片线索', 'AI可辅助学习，但仍需要人观察和验证。'],
    ['植物叶片上出现小斑点时，可以先做什么？', ['拍照并记录位置、大小和变化', '立刻扔掉所有植物', '只浇更多水', '不告诉老师'], '拍照并记录位置、大小和变化', '图片和记录能帮助后续判断病虫害。'],
    ['“智慧农业”中的智慧主要来自哪里？', ['数据、设备和人的判断', '只靠运气', '只靠颜色', '只靠天气预报'], '数据、设备和人的判断', '智慧农业把设备数据和农技判断结合起来。'],
    ['小学生做阳台菜园实验时应注意什么？', ['安全用水用电，保持记录', '随意拆设备', '把水洒到插座上', '吃未知植物'], '安全用水用电，保持记录', '科普实践首先要安全，其次是规范记录。'],
    ['温度计在农场里可以帮助了解什么？', ['作物生长环境是否合适', '植物名字', '土壤颜色', '学生人数'], '作物生长环境是否合适', '温度是影响作物生长的重要环境因素。'],
    ['以下哪个是环保的种植习惯？', ['按需浇水，减少浪费', '水龙头一直开着', '随便丢包装', '过量施肥'], '按需浇水，减少浪费', '按需管理能节约资源并保护环境。'],
    ['观察植物时发现虫子，正确做法是？', ['拍照记录并请老师一起判断', '用手直接抓未知虫', '马上喷很多药', '不做记录'], '拍照记录并请老师一起判断', '先识别再处理，更安全也更科学。'],
    ['作物生长日记最能培养什么能力？', ['观察、记录和分析能力', '背诵速度', '跑步速度', '画面亮度'], '观察、记录和分析能力', '持续记录是科学探究的基础。'],
    ['智慧农业学习最终希望学生理解什么？', ['科技可以帮助农业更高效、更环保', '农业和科技无关', '植物不用照顾', '数据没有意义'], '科技可以帮助农业更高效、更环保', '科普助学的核心是把农业、科技和实践连接起来。'],
  ]),
  初中科创: makeExamQuestions('junior', [
    ['物联网农业监测的关键是把什么接入网络？', ['传感器和控制设备', '课桌椅', '黑板擦', '纸质作业'], '传感器和控制设备', '物联网通过传感器采集数据，并让设备具备联网能力。'],
    ['折线图最适合展示哪类信息？', ['一段时间内的变化趋势', '单张照片', '设备外观', '固定口号'], '一段时间内的变化趋势', '温湿度等连续数据适合用折线图观察趋势。'],
    ['土壤湿度数据异常升高，可能原因是？', ['降雨、灌溉或传感器异常', '课程分类变化', '网页标题变长', '学生换座位'], '降雨、灌溉或传感器异常', '数据异常需要结合天气、操作记录和设备状态综合判断。'],
    ['AI识别叶片病害时，图片质量为什么重要？', ['清晰图片更容易提取病斑特征', '图片越糊越准确', '只看文件名即可', '不需要拍叶片'], '清晰图片更容易提取病斑特征', '图像识别依赖可见特征，清晰度和角度会影响结果。'],
    ['光照强度单位 lux 主要表示什么？', ['照度大小', '土壤酸碱度', '风速', '降雨量'], '照度大小', 'lux 用来描述光照强弱。'],
    ['设置温室告警阈值的目的是什么？', ['及时发现环境异常', '让图表更好看', '减少所有记录', '关闭传感器'], '及时发现环境异常', '阈值告警可以提醒管理者及时处理。'],
    ['pH 值常用于描述什么？', ['酸碱程度', '空气重量', '作物高度', '电池电量'], '酸碱程度', '土壤或营养液 pH 会影响养分吸收。'],
    ['采集数据后做清洗的意义是？', ['处理缺失、异常和重复数据', '删除所有数据', '改变传感器颜色', '隐藏错误'], '处理缺失、异常和重复数据', '数据清洗能提高分析结果可靠性。'],
    ['MQTT 常见通信模式是？', ['发布/订阅', '手写/朗读', '复制/粘贴', '拍照/打印'], '发布/订阅', '设备发布消息，服务端或前端订阅主题获取数据。'],
    ['如果图表突然断线，首先应检查什么？', ['接口返回和数据时间戳', '页面背景颜色', '课程封面', '按钮圆角'], '接口返回和数据时间戳', '图表断线通常与数据缺失或时间序列异常有关。'],
    ['初中科创课做农业监测项目，最适合的成果是？', ['数据看板和观察报告', '只交一张海报', '不记录过程', '只看设备价格'], '数据看板和观察报告', '科创项目重视过程数据、分析和展示。'],
    ['温湿度传感器应尽量避免什么位置？', ['被水直接淋湿或强光直晒处', '通风稳定处', '作物附近', '固定支架上'], '被水直接淋湿或强光直晒处', '不合理安装会造成读数偏差或设备损坏。'],
    ['农业 AI 问答更可靠的使用方式是？', ['结合本地情况核验建议', '完全不看现场', '只问一次就定论', '忽略作物种类'], '结合本地情况核验建议', 'AI建议需要结合现场、品种、天气和农技规范判断。'],
    ['作物图片识别结果中的置信度表示什么？', ['模型对结果的把握程度', '照片大小', '上传速度', '植物年龄'], '模型对结果的把握程度', '置信度高不等于绝对正确，仍要结合人工判断。'],
    ['监测系统中的时间戳有什么作用？', ['定位数据发生时间', '改变字体', '存储图片颜色', '决定按钮位置'], '定位数据发生时间', '没有时间戳就难以分析趋势和追溯异常。'],
    ['初中生设计小课题时，最好先明确什么？', ['问题、变量和记录方法', '页面颜色', '设备品牌口号', '视频标题'], '问题、变量和记录方法', '明确研究问题和变量是科学实验设计基础。'],
    ['空气湿度过高可能增加什么风险？', ['部分病害发生风险', '光照单位变化', '设备自动充电', '作物不需通风'], '部分病害发生风险', '高湿环境常利于多种病害发生。'],
    ['图像识别接口预留在系统中通常放在哪里？', ['后端服务或前端 API 封装层', 'CSS 注释里', '课程标题里', '图片 alt 里'], '后端服务或前端 API 封装层', '接口封装有利于后续替换真实服务。'],
    ['近 7 天历史数据最适合用来判断什么？', ['环境变化趋势', '用户密码', '页面访问权限', '导航栏宽度'], '环境变化趋势', '连续历史数据能帮助判断环境是否稳定。'],
    ['智慧农业科创项目的价值不只在技术，还包括什么？', ['劳动教育和助农应用', '只追求炫酷动画', '只展示设备照片', '只做登录页'], '劳动教育和助农应用', '本项目强调技术落地、科普育人和乡村振兴。'],
  ]),
  职教实训: makeExamQuestions('vocational', [
    ['传感器接入项目前，首先应确认什么？', ['供电、电压和通信协议', '页面背景图', '课程字号', '按钮文案'], '供电、电压和通信协议', '硬件实训必须先确认电气安全和协议匹配。'],
    ['MQTT 主题设计应尽量做到什么？', ['层级清晰、含设备和数据类型', '越随机越好', '只用中文标点', '每秒更换'], '层级清晰、含设备和数据类型', '规范主题便于订阅、过滤和维护。'],
    ['后端接收设备数据后通常先做什么？', ['校验、标准化、存储或推送', '直接删除', '修改网页标题', '改变图片尺寸'], '校验、标准化、存储或推送', '生产系统需要保证数据结构稳定可靠。'],
    ['设备控制接口为什么要做权限和日志？', ['避免误操作并便于追溯', '让按钮更大', '减少课程内容', '替代数据库'], '避免误操作并便于追溯', '灌溉、补光等控制属于高风险操作，必须可追踪。'],
    ['SSE 或 WebSocket 更适合哪类场景？', ['前端实时接收数据变化', '静态图片裁剪', '表单占位符', '固定文本展示'], '前端实时接收数据变化', '实时推送能减少轮询，提高数据时效性。'],
    ['水泵控制前应优先考虑什么？', ['空转保护和管路状态', '卡片阴影', '导航图标', '文字颜色'], '空转保护和管路状态', '执行器控制必须考虑设备安全。'],
    ['MyBatis Mapper 的主要职责是？', ['数据库访问映射', '页面动画', '图片生成', '浏览器滚动'], '数据库访问映射', 'Mapper 层负责 SQL 和实体之间的数据访问。'],
    ['前后端分离项目中 Axios 封装的价值是？', ['统一请求、错误处理和接口地址', '让页面自动有图片', '替代路由', '生成数据库表'], '统一请求、错误处理和接口地址', '统一封装便于维护和切换服务。'],
    ['生产级监测数据表建议包含什么？', ['设备编号、指标、数值、时间', '按钮颜色', '导航名称', '浏览器高度'], '设备编号、指标、数值、时间', '这些字段能支撑查询、趋势和告警。'],
    ['设备离线判断通常依赖什么？', ['最后上报时间和心跳周期', '图片名称', '用户头像', '课程分类'], '最后上报时间和心跳周期', '超过心跳周期未上报可判定为离线或异常。'],
    ['控制命令下发后为什么要等待回执？', ['确认设备是否真正执行', '改变卡片大小', '清空课程列表', '关闭数据库'], '确认设备是否真正执行', '回执能闭环控制流程。'],
    ['缓存近实时数据时应注意什么？', ['过期时间和一致性', '只缓存标题', '永不过期', '缓存密码明文'], '过期时间和一致性', '缓存能提速，但需要避免脏数据长期存在。'],
    ['监测图表性能优化可采用什么方式？', ['限制点数并按需刷新', '每毫秒重绘所有图表', '无限追加 DOM', '禁用数据校验'], '限制点数并按需刷新', '数据量过大时需要抽样、分页或窗口化。'],
    ['接口异常时前端应如何处理？', ['显示明确错误和降级数据', '页面空白', '无限弹窗', '隐藏所有按钮'], '显示明确错误和降级数据', '清晰反馈能提升可用性，也便于调试。'],
    ['智能温室自动控制规则通常由什么组成？', ['条件、阈值、动作和保护策略', '字体、颜色、圆角', '标题、面包屑、图片', '用户名、密码、头像'], '条件、阈值、动作和保护策略', '自动控制需要条件判断和安全兜底。'],
    ['批量设备接入时最需要统一什么？', ['设备编码和数据格式', '所有图片颜色', '每个页面标题', '按钮位置'], '设备编码和数据格式', '统一编码和格式便于平台接入和维护。'],
    ['AI识别服务接入后，后端保存记录的原因是？', ['便于追溯、统计和改进服务', '占满磁盘', '隐藏错误', '替代用户输入'], '便于追溯、统计和改进服务', '问答和识别记录可用于教学复盘与服务优化。'],
    ['Spring Boot 全局异常处理的价值是？', ['统一错误返回结构', '自动美化图片', '替代数据库', '生成考试题'], '统一错误返回结构', '统一响应让前端更容易处理错误。'],
    ['实训中发现设备数据波动异常，应先做什么？', ['检查安装、线路、供电和传感器标定', '立即改前端颜色', '删除所有课程', '重命名项目'], '检查安装、线路、供电和传感器标定', '异常排查应先从硬件和数据源开始。'],
    ['智慧农业项目可复制的关键是什么？', ['低成本硬件、标准接口和清晰课程', '只做复杂动画', '依赖单台电脑', '不写文档'], '低成本硬件、标准接口和清晰课程', '可复制性来自轻量方案、标准化和可教学。'],
  ]),
  农户培训: makeExamQuestions('farmer', [
    ['水肥一体化的核心目标是什么？', ['按需供水供肥，提高效率', '浇水越多越好', '只施肥不浇水', '完全不用管理'], '按需供水供肥，提高效率', '按作物需求供给可节水节肥并稳定生长。'],
    ['滴灌管线堵塞时，首先应检查什么？', ['过滤器、压力和管线杂质', '课程分类', '网页图片', '用户昵称'], '过滤器、压力和管线杂质', '堵塞常与过滤、压力和杂质有关。'],
    ['病虫害早期识别的好处是什么？', ['降低扩散和防治成本', '让作物不用浇水', '自动提高价格', '不用巡田'], '降低扩散和防治成本', '早发现、早处理能减少损失。'],
    ['拍照识病时，最好拍摄哪些信息？', ['整株、叶片正反面和病斑特写', '只拍天空', '只拍鞋子', '只拍模糊影子'], '整株、叶片正反面和病斑特写', '多角度图片能提高判断依据。'],
    ['农事记录最适合记录什么？', ['播种、施肥、用药、采收和天气', '电视剧名称', '手机壁纸', '导航按钮'], '播种、施肥、用药、采收和天气', '完整记录有助于复盘生产过程和产量。'],
    ['连续阴雨后应重点关注什么？', ['高湿引发的病害风险', '网页是否变窄', '课程封面', '登录按钮'], '高湿引发的病害风险', '阴雨高湿环境容易诱发部分真菌性病害。'],
    ['使用农药前应优先查看什么？', ['标签说明和安全间隔期', '网页标题', '图片大小', '按钮颜色'], '标签说明和安全间隔期', '规范用药关系到安全和农产品质量。'],
    ['智能监测数据对农户的直接帮助是？', ['及时了解田间环境变化', '替代所有田间管理', '自动销售产品', '改变作物品种'], '及时了解田间环境变化', '数据能帮助判断是否需要灌溉、通风或巡查。'],
    ['温室补光一般用于什么情况？', ['自然光不足时补充光照', '土壤太湿时排水', '设备离线时报警', '课程播放时静音'], '自然光不足时补充光照', '补光用于改善光照条件，不能替代其他管理。'],
    ['合作社推广智慧农业时，适合先做什么？', ['小范围示范再复制', '一次性全村重投入', '不培训直接使用', '只买设备不维护'], '小范围示范再复制', '示范田能降低风险并形成可复制经验。'],
    ['传感器数据异常时，农户应如何看待？', ['结合现场情况核实', '完全相信不查看现场', '立即停止生产', '只改手机亮度'], '结合现场情况核实', '数据是辅助决策，现场观察仍然重要。'],
    ['产量预估需要哪些基础信息？', ['种植面积、长势、历史产量和管理记录', '页面宽度', '按钮数量', '课程颜色'], '种植面积、长势、历史产量和管理记录', '多维信息能提高预估可靠性。'],
    ['黄色粘虫板常用于什么？', ['监测部分小型飞虫', '测土壤温度', '补充光照', '给水加压'], '监测部分小型飞虫', '粘虫板可辅助判断虫口变化。'],
    ['AI农技建议最适合作为什么？', ['辅助参考和学习资料', '唯一决策依据', '替代农技员现场诊断', '无需验证的命令'], '辅助参考和学习资料', '农业问题受地区、天气和品种影响，需要综合判断。'],
    ['低成本智慧农业落地应优先解决什么？', ['真实痛点和易用性', '页面特效数量', '设备越贵越好', '功能越复杂越好'], '真实痛点和易用性', '农户愿意持续使用的前提是有用、易用、成本可接受。'],
    ['灌溉前查看土壤湿度的意义是？', ['避免过量或不足灌溉', '让图片更清晰', '改变课程顺序', '提高登录速度'], '避免过量或不足灌溉', '土壤湿度能帮助做按需灌溉。'],
    ['发现虫害后不建议马上做什么？', ['盲目混用多种药剂', '拍照记录', '咨询农技人员', '查看发生范围'], '盲目混用多种药剂', '盲目用药可能造成药害、抗性和安全问题。'],
    ['农产品品牌建设可以结合什么数据？', ['种植记录、品质检测和产地故事', '网页滚动条', '课程按钮', '浏览器窗口'], '种植记录、品质检测和产地故事', '可信记录能支撑品牌和溯源。'],
    ['政策补贴申报通常需要准备什么？', ['主体资料、项目材料和证明记录', '页面截图即可', '随机口号', '课程封面'], '主体资料、项目材料和证明记录', '规范材料能提高申报效率。'],
    ['智慧农业助农最终追求什么？', ['降本增效、绿色生产和持续增收', '只增加设备数量', '只展示大屏', '不关注农户使用'], '降本增效、绿色生产和持续增收', '技术落地要服务真实生产和乡村振兴。'],
  ]),
}

const filteredCourses = computed(() => {
  if (currentCategory.value === '全部') return courses.value
  return courses.value.filter((course) => course.category === currentCategory.value)
})

const currentVideo = computed(() => {
  const course = currentCourse.value
  const category = course?.category || currentCategory.value
  const categoryVideo = videoByCategory[category] || videoByCategory['小学启蒙']
  return {
    title: course?.title || categoryVideo.title,
    subtitle: course ? `${course.level} · ${course.duration}` : categoryVideo.subtitle,
    cover: courseCovers[course?.title] || course?.coverUrl || categoryVideo.cover,
    description: course?.description || categoryVideo.description,
  }
})

const currentExamQuestions = computed(() => examBank[activeExamLevel.value] || examBank['小学启蒙'])
const examAnsweredCount = computed(() => currentExamQuestions.value.filter((item) => examAnswers[item.id]).length)
const examScore = computed(() =>
  currentExamQuestions.value.reduce((score, item) => score + (examAnswers[item.id] === item.answer ? 1 : 0), 0),
)
const examProgress = computed(() => Math.round((examAnsweredCount.value / currentExamQuestions.value.length) * 100))

function selectCategory(category) {
  currentCategory.value = category
  const nextCourse = category === '全部' ? courses.value[0] : courses.value.find((course) => course.category === category)
  currentCourse.value = nextCourse || courses.value[0] || null
}

function selectCourse(course) {
  currentCourse.value = course
  currentCategory.value = course.category
}

function clearExamAnswers() {
  Object.keys(examAnswers).forEach((key) => {
    delete examAnswers[key]
  })
}

function selectExamLevel(level) {
  activeExamLevel.value = level
  examSubmitted.value = false
  clearExamAnswers()
}

function selectExamAnswer(questionId, option) {
  if (examSubmitted.value) return
  examAnswers[questionId] = option
}

function submitExam() {
  if (examAnsweredCount.value < currentExamQuestions.value.length) {
    ElMessage.warning(`还差 ${currentExamQuestions.value.length - examAnsweredCount.value} 题，请完成后再提交`)
    return
  }
  examSubmitted.value = true
  ElMessage.success(`本次得分 ${examScore.value}/${currentExamQuestions.value.length}`)
}

function resetExam() {
  examSubmitted.value = false
  clearExamAnswers()
}

function normalizeCourseRows(rows) {
  if (!rows?.length) return fallbackCourses
  const normalizedRows = rows.map((course, index) => {
    const fallback = fallbackCourses[index] || fallbackCourses.find((item) => item.category === course.category) || fallbackCourses[0]
    const category = categories.includes(course.category) ? course.category : fallback.category
    const title = course.title || fallback.title
    return {
      ...fallback,
      ...course,
      category,
      title,
      duration: course.duration || fallback.duration,
      level: course.level || fallback.level,
      description: course.description || fallback.description,
      coverUrl: course.coverUrl || courseCovers[title] || courseCovers[fallback.title],
    }
  })

  // 后端数据库若暂时只有少量课程，用本地课程补齐页面展示密度。
  const existedTitles = new Set(normalizedRows.map((course) => course.title))
  const supplements = fallbackCourses.filter((course) => !existedTitles.has(course.title))
  return [...normalizedRows, ...supplements]
}

onMounted(async () => {
  courses.value = normalizeCourseRows(await getCourses())
  currentCourse.value = courses.value[0]
})
</script>

<template>
  <AppLayout>
    <section class="section-title course-hero" v-reveal>
      <p class="section-kicker">COURSE CENTER</p>
      <h1>科普课程中心</h1>
      <span>按学习层级切换课程导航，每个层级匹配不同课程视频和实践说明。</span>
    </section>

    <section class="course-filter page-card" v-reveal>
      <span>课程分类</span>
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        :class="{ active: currentCategory === category }"
        @click="selectCategory(category)"
      >
        {{ category }}
      </button>
    </section>

    <section class="course-layout">
      <div class="page-card course-list-panel" v-reveal="'left'">
        <div class="course-list-head">
          <h2>课程列表</h2>
          <span>{{ filteredCourses.length }} 门课程</span>
        </div>
        <div class="course-list">
          <button
            v-for="course in filteredCourses"
            :key="course.id"
            type="button"
            :class="{ active: currentCourse?.id === course.id }"
            @click="selectCourse(course)"
          >
            <span>{{ course.category }}</span>
            <strong>{{ course.title }}</strong>
            <small>{{ course.level }} · {{ course.duration }}</small>
          </button>
        </div>
      </div>

      <div class="page-card video-panel" v-reveal="'right'">
        <h2>视频播放容器</h2>
        <div class="video-placeholder course-video-card" :style="{ backgroundImage: `url(${currentVideo.cover})` }">
          <div>
            <span>{{ currentCourse?.category || currentCategory }}</span>
            <p>{{ currentVideo.title }}</p>
            <strong>{{ currentVideo.subtitle }}</strong>
            <small>{{ currentVideo.description }}</small>
          </div>
        </div>
      </div>
    </section>

    <section class="exam-center page-card" v-reveal>
      <div class="exam-head">
        <div>
          <p class="section-kicker">LEARNING CHECK</p>
          <h2>分层能力考试</h2>
          <span>每个学习层级提供 20 题模拟考试，提交后显示得分和解析，帮助学生把课程知识真正记住。</span>
        </div>
        <div class="exam-score-card">
          <span>{{ activeExamLevel }}</span>
          <strong v-if="examSubmitted">{{ examScore }}/20</strong>
          <strong v-else>{{ examAnsweredCount }}/20</strong>
          <small>{{ examSubmitted ? '本次得分' : '已完成题数' }}</small>
        </div>
      </div>

      <div class="exam-level-tabs">
        <button
          v-for="level in examLevels"
          :key="level"
          type="button"
          :class="{ active: activeExamLevel === level }"
          @click="selectExamLevel(level)"
        >
          {{ level }}
        </button>
      </div>

      <div class="exam-layout">
        <aside class="exam-summary">
          <strong>考试说明</strong>
          <p>根据当前层级抽取固定 20 题，适合作为课程学习后的课堂测验或自学巩固。</p>
          <div class="exam-progress-bar">
            <i :style="{ width: `${examProgress}%` }"></i>
          </div>
          <span>答题进度 {{ examProgress }}%</span>
          <button type="button" class="exam-submit" @click="submitExam">提交考试</button>
          <button type="button" class="exam-reset" @click="resetExam">重新作答</button>
        </aside>

        <div class="exam-question-list">
          <article v-for="(item, index) in currentExamQuestions" :key="item.id" class="exam-question-card">
            <div class="exam-question-title">
              <span>第 {{ index + 1 }} 题</span>
              <strong>{{ item.question }}</strong>
            </div>
            <div class="exam-options">
              <button
                v-for="option in item.options"
                :key="option"
                type="button"
                :class="{
                  selected: examAnswers[item.id] === option,
                  correct: examSubmitted && item.answer === option,
                  wrong: examSubmitted && examAnswers[item.id] === option && item.answer !== option,
                }"
                @click="selectExamAnswer(item.id, option)"
              >
                {{ option }}
              </button>
            </div>
            <p v-if="examSubmitted" class="exam-explain">
              正确答案：{{ item.answer }}。{{ item.explain }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="achievement-wall page-card" v-reveal>
      <h2>课程成果墙</h2>
      <div class="achievement-grid">
        <article v-for="achievement in achievements" :key="achievement.title" class="achievement-card" v-reveal>
          <img :src="achievement.image" :alt="achievement.title" />
          <div>
            <strong>{{ achievement.title }}</strong>
            <span>{{ achievement.text }}</span>
          </div>
        </article>
      </div>
    </section>
  </AppLayout>
</template>
