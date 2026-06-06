create database if not exists agri_ai_platform default character set utf8mb4 collate utf8mb4_general_ci;
use agri_ai_platform;

drop table if exists practice_activity;
drop table if exists qa_record;
drop table if exists course_lesson;
drop table if exists course;
drop table if exists alert_event;
drop table if exists environment_data;
drop table if exists iot_device;
drop table if exists farm_site;
drop table if exists sys_user;

create table sys_user (
  id bigint primary key auto_increment comment '用户ID',
  username varchar(50) not null unique comment '登录账号',
  password varchar(100) not null comment '登录密码，MVP演示使用明文，生产环境必须改为BCrypt等哈希',
  real_name varchar(50) not null comment '真实姓名',
  role varchar(30) not null default 'USER' comment '角色：ADMIN/TEACHER/FARMER/STUDENT',
  phone varchar(30) comment '联系电话',
  avatar_url varchar(255) comment '头像地址',
  created_at datetime not null default current_timestamp comment '创建时间'
) comment='系统用户表';

create table farm_site (
  id bigint primary key auto_increment comment '园区ID',
  site_name varchar(100) not null comment '园区名称',
  site_type varchar(40) not null comment '园区类型：校园农场/乡村示范田/温室大棚',
  location varchar(200) comment '位置',
  manager_name varchar(50) comment '负责人',
  description varchar(500) comment '园区说明',
  status varchar(30) not null default 'NORMAL' comment '状态',
  created_at datetime not null default current_timestamp comment '创建时间'
) comment='智慧农业园区/实践基地表';

create table iot_device (
  id bigint primary key auto_increment comment '设备ID',
  site_id bigint not null comment '所属园区ID',
  device_code varchar(80) not null unique comment '设备编码',
  device_name varchar(100) not null comment '设备名称',
  device_type varchar(40) not null comment '设备类型：SENSOR/IRRIGATION/LIGHT/CAMERA',
  area_name varchar(80) comment '所在区域',
  status varchar(30) not null default 'ONLINE' comment '设备状态：ONLINE/OFFLINE/MAINTENANCE',
  battery_level int comment '电量百分比',
  last_seen_at datetime comment '最后在线时间',
  created_at datetime not null default current_timestamp comment '创建时间',
  index idx_device_status(status),
  constraint fk_device_site foreign key (site_id) references farm_site(id)
) comment='物联网设备表';

create table environment_data (
  id bigint primary key auto_increment comment '数据ID',
  site_id bigint comment '园区ID',
  device_id bigint comment '设备ID',
  air_temperature decimal(8,2) comment '空气温度',
  air_humidity decimal(8,2) comment '空气湿度',
  soil_humidity decimal(8,2) comment '土壤湿度',
  light_intensity decimal(10,2) comment '光照强度',
  co2 decimal(10,2) comment '二氧化碳浓度',
  ph decimal(6,2) comment '土壤PH',
  created_at datetime not null default current_timestamp comment '采集时间',
  index idx_environment_created_at(created_at),
  index idx_environment_site_created_at(site_id, created_at),
  constraint fk_environment_site foreign key (site_id) references farm_site(id),
  constraint fk_environment_device foreign key (device_id) references iot_device(id)
) comment='农业环境监测数据表';

create table alert_event (
  id bigint primary key auto_increment comment '告警ID',
  site_id bigint comment '园区ID',
  device_id bigint comment '设备ID',
  alert_type varchar(60) not null comment '告警类型',
  level varchar(20) not null default 'INFO' comment '级别：INFO/WARN/CRITICAL',
  title varchar(120) not null comment '告警标题',
  content varchar(500) comment '告警内容',
  resolved tinyint(1) not null default 0 comment '是否已处理',
  created_at datetime not null default current_timestamp comment '告警时间',
  resolved_at datetime comment '处理时间',
  index idx_alert_resolved_created_at(resolved, created_at),
  constraint fk_alert_site foreign key (site_id) references farm_site(id),
  constraint fk_alert_device foreign key (device_id) references iot_device(id)
) comment='设备与环境告警事件表';

create table course (
  id bigint primary key auto_increment comment '课程ID',
  category varchar(50) not null comment '课程分类',
  title varchar(100) not null comment '课程标题',
  description varchar(500) comment '课程简介',
  duration varchar(30) comment '课程总时长',
  level varchar(30) comment '课程难度',
  cover_url varchar(255) comment '封面图',
  video_url varchar(255) comment '视频地址',
  target_audience varchar(100) comment '适用人群',
  created_at datetime not null default current_timestamp comment '创建时间'
) comment='科普课程表';

