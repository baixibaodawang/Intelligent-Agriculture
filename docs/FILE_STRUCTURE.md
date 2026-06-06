# 文件结构

```text
Intelligent Agriculture/
├─ client/                         Vue3 + Vite 前端工程
│  ├─ src/
│  │  ├─ app/                      应用装配：bootstrap、router、plugins
│  │  ├─ shared/                   通用 request、utils
│  │  ├─ features/                 auth/monitor/system 等业务能力入口
│  │  ├─ pages/                    路由页面组合层
│  │  ├─ api/                      Axios 请求封装和业务 API
│  │  ├─ assets/                   静态资源
│  │  ├─ components/               公共布局和业务组件
│  │  ├─ router/                   Vue Router 路由与登录守卫
│  │  ├─ stores/                   Pinia 全局状态
│  │  ├─ styles/                   全局样式
│  │  ├─ utils/                    工具函数
│  │  └─ views/                    页面：login/home/monitor/aiHelper/course/about
│  ├─ tests/                       前端源码结构测试
│  ├─ package.json
│  └─ vite.config.js
├─ backend/                        Java Spring Boot 后端工程
│  ├─ src/main/java/com/agri/
│  │  ├─ interfaces/web/           清洁架构 HTTP 适配器
│  │  ├─ application/              应用用例层
│  │  ├─ domain/repository/        领域仓储端口
│  │  ├─ infrastructure/           MyBatis 仓储适配器等基础设施
│  │  ├─ common/                   统一返回结果
│  │  ├─ config/                   跨域等配置
│  │  ├─ controller/               REST API 控制器
│  │  ├─ dto/                      请求和响应 DTO
│  │  ├─ entity/                   数据库实体
│  │  ├─ exception/                全局异常处理
│  │  ├─ mapper/                   MyBatis Mapper
│  │  ├─ mqtt/                     MQTT 设备数据接入
│  │  ├─ realtime/                 SSE 实时推送
│  │  └─ service/                  业务服务层
│  ├─ src/main/resources/
│  │  ├─ sql/schema.sql            MySQL 建表和演示数据
│  │  └─ application.yml           数据库、MQTT、端口配置
│  └─ pom.xml
├─ docs/
│  ├─ ARCHITECTURE.md              系统架构与可扩展设计
│  ├─ API.md                       API 端点说明
│  └─ FILE_STRUCTURE.md            项目目录说明
├─ tests/                          后端结构与文档检查测试
└─ README.md                       启动、联调、扩展说明
```

## UI 架构

前端不是单页海报，而是登录后进入工作台式产品：

- 页面目录：`client/src/views`
- 后端目录：`backend/src/main/java`
- `LoginView`：平台登录，支持真实后端接口失败后的演示兜底。
- `AppLayout`：顶部信息栏 + 左侧导航 + 主体内容区，适合继续扩展后台模块。
- `HomeView`：项目总览、轮播图、场景地图、项目路线图。
- `MonitorView`：环境指标卡、趋势图、设备控制占位、告警和设备状态。
- `AiHelperView`：图片上传识别、农业问答、推荐问题、知识沉淀。
- `CourseView`：课程筛选、课程卡片、视频播放容器、成果展示。
- `AboutView`：团队、理念、合作方和项目价值展示。
