# 机器狗巡检系统 - 模块化设计说明

## 项目结构

```
robot/
├── styles/                # 样式文件目录
│   └── robot-common.css  # 机器狗模块通用样式
├── scripts/               # 脚本文件目录
│   ├── robot-data.js     # 数据模块（Mock数据）
│   ├── robot-utils.js    # 工具函数模块
│   └── robot-controller.js # 主控制器模块
└── README.md              # 本文档
```

## 模块说明

### 1. 样式模块 (robot/styles/robot-common.css)
包含机器狗系统所有页面的通用样式，包括：
- 卡片样式
- 数据展示样式
- 状态标签样式
- 视频播放器样式
- 告警列表样式
- 图表占位样式

### 2. 数据模块 (robot/scripts/robot-data.js)
包含所有Mock数据，包括：
- `robotDevices`: 机器狗设备列表
- `latestAlarms`: 最新告警列表
- `alarmList`: 告警列表
- `taskList`: 任务列表
- `pageTitleMap`: 页面标题映射

### 3. 工具函数模块 (robot/scripts/robot-utils.js)
包含通用工具函数，包括：
- `getBatteryColor()`: 获取电量颜色
- `getHealthScoreColor()`: 获取健康评分颜色
- `getHealthScoreTagType()`: 获取健康评分标签类型
- `getHealthScoreLevel()`: 获取健康评分等级
- `getLevelType()`: 获取安全等级类型
- `getLevelClass()`: 获取安全等级类名

### 4. 主控制器模块 (robot/scripts/robot-controller.js)
包含Vue应用的主要逻辑，包括：
- `setupRobotModule()`: 初始化Vue应用
- 所有页面的响应式数据
- 所有页面的交互方法
- 页面跳转逻辑

## 第一阶段功能模块

### 1. 机器狗健康状态监测 (/robot-health)
- 设备选择与切换
- 在线状态、电量百分比、运行模式展示
- 实时数据（电池电压、温度、速度、姿态角）
- 健康评分与指标
- 状态历史图表占位

### 2. 设备列表管理 (/robot-list)
- 统计卡片（在线/离线设备数、今日任务、今日告警）
- 设备筛选与搜索
- 设备列表表格
- 查看详情、重启、远程控制操作

### 3. 实时视频查看 (/robot-video)
- 设备选择
- 720P视频画面占位
- 视频控制按钮（缩放、全屏、截图）
- 当前设备信息展示

### 4. 电量上报与告警 (/robot-battery)
- 电量概览图表
- 设备电量列表
- 最新告警Top 5
- 告警列表与处理操作（确认、处理、关闭）

### 5. 巡检任务管理 (/robot-task)
- 创建任务对话框
- 任务筛选
- 任务列表展示
- 任务详情查看

## 主文件 (index.html)

主HTML文件负责：
- 引入所有外部依赖库（Vue、Element Plus、Element Plus Icons）
- 引入所有机器狗模块文件
- 页面结构与导航菜单
- 所有五个功能模块的页面内容
- 创建任务对话框
- 初始化Vue应用

## 使用说明

1. 直接在浏览器中打开 `index.html` 即可查看完整的系统
2. 点击左侧导航菜单的"机器狗巡检"展开子菜单
3. 点击各个子菜单查看不同的功能页面
4. 所有交互功能都已实现（按钮点击、弹窗、提示等）

## 设计规范

所有页面都遵循以下设计规范：
- 统一的卡片式布局
- 一致的配色方案
- 标准的Element Plus组件
- 完整的交互反馈
- 响应式设计

## 备份文件

原始文件已备份为 `index.html.backup`，如需回退可使用该文件。