create table course_lesson (
  id bigint primary key auto_increment comment '章节ID',
  course_id bigint not null comment '课程ID',
  title varchar(120) not null comment '章节标题',
  sort_no int not null default 1 comment '排序',
  video_url varchar(255) comment '章节视频',
  content text comment '章节内容',
  created_at datetime not null default current_timestamp comment '创建时间',
  constraint fk_lesson_course foreign key (course_id) references course(id)
) comment='科普课程章节表';

create table qa_record (
  id bigint primary key auto_increment comment '问答ID',
  user_id bigint comment '用户ID',
  question varchar(1000) not null comment '用户问题',
  answer text comment 'AI回答',
  source varchar(40) not null default 'MOCK' comment '回答来源：MOCK/LLM/RAG',
  created_at datetime not null default current_timestamp comment '创建时间',
  constraint fk_qa_user foreign key (user_id) references sys_user(id)
) comment='用户问答记录表';

create table practice_activity (
  id bigint primary key auto_increment comment '实践活动ID',
  site_id bigint comment '园区ID',
  title varchar(120) not null comment '活动标题',
  activity_type varchar(50) not null comment '活动类型：研学/劳动实践/农技培训/科创',
  target_group varchar(80) comment '目标群体',
  start_time datetime comment '开始时间',
  end_time datetime comment '结束时间',
  status varchar(30) not null default 'PLANNED' comment '状态：PLANNED/ONGOING/FINISHED',
  summary varchar(500) comment '活动摘要',
  created_at datetime not null default current_timestamp comment '创建时间',
  constraint fk_activity_site foreign key (site_id) references farm_site(id)
) comment='科普实践活动表';

insert into sys_user(username, password, real_name, role, phone)
values
('admin', '123456', '平台管理员', 'ADMIN', '13800000000'),
('teacher', '123456', '科普教师', 'TEACHER', '13800000001'),
('farmer', '123456', '示范农户', 'FARMER', '13800000002');

insert into farm_site(site_name, site_type, location, manager_name, description, status) values
('校园智慧温室', '校园农场', '示范中学劳动实践基地', '科普教师', '面向中小学生开放的微型智慧农业实践基地', 'NORMAL'),
('乡村助农示范田', '乡村示范田', '青禾村合作社', '示范农户', '低成本传感器与水肥控制示范区域', 'NORMAL');

insert into iot_device(site_id, device_code, device_name, device_type, area_name, status, battery_level, last_seen_at) values
(1, 'SENSOR-GH-001', '温室环境监测节点', 'SENSOR', 'A区番茄架', 'ONLINE', 92, now()),
(1, 'IRR-GH-001', '智能滴灌控制器', 'IRRIGATION', 'A区滴灌管线', 'ONLINE', 88, now()),
(1, 'LIGHT-GH-001', '补光灯控制器', 'LIGHT', '育苗区', 'MAINTENANCE', 76, date_sub(now(), interval 30 minute)),
(2, 'SENSOR-FIELD-001', '露天田间监测节点', 'SENSOR', '示范田东侧', 'OFFLINE', 24, date_sub(now(), interval 2 hour));

insert into environment_data(site_id, device_id, air_temperature, air_humidity, soil_humidity, light_intensity, co2, ph, created_at) values
(1, 1, 24.0, 70.0, 48.0, 12800.0, 420.0, 6.8, date_sub(now(), interval 6 day)),
(1, 1, 25.0, 69.0, 46.0, 14600.0, 425.0, 6.7, date_sub(now(), interval 5 day)),
(1, 1, 27.0, 65.0, 44.0, 17200.0, 438.0, 6.7, date_sub(now(), interval 4 day)),
(1, 1, 28.0, 62.0, 43.0, 19800.0, 452.0, 6.6, date_sub(now(), interval 3 day)),
(1, 1, 27.0, 66.0, 42.0, 18600.0, 446.0, 6.6, date_sub(now(), interval 2 day)),
(1, 1, 26.0, 68.0, 45.0, 16300.0, 431.0, 6.7, date_sub(now(), interval 1 day)),
(1, 1, 25.0, 71.0, 47.0, 13900.0, 418.0, 6.8, now());

insert into alert_event(site_id, device_id, alert_type, level, title, content, resolved, created_at) values
(1, 3, 'DEVICE_MAINTENANCE', 'WARN', '补光灯需要维护', '育苗区补光灯连续30分钟未响应，请检查线路或控制器。', 0, date_sub(now(), interval 20 minute)),
(2, 4, 'DEVICE_OFFLINE', 'CRITICAL', '露天监测节点离线', '示范田东侧监测节点超过2小时未上报数据。', 0, date_sub(now(), interval 2 hour)),
(1, 1, 'SOIL_HUMIDITY_LOW', 'INFO', '土壤湿度偏低', 'A区番茄架土壤湿度低于45%，建议观察是否需要补水。', 1, date_sub(now(), interval 1 day));

insert into course(category, title, description, duration, level, cover_url, video_url, target_audience) values
('小学启蒙', '农业里的黑科技', '从种子发芽、无土栽培和智能种植箱认识智慧农业。', '12分钟', '入门', '', '', '小学劳动教育'),
('小学启蒙', '小小气象观察员', '用温湿度和光照记录表观察植物每天的生长变化。', '15分钟', '启蒙', '', '', '小学劳动教育'),
('小学启蒙', '阳台菜园实验课', '带学生完成一次简单的盆栽观察和浇水实验。', '16分钟', '实践', '', '', '小学劳动教育'),
('初中科创', '物联网与农业监测', '结合物理、生物知识理解传感器采集数据。', '18分钟', '进阶', '', '', '初中科创社团'),
('初中科创', '传感器数据变成折线图', '把温湿度、土壤湿度等数据整理成可读的趋势图。', '22分钟', '进阶', '', '', '初中科创社团'),
('初中科创', 'AI识别植物病害入门', '了解图像识别如何辅助发现叶片斑点、黄化等问题。', '20分钟', '实验', '', '', '初中科创社团'),
('职教实训', '智慧农场搭建实训', '从设备接线、数据采集到前端看板完成一次综合实训。', '32分钟', '实操', '', '', '涉农专业学生'),
('职教实训', 'MQTT数据上报演示', '理解设备消息发布、后端订阅和前端实时展示流程。', '28分钟', '实操', '', '', '涉农专业学生'),
('职教实训', '智能温室控制逻辑', '围绕灌溉、补光、通风等场景设计自动控制规则。', '26分钟', '项目', '', '', '涉农专业学生'),
('农户培训', '水肥一体化基础操作', '面向农户讲解滴灌、水肥管理和设备日常维护。', '20分钟', '应用', '', '', '家庭农场与合作社'),
('农户培训', '病虫害早期识别与处理', '用图片识别和田间观察结合，形成初步防治建议。', '24分钟', '应用', '', '', '家庭农场与合作社'),
('农户培训', '农事记录与产量预估', '通过农事记录、环境数据和销售节点做轻量化经营管理。', '18分钟', '管理', '', '', '家庭农场与合作社');

insert into course_lesson(course_id, title, sort_no, video_url, content) values
(1, '认识传感器：让植物会说话', 1, '', '通过温湿度、光照和土壤湿度数据理解作物生长环境。'),
(1, 'AI如何帮助农民做判断', 2, '', '用病虫害识别和问答助手解释AI在农业中的基础应用。'),
(2, '从数据采集到折线图', 1, '', '学习传感器采集、接口返回和图表展示的完整路径。'),
(3, '搭建一个可演示的智慧温室', 1, '', '完成设备、数据、告警和课程联动的基础实训。');

insert into qa_record(user_id, question, answer, source) values
(1, '番茄叶片发黄怎么办？', '建议先排查浇水、光照、缺素和病虫害因素，再结合现场图片判断。', 'MOCK');

insert into practice_activity(site_id, title, activity_type, target_group, start_time, end_time, status, summary) values
(1, '校园智慧温室观察课', '劳动实践', '七年级学生', date_add(now(), interval 2 day), date_add(date_add(now(), interval 2 day), interval 2 hour), 'PLANNED', '学生分组记录环境数据并完成作物观察卡。'),
(2, '新农人智慧灌溉培训', '农技培训', '合作社农户', date_add(now(), interval 5 day), date_add(date_add(now(), interval 5 day), interval 3 hour), 'PLANNED', '讲解传感器读数、滴灌控制和异常告警处理。');
