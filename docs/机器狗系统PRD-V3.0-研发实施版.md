# 机器狗系统PRD V3.0 - 立体安防智能巡检系统（研发实施版）

## 文档说明

**本文档面向对象**：产品经理、研发团队、项目经理  
**文档用途**：产品汇报 + 研发任务分解与排期  
**版本**：V3.0  
**更新日期**：2026-04-14

---

## 一、项目概述

### 1.1 项目背景

为武汉公交安全管理平台开发机器狗巡检系统，构建"固定监控+移动机器狗"立体式安防监控网络，实现公交场站从被动监控到主动感知、智能决策、自主响应的全面升级。

### 1.2 核心目标

| 目标维度 | 具体指标 | 预期效果 |
|---------|---------|---------|
| **响应速度** | 告警发现到机器狗到场 < 3分钟 | 秒级感知、分钟级响应 |
| **识别精度** | 关键告警准确率 > 95% | 多模态融合、边缘确认 |
| **覆盖范围** | 监控盲区率 < 5% | 立体覆盖、动态补盲 |
| **闭环完整** | 事件处置闭环率 100% | 全流程追踪、自动归档 |

### 1.3 应用场景

- **消防安全**：明火、烟雾、异常高温检测与处置
- **人员安全**：非法入侵、人员倒地、异常聚集检测
- **车辆安全**：车辆漏油、冒烟、碰撞检测
- **设备安全**：设备异常、漏水、异响检测
- **环境安全**：有害气体泄漏、异常温湿度检测

---

## 二、系统架构设计

### 2.1 总体架构

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        【云端决策与管理中心】                            │
│   全局态势分析 · 大数据分析 · 策略优化 · 数字孪生 · 报表统计              │
├─────────────────────────────────────────────────────────────────────────┤
│                        【边缘智能计算中枢】★核心层                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │  AI识别引擎 · 多模态融合 · 智能调度决策 · 本地推理 · 数据过滤     │   │
│  │  实时视频分析 · 事件确认机制 · 指令下发引擎 · 状态同步管理         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────┤
│                        【立体感知网络层】                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  固定监控网  │  │  机器狗集群  │  │  环境感知网  │  │  执行设备网  │    │
│  │  摄像头阵列  │  │  移动节点    │  │  传感器阵列  │  │  消防/广播   │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
├─────────────────────────────────────────────────────────────────────────┤
│                        【基础设施层】                                    │
│   5G专网/工业以太网 · 边缘计算节点 · 时空数据库 · 安全加密体系            │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2.2 边缘终端核心能力

#### 2.2.1 硬件规格要求

| 能力维度 | 配置要求 | 功能说明 |
|---------|---------|---------|
| **AI算力** | ≥ 21 TOPS (INT8) | 本地实时视频分析 |
| **视频接入** | ≥ 16路1080P并发 | 固定摄像头+机器狗视频统一接入 |
| **存储能力** | ≥ 4TB SSD | 本地事件录像、缓存数据 |
| **网络接口** | 5G + 千兆以太网 | 低延迟数据传输、指令下发 |
| **环境适应** | -20°C ~ 60°C | 适应场站户外环境 |

#### 2.2.2 软件功能模块

```
边缘智能计算终端功能架构

【感知接入层】
├─ 固定摄像头视频流接入 (GB28181/RTSP)
├─ 机器狗视频/数据接入 (WebSocket/MQTT)
├─ 环境传感器数据接入 (Modbus/LoRa)
└─ 执行设备控制接入 (HTTP/TCP)

【智能分析层】
├─ AI识别引擎
│   ├─ 消防安全识别（明火/烟雾/高温）
│   ├─ 人员安全识别（入侵/倒地/聚集）
│   ├─ 车辆安全识别（漏油/冒烟/碰撞）
│   └─ 环境安全识别（气体/温湿度异常）
├─ 多模态融合确认
│   ├─ 视频AI + 传感器交叉验证
│   └─ 时序一致性校验
└─ 事件过滤与分级
    ├─ 误报过滤
    └─ 事件分级 (P0-P4)

【决策调度层】
├─ 机器狗智能调度算法
│   ├─ 距离因子
│   ├─ 电量因子
│   ├─ 能力因子
│   └─ 状态因子
├─ 路径规划引擎
└─ 指令生成与下发

【数据管理层】
├─ 本地数据缓存
├─ 云端数据同步
├─ 设备状态管理
└─ 配置参数管理
```

---

## 三、告警类型体系（全面覆盖）

### 3.1 告警分类矩阵

| 告警大类 | 告警子类 | 识别方式 | 机器狗处置动作 | 优先级 |
|---------|---------|---------|---------------|-------|
| **消防安全** | 明火检测 | 视频AI+温度传感器 | 现场确认、多角度取证、引导疏散 | P0 |
| | 烟雾检测 | 视频AI+烟雾传感器 | 现场确认、寻找火源、取证 | P0 |
| | 异常高温 | 热成像+温度传感器 | 现场测温、定位热源、取证 | P1 |
| **人员安全** | 非法入侵 | 视频AI+门禁联动 | 现场警告、跟随记录、取证 | P1 |
| | 人员倒地 | 视频AI姿态识别 | 现场查看、生命体征确认、救援引导 | P0 |
| | 异常聚集 | 视频AI人数统计 | 现场查看、人群疏导、取证 | P2 |
| | 人员徘徊 | 视频AI行为分析 | 现场警告、身份确认、取证 | P2 |
| **车辆安全** | 车辆冒烟 | 视频AI | 现场确认、定位车辆、取证 | P0 |
| | 车辆漏油 | 视频AI | 现场确认、危险区域标记、取证 | P1 |
| | 车辆碰撞 | 视频AI+震动传感器 | 现场查看、事故记录、取证 | P1 |
| | 车辆违停 | 视频AI | 现场拍照、车牌记录、取证 | P3 |
| **设备安全** | 设备冒烟 | 视频AI | 现场确认、设备定位、取证 | P0 |
| | 设备漏水 | 视频AI+水浸传感器 | 现场确认、漏点定位、取证 | P2 |
| | 设备异响 | 音频AI | 现场监听、声源定位、取证 | P2 |
| **环境安全** | 有害气体 | 气体传感器 | 现场检测、浓度测量、取证 | P0 |
| | 异常温湿度 | 温湿度传感器 | 现场检测、区域扫描、取证 | P3 |

### 3.2 告警分级标准

```
┌─────────────────────────────────────────────────────────────┐
│                    告警分级响应体系                          │
├──────────┬──────────┬──────────────┬────────────────────────┤
│  告警级别 │  颜色标识 │   触发条件    │      响应机制          │
├──────────┼──────────┼──────────────┼────────────────────────┤
│  P0-紧急 │   红色   │ 火灾/人员伤亡 │ 自动119/120+机器狗到场  │
│  P1-严重 │   橙色   │ 重大安全隐患  │ 自动通知+机器狗到场确认 │
│  P2-重要 │   黄色   │ 一般安全异常  │ 系统告警+人工确认       │
│  P3-一般 │   蓝色   │ 轻微异常/提醒 │ 记录日志+定期汇总       │
│  P4-信息 │   灰色   │ 状态变化通知  │ 仅记录不告警           │
└──────────┴──────────┴──────────────┴────────────────────────┘
```

### 3.3 各类告警处置流程

#### 3.3.1 消防安全类（以明火为例）

```
【明火检测处置流程】

固定摄像头AI检测到明火 (置信度>85%)
           ↓
边缘终端多模态融合确认
├─ 视频AI连续验证 (5帧)
├─ 温度传感器验证 (>60°C)
└─ 热成像验证 (热点确认)
           ↓
确认明火 → 生成P0级告警
           ↓
智能调度机器狗
├─ 选择最优机器狗 (距离+电量+状态)
├─ 生成调度指令 (目标位置/任务/优先级)
└─ 下发指令并追踪状态
           ↓
机器狗现场处置
├─ 自主导航前往 (预计<3分钟)
├─ 360°环境扫描+热成像
├─ 多点位视频取证 (≥3个角度)
├─ 语音疏散引导 (如有人员)
└─ 实时数据回传
           ↓
监控中心态势更新
├─ 多路视频同屏显示
├─ 处置进度实时追踪
├─ 人工介入决策 (消防/119)
└─ 事件归档与报告生成
```

#### 3.3.2 人员安全类（以人员倒地为例）

```
【人员倒地检测处置流程】

固定摄像头AI检测到人员倒地姿态
           ↓
边缘终端确认
├─ 姿态识别验证 (置信度>90%)
├─ 倒地时长判断 (>10秒)
└─ 周边人员情况分析
           ↓
确认倒地 → 生成P0级告警
           ↓
智能调度机器狗
├─ 优先调度最近机器狗
├─ 紧急响应模式 (优先通道)
└─ 预计到达时间计算
           ↓
机器狗现场处置
├─ 快速到达现场 (<2分钟)
├─ 近距离查看生命体征
├─ 语音询问 (如意识清醒)
├─ 现场视频实时回传
├─ 协助定位、引导救援
└─ 持续监控直至救援到达
           ↓
监控中心联动
├─ 自动通知120急救
├─ 通知现场安保人员
├─ 持续视频记录
└─ 事件完整归档
```

#### 3.3.3 车辆安全类（以车辆冒烟为例）

```
【车辆冒烟检测处置流程】

固定摄像头AI检测到车辆冒烟
           ↓
边缘终端确认
├─ 烟雾特征验证
├─ 车辆定位与车牌识别
└─ 周边车辆/人员风险评估
           ↓
确认冒烟 → 生成P0/P1级告警
           ↓
智能调度机器狗
├─ 调度携带灭火装备的机器狗
├─ 规划安全接近路径
└─ 联动消防设备准备
           ↓
机器狗现场处置
├─ 安全距离外初步观察
├─ 热成像检测车辆温度
├─ 多角度视频取证
├─ 车牌/车型记录
├─ 危险区域标记
└─ 协助消防处置
           ↓
监控中心处置
├─ 通知车主/车队
├─ 调度消防力量
├─ 隔离危险区域
└─ 事件记录与保险取证
```

---

## 四、研发任务分解

### 4.1 系统模块划分

```
机器狗巡检系统
├── 边缘终端系统 (Edge Terminal System)
│   ├── 感知接入模块
│   ├── AI识别引擎
│   ├── 多模态融合模块
│   ├── 调度决策模块
│   └── 数据管理模块
├── 机器狗控制终端 (Robot Control Terminal)
│   ├── 通信接入模块
│   ├── 任务执行模块
│   ├── 导航避障模块
│   ├── 视频回传模块
│   └── 状态上报模块
├── 监控中心平台 (Monitoring Center)
│   ├── 告警管理模块
│   ├── 调度监控模块
│   ├── 视频融合模块
│   ├── 事件管理模块
│   └── 报表统计模块
└── 设备接入网关 (Device Access Gateway)
    ├── 摄像头接入适配器
    ├── 传感器接入适配器
    └── 消防设备接入适配器
```

### 4.2 研发任务清单

#### 模块1：边缘终端系统 - 感知接入模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| ETM-001 | 摄像头接入适配器 | 实现GB28181/RTSP协议摄像头接入 | GB28181协议栈、视频流解码 | 5天 | 待分配 |
| ETM-002 | 机器狗接入适配器 | 实现机器狗WebSocket/MQTT接入 | WebSocket长连接、心跳机制 | 3天 | 待分配 |
| ETM-003 | 传感器接入适配器 | 实现Modbus/LoRa传感器接入 | Modbus协议、LoRa网关对接 | 4天 | 待分配 |
| ETM-004 | 设备发现与注册 | 自动发现接入设备并注册 | 设备发现协议、注册中心 | 3天 | 待分配 |
| ETM-005 | 数据预处理 | 视频解码、数据格式标准化 | FFmpeg、数据序列化 | 4天 | 待分配 |

**模块工时合计：19天**

#### 模块2：边缘终端系统 - AI识别引擎

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| EAI-001 | 明火检测模型 | 开发明火检测AI模型 | YOLOv8、火焰数据集、模型训练 | 10天 | 待分配 |
| EAI-002 | 烟雾检测模型 | 开发烟雾检测AI模型 | YOLOv8、烟雾数据集、模型训练 | 10天 | 待分配 |
| EAI-003 | 人员姿态识别模型 | 开发人员倒地/入侵识别模型 | 姿态估计、行为识别 | 12天 | 待分配 |
| EAI-004 | 车辆异常检测模型 | 开发车辆冒烟/漏油检测模型 | 车辆检测、异常特征提取 | 10天 | 待分配 |
| EAI-005 | 模型推理优化 | 模型量化、TensorRT加速 | 模型剪枝、INT8量化 | 8天 | 待分配 |
| EAI-006 | 多帧验证机制 | 实现连续多帧验证防误报 | 时序分析、置信度融合 | 5天 | 待分配 |

**模块工时合计：55天**

#### 模块3：边缘终端系统 - 多模态融合模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| EMF-001 | 数据对齐引擎 | 多源数据时间/空间对齐 | 时间戳同步、坐标转换 | 5天 | 待分配 |
| EMF-002 | 融合算法实现 | 多模态融合确认算法 | 加权融合、贝叶斯推理 | 8天 | 待分配 |
| EMF-003 | 误报过滤引擎 | 光影/反光/水雾排除 | 图像处理、特征过滤 | 6天 | 待分配 |
| EMF-004 | 事件分级引擎 | 自动事件分级判定 | 规则引擎、决策树 | 4天 | 待分配 |
| EMF-005 | 重复事件合并 | 时空相近事件合并 | 聚类算法、时空索引 | 4天 | 待分配 |

**模块工时合计：27天**

#### 模块4：边缘终端系统 - 调度决策模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| ESD-001 | 机器狗状态管理 | 实时维护机器狗状态 | 状态机、心跳检测 | 4天 | 待分配 |
| ESD-002 | 调度评分算法 | 多因子调度评分实现 | 加权评分、动态规划 | 6天 | 待分配 |
| ESD-003 | 路径规划引擎 | 最优路径计算 | A*算法、Dijkstra | 8天 | 待分配 |
| ESD-004 | 指令生成器 | 调度指令封装生成 | 指令模板、参数校验 | 4天 | 待分配 |
| ESD-005 | 指令下发通道 | 可靠指令传输机制 | 消息队列、确认重传 | 5天 | 待分配 |
| ESD-006 | 执行状态追踪 | 任务执行状态实时追踪 | 状态同步、超时处理 | 5天 | 待分配 |

**模块工时合计：32天**

#### 模块5：边缘终端系统 - 数据管理模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| EDM-001 | 本地缓存系统 | 视频/数据本地缓存 | 时序数据库、缓存策略 | 5天 | 待分配 |
| EDM-002 | 云端同步服务 | 数据云端同步机制 | 断点续传、增量同步 | 6天 | 待分配 |
| EDM-003 | 配置管理中心 | 参数配置管理 | 配置热更新、版本管理 | 4天 | 待分配 |
| EDM-004 | 日志审计系统 | 操作/事件日志记录 | 日志采集、检索分析 | 4天 | 待分配 |

**模块工时合计：19天**

#### 模块6：机器狗控制终端

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| RCT-001 | 通信接入模块 | 与边缘终端通信接入 | MQTT客户端、消息处理 | 4天 | 待分配 |
| RCT-002 | 任务解析执行 | 调度指令解析与执行 | 指令解析、任务队列 | 5天 | 待分配 |
| RCT-003 | 导航避障模块 | 自主导航与避障 | SLAM、路径规划 | 15天 | 待分配 |
| RCT-004 | 视频采集回传 | 视频采集与实时回传 | H.264编码、RTMP推流 | 6天 | 待分配 |
| RCT-005 | 状态上报模块 | 实时状态数据上报 | 状态采集、定时上报 | 4天 | 待分配 |
| RCT-006 | 语音交互模块 | 语音播报与对讲 | TTS、音频采集 | 5天 | 待分配 |
| RCT-007 | 应急控制接口 | 远程遥控接口 | 遥控协议、安全校验 | 4天 | 待分配 |

**模块工时合计：43天**

#### 模块7：监控中心平台 - 告警管理模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| CAM-001 | 告警接收服务 | 接收边缘终端告警 | WebSocket、消息推送 | 4天 | 待分配 |
| CAM-002 | 告警展示面板 | 实时告警列表展示 | 实时列表、声光提醒 | 5天 | 待分配 |
| CAM-003 | 告警确认处理 | 告警确认/排除/升级 | 状态流转、权限控制 | 4天 | 待分配 |
| CAM-004 | 告警通知机制 | 多渠道告警通知 | 短信/APP/语音通知 | 5天 | 待分配 |
| CAM-005 | 告警历史查询 | 历史告警检索分析 | 搜索引擎、统计分析 | 4天 | 待分配 |

**模块工时合计：22天**

#### 模块8：监控中心平台 - 调度监控模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| CSM-001 | 机器狗状态监控 | 实时状态监控面板 | 状态展示、地图定位 | 5天 | 待分配 |
| CSM-002 | 调度指令管理 | 指令下发与追踪 | 指令编辑、执行追踪 | 6天 | 待分配 |
| CSM-003 | 实时位置追踪 | GPS轨迹实时展示 | 地图SDK、轨迹绘制 | 5天 | 待分配 |
| CSM-004 | 任务进度监控 | 任务执行进度展示 | 进度条、阶段标识 | 4天 | 待分配 |
| CSM-005 | 远程遥控界面 | 机器狗远程控制 | 遥控面板、视频回传 | 6天 | 待分配 |

**模块工时合计：26天**

#### 模块9：监控中心平台 - 视频融合模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| CVF-001 | 多路视频播放 | 多路视频同时播放 | Video.js、HLS播放 | 5天 | 待分配 |
| CVF-002 | 视频切换控制 | 视频源切换控制 | 视频矩阵、无缝切换 | 4天 | 待分配 |
| CVF-003 | 录像回放功能 | 历史视频检索回放 | 时序检索、快进快退 | 6天 | 待分配 |
| CVF-004 | 截图取证功能 | 视频截图与保存 | Canvas截图、图片存储 | 3天 | 待分配 |
| CVF-005 | 3D沙盘集成 | 3D可视化沙盘 | Three.js、模型渲染 | 12天 | 待分配 |

**模块工时合计：30天**

#### 模块10：监控中心平台 - 事件管理模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| CEM-001 | 事件列表管理 | 事件全生命周期管理 | 状态机、列表展示 | 5天 | 待分配 |
| CEM-002 | 事件详情展示 | 事件详细信息展示 | 时间轴、证据展示 | 6天 | 待分配 |
| CEM-003 | 处置报告生成 | 自动生成处置报告 | 报告模板、数据填充 | 5天 | 待分配 |
| CEM-004 | 事件归档管理 | 事件归档与检索 | 归档策略、全文检索 | 4天 | 待分配 |
| CEM-005 | 复盘分析功能 | 事件复盘与效能分析 | 数据分析、图表展示 | 6天 | 待分配 |

**模块工时合计：26天**

#### 模块11：监控中心平台 - 报表统计模块

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| CRS-001 | 告警统计报表 | 告警数据统计分析 | ECharts、数据聚合 | 5天 | 待分配 |
| CRS-002 | 设备运行报表 | 设备运行状态统计 | 时序分析、健康评分 | 5天 | 待分配 |
| CRS-003 | 响应效能报表 | 响应时间效能分析 | 效能指标、趋势分析 | 4天 | 待分配 |
| CRS-004 | 报表导出功能 | Excel/PDF导出 | 报表引擎、文件生成 | 4天 | 待分配 |

**模块工时合计：18天**

#### 模块12：设备接入网关

| 任务ID | 任务名称 | 任务描述 | 技术要点 | 预估工时 | 负责人 |
|-------|---------|---------|---------|---------|-------|
| DAG-001 | GB28181网关 | 国标摄像头接入 | GB28181协议实现 | 8天 | 待分配 |
| DAG-002 | RTSP网关 | RTSP流接入 | RTSP协议、流转发 | 4天 | 待分配 |
| DAG-003 | MQTT网关 | MQTT设备接入 | MQTT Broker、主题管理 | 4天 | 待分配 |
| DAG-004 | Modbus网关 | Modbus设备接入 | Modbus TCP/RTU | 5天 | 待分配 |
| DAG-005 | 协议转换引擎 | 多协议统一转换 | 协议适配、数据标准化 | 6天 | 待分配 |

**模块工时合计：27天**

### 4.3 研发工时汇总

| 系统模块 | 子模块数 | 任务数 | 工时合计 | 备注 |
|---------|---------|-------|---------|------|
| 边缘终端系统 | 5 | 24 | 152天 | 核心模块 |
| 机器狗控制终端 | 1 | 7 | 43天 | 嵌入式开发 |
| 监控中心平台 | 5 | 23 | 122天 | Web前端+后端 |
| 设备接入网关 | 1 | 5 | 27天 | 协议适配 |
| **总计** | **12** | **59** | **344天** | 约17人月 |

### 4.4 研发排期计划

#### 第一阶段：基础框架（第1-4周）

| 周次 | 任务 | 交付物 | 参与人员 |
|-----|------|-------|---------|
| 第1周 | 技术方案评审、开发环境搭建 | 技术方案文档、开发环境 | 全员 |
| 第2周 | 边缘终端感知接入模块开发 | 摄像头/传感器接入Demo | 后端2人 |
| 第3周 | 设备接入网关开发 | 多协议接入网关 | 后端2人 |
| 第4周 | 监控中心基础框架开发 | 前端框架、后端API框架 | 前端2人+后端2人 |

#### 第二阶段：核心功能（第5-10周）

| 周次 | 任务 | 交付物 | 参与人员 |
|-----|------|-------|---------|
| 第5-6周 | AI识别引擎开发 | 明火/烟雾检测模型 | AI工程师2人 |
| 第7周 | 多模态融合模块开发 | 融合确认算法 | 后端2人 |
| 第8周 | 调度决策模块开发 | 调度算法、路径规划 | 后端2人+算法1人 |
| 第9-10周 | 机器狗控制终端开发 | 机器狗通信/导航模块 | 嵌入式2人 |

#### 第三阶段：平台功能（第11-14周）

| 周次 | 任务 | 交付物 | 参与人员 |
|-----|------|-------|---------|
| 第11周 | 告警管理模块开发 | 告警接收/展示/处理 | 前端1人+后端1人 |
| 第12周 | 调度监控模块开发 | 机器狗监控/遥控界面 | 前端1人+后端1人 |
| 第13周 | 视频融合模块开发 | 多路视频/3D沙盘 | 前端2人 |
| 第14周 | 事件管理模块开发 | 事件全生命周期管理 | 前端1人+后端1人 |

#### 第四阶段：集成测试（第15-18周）

| 周次 | 任务 | 交付物 | 参与人员 |
|-----|------|-------|---------|
| 第15周 | 系统集成联调 | 端到端流程打通 | 全员 |
| 第16周 | 功能测试与Bug修复 | 测试报告 | 测试2人+开发 |
| 第17周 | 性能测试与优化 | 性能测试报告 | 测试2人+开发 |
| 第18周 | 用户验收测试 | 验收报告 | 产品+测试+开发 |

---

## 五、接口设计规范

### 5.1 接口总览

```
接口分类
├── 设备接入接口 (Device Access APIs)
│   ├── 摄像头接入 (GB28181/RTSP)
│   ├── 传感器接入 (Modbus/MQTT)
│   └── 机器狗接入 (WebSocket/MQTT)
├── 边缘服务接口 (Edge Service APIs)
│   ├── AI识别接口
│   ├── 调度指令接口
│   └── 数据同步接口
├── 监控中心接口 (Center APIs)
│   ├── 告警管理接口
│   ├── 设备管理接口
│   ├── 视频服务接口
│   └── 统计分析接口
└── 机器狗接口 (Robot APIs)
    ├── 状态上报接口
    ├── 视频回传接口
    └── 指令接收接口
```

### 5.2 关键接口详细定义

#### 5.2.1 告警上报接口

```yaml
接口路径: /api/v1/alarm/report
请求方法: POST
接口说明: 边缘终端向监控中心上报告警
请求头:
  Content-Type: application/json
  X-Edge-ID: {边缘终端标识}
请求体:
  type: object
  properties:
    alarm_id:
      type: string
      description: 告警唯一标识
      example: "ALM-20240815-001"
    alarm_type:
      type: string
      description: 告警类型
      enum: [FIRE, SMOKE, INTRUSION, PERSON_FALL, GATHERING, VEHICLE_SMOKE, GAS_LEAK, ...]
      example: "FIRE"
    alarm_level:
      type: string
      description: 告警级别
      enum: [P0, P1, P2, P3, P4]
      example: "P0"
    source_type:
      type: string
      description: 触发源类型
      enum: [CAMERA, SENSOR, ROBOT, MANUAL]
      example: "CAMERA"
    source_id:
      type: string
      description: 触发源设备ID
      example: "CAM-001"
    location:
      type: object
      properties:
        longitude:
          type: number
          example: 114.3054
        latitude:
          type: number
          example: 30.5928
        area:
          type: string
          example: "停车场A区"
    timestamp:
      type: string
      format: date-time
      example: "2024-08-15T14:32:15.123Z"
    confidence:
      type: number
      description: AI识别置信度
      minimum: 0
      maximum: 1
      example: 0.95
    description:
      type: string
      example: "检测到明火，置信度95%"
    media_urls:
      type: object
      properties:
        snapshot:
          type: string
          example: "http://edge-server/snapshots/ALM-001.jpg"
        video_clip:
          type: string
          example: "http://edge-server/clips/ALM-001.mp4"
    related_data:
      type: object
      description: 关联传感器数据
      properties:
        temperature:
          type: number
          example: 68.5
        smoke_level:
          type: number
          example: 0.75
响应体:
  type: object
  properties:
    code:
      type: integer
      example: 200
    message:
      type: string
      example: "success"
    data:
      type: object
      properties:
        alarm_id:
          type: string
        status:
          type: string
          example: "received"
```

#### 5.2.2 机器狗调度指令接口

```yaml
接口路径: /api/v1/robot/dispatch
请求方法: POST
接口说明: 边缘终端向机器狗下发调度指令
请求体:
  type: object
  properties:
    instruction_id:
      type: string
      example: "INS-20240815-001"
    robot_id:
      type: string
      example: "ROBOT-A1"
    instruction_type:
      type: string
      enum: [PATROL, EMERGENCY, INSPECTION, CHARGE, STANDBY]
      example: "EMERGENCY"
    priority:
      type: string
      enum: [P0, P1, P2, P3]
      example: "P0"
    target_location:
      type: object
      properties:
        longitude:
          type: number
        latitude:
          type: number
        area:
          type: string
        precise_point:
          type: string
    mission_details:
      type: object
      properties:
        primary_task:
          type: string
          example: "现场确认火情"
        observation_points:
          type: integer
          example: 3
        observation_distance:
          type: number
          example: 5.0
        safety_constraints:
          type: array
          items:
            type: string
    equipment_config:
      type: object
      properties:
        lighting:
          type: boolean
        audio:
          type: boolean
        recording:
          type: boolean
    timeout:
      type: integer
      description: 超时时间(秒)
      example: 180
响应体:
  type: object
  properties:
    code:
      type: integer
    message:
      type: string
    data:
      type: object
      properties:
        instruction_id:
          type: string
        status:
          type: string
          enum: [accepted, rejected, queued]
        estimated_arrival:
          type: string
          format: date-time
```

#### 5.2.3 机器狗状态上报接口

```yaml
接口路径: /api/v1/robot/status
请求方法: POST
接口说明: 机器狗向边缘终端上报状态
请求体:
  type: object
  properties:
    robot_id:
      type: string
      example: "ROBOT-A1"
    timestamp:
      type: string
      format: date-time
    status:
      type: string
      enum: [IDLE, MOVING, ON_SITE, EXECUTING, RETURNING, CHARGING, OFFLINE]
      example: "MOVING"
    location:
      type: object
      properties:
        longitude:
          type: number
        latitude:
          type: number
        altitude:
          type: number
    battery:
      type: number
      minimum: 0
      maximum: 100
      example: 65
    video_stream_url:
      type: string
      example: "rtmp://edge-server/live/robot-a1"
    environment_data:
      type: object
      properties:
        temperature:
          type: number
        humidity:
          type: number
        smoke_level:
          type: number
    mission_progress:
      type: object
      properties:
        instruction_id:
          type: string
        phase:
          type: string
          enum: [NAVIGATING, ARRIVED, OBSERVING, EXECUTING, COMPLETED]
        completion:
          type: number
          minimum: 0
          maximum: 100
        remaining_distance:
          type: number
        estimated_arrival:
          type: string
          format: date-time
    health_status:
      type: object
      properties:
        score:
          type: number
        warnings:
          type: array
          items:
            type: string
响应体:
  type: object
  properties:
    code:
      type: integer
    message:
      type: string
    data:
      type: object
      properties:
        next_action:
          type: string
          enum: [CONTINUE, PAUSE, RETURN, ABORT]
```

#### 5.2.4 告警确认接口

```yaml
接口路径: /api/v1/alarm/{alarm_id}/confirm
请求方法: POST
接口说明: 监控中心确认告警
请求参数:
  alarm_id:
    type: string
    in: path
    required: true
请求体:
  type: object
  properties:
    action:
      type: string
      enum: [CONFIRM, DISMISS, UPGRADE, DOWNGRADE]
      example: "CONFIRM"
    confirmed_level:
      type: string
      enum: [P0, P1, P2, P3, P4]
      description: 确认后的告警级别
    operator_id:
      type: string
      example: "USER-001"
    operator_name:
      type: string
    comment:
      type: string
      example: "经视频复核，确认火情"
    dispatch_robot:
      type: boolean
      description: 是否调度机器狗
      example: true
    robot_id:
      type: string
      description: 指定机器狗ID
响应体:
  type: object
  properties:
    code:
      type: integer
    message:
      type: string
    data:
      type: object
      properties:
        alarm_id:
          type: string
        status:
          type: string
        dispatch_result:
          type: object
          properties:
            robot_id:
              type: string
            estimated_arrival:
              type: string
```

### 5.3 数据模型设计

#### 5.3.1 告警事件模型 (AlarmEvent)

```typescript
interface AlarmEvent {
  // 基础信息
  alarmId: string;              // 告警唯一标识 ALM-YYYYMMDD-XXXX
  alarmType: AlarmType;         // 告警类型枚举
  alarmLevel: AlarmLevel;       // 告警级别 P0-P4
  status: AlarmStatus;          // 告警状态
  
  // 触发信息
  sourceType: SourceType;       // 触发源类型
  sourceId: string;             // 触发源设备ID
  triggerTime: Date;            // 触发时间
  location: Location;           // 发生位置
  
  // AI识别信息
  confidence: number;           // AI置信度 0-1
  aiResult: AIResult;           // AI识别详细结果
  
  // 多模态融合信息
  fusionResult: FusionResult;   // 融合确认结果
  relatedSensors: SensorData[]; // 关联传感器数据
  
  // 处置信息
  dispatchInfo: DispatchInfo;   // 调度信息
  robotResponse: RobotResponse; // 机器狗响应信息
  handlingRecords: HandlingRecord[]; // 处置记录
  
  // 媒体证据
  mediaEvidence: MediaEvidence; // 媒体证据
  
  // 时间戳
  createdAt: Date;
  updatedAt: Date;
  resolvedAt: Date;
}

enum AlarmType {
  FIRE = 'FIRE',               // 明火
  SMOKE = 'SMOKE',             // 烟雾
  HIGH_TEMP = 'HIGH_TEMP',     // 异常高温
  INTRUSION = 'INTRUSION',     // 非法入侵
  PERSON_FALL = 'PERSON_FALL', // 人员倒地
  GATHERING = 'GATHERING',     // 异常聚集
  LOITERING = 'LOITERING',     // 人员徘徊
  VEHICLE_SMOKE = 'VEHICLE_SMOKE', // 车辆冒烟
  VEHICLE_LEAK = 'VEHICLE_LEAK',   // 车辆漏油
  VEHICLE_COLLISION = 'VEHICLE_COLLISION', // 车辆碰撞
  ILLEGAL_PARKING = 'ILLEGAL_PARKING',     // 违停
  EQUIPMENT_SMOKE = 'EQUIPMENT_SMOKE',     // 设备冒烟
  WATER_LEAK = 'WATER_LEAK',   // 漏水
  ABNORMAL_SOUND = 'ABNORMAL_SOUND', // 异响
  GAS_LEAK = 'GAS_LEAK',       // 有害气体
  ENV_ABNORMAL = 'ENV_ABNORMAL' // 环境异常
}

enum AlarmLevel {
  P0 = 'P0', // 紧急
  P1 = 'P1', // 严重
  P2 = 'P2', // 重要
  P3 = 'P3', // 一般
  P4 = 'P4'  // 信息
}

enum AlarmStatus {
  DETECTED = 'DETECTED',       // 已发现
  CONFIRMED = 'CONFIRMED',     // 已确认
  RESPONDING = 'RESPONDING',   // 响应中
  ON_SITE = 'ON_SITE',         // 现场处置中
  RESOLVED = 'RESOLVED',       // 已解决
  CLOSED = 'CLOSED',           // 已关闭
  DISMISSED = 'DISMISSED'      // 已排除
}
```

#### 5.3.2 机器狗模型 (Robot)

```typescript
interface Robot {
  robotId: string;              // 机器狗唯一标识
  name: string;                 // 机器狗名称
  model: string;                // 型号
  
  // 状态信息
  onlineStatus: OnlineStatus;   // 在线状态
  currentStatus: RobotStatus;   // 当前运行状态
  battery: number;              // 电量百分比
  healthScore: number;          // 健康评分
  
  // 位置信息
  currentLocation: Location;    // 当前位置
  currentTask: Task;            // 当前任务
  
  // 能力配置
  capabilities: Capability[];   // 能力列表
  equipment: Equipment[];       // 携带装备
  
  // 连接信息
  videoStreamUrl: string;       // 视频流地址
  commandChannel: string;       // 指令通道
  
  // 统计信息
  totalMileage: number;         // 总里程
  totalTasks: number;           // 总任务数
  lastMaintenance: Date;        // 上次维护时间
  
  updatedAt: Date;
}

enum RobotStatus {
  IDLE = 'IDLE',               // 空闲
  PATROLLING = 'PATROLLING',   // 巡逻中
  MOVING = 'MOVING',           // 移动中
  ON_SITE = 'ON_SITE',         // 现场处置中
  RETURNING = 'RETURNING',     // 返航中
  CHARGING = 'CHARGING',       // 充电中
  OFFLINE = 'OFFLINE',         // 离线
  ERROR = 'ERROR'              // 故障
}
```

#### 5.3.3 调度指令模型 (DispatchInstruction)

```typescript
interface DispatchInstruction {
  instructionId: string;        // 指令唯一标识
  robotId: string;              // 目标机器狗ID
  
  // 指令信息
  type: InstructionType;        // 指令类型
  priority: Priority;           // 优先级
  status: InstructionStatus;    // 指令状态
  
  // 位置信息
  targetLocation: Location;     // 目标位置
  path: PathPoint[];            // 规划路径
  
  // 任务详情
  missionDetails: MissionDetails; // 任务详情
  equipmentConfig: EquipmentConfig; // 装备配置
  
  // 时间信息
  createdAt: Date;              // 创建时间
  dispatchedAt: Date;           // 下发时间
  acceptedAt: Date;             // 接收时间
  startedAt: Date;              // 开始时间
  arrivedAt: Date;              // 到达时间
  completedAt: Date;            // 完成时间
  
  // 执行结果
  result: ExecutionResult;      // 执行结果
}

enum InstructionType {
  PATROL = 'PATROL',           // 巡逻任务
  EMERGENCY = 'EMERGENCY',     // 紧急响应
  INSPECTION = 'INSPECTION',   // 巡检任务
  CHARGE = 'CHARGE',           // 充电任务
  STANDBY = 'STANDBY'          // 待命
}

enum InstructionStatus {
  CREATED = 'CREATED',         // 已创建
  DISPATCHED = 'DISPATCHED',   // 已下发
  ACCEPTED = 'ACCEPTED',       // 已接收
  EXECUTING = 'EXECUTING',     // 执行中
  COMPLETED = 'COMPLETED',     // 已完成
  FAILED = 'FAILED',           // 执行失败
  CANCELLED = 'CANCELLED'      // 已取消
}
```

---

## 六、技术方案选型

### 6.1 技术栈选型

| 层级 | 技术选型 | 说明 |
|-----|---------|------|
| **边缘终端** | NVIDIA Jetson AGX Orin | 边缘AI计算平台 |
| | TensorRT + CUDA | 模型推理加速 |
| | Python/C++ | 开发语言 |
| | Redis | 本地缓存 |
| | SQLite/TimescaleDB | 本地时序数据库 |
| **机器狗** | ROS2 | 机器人操作系统 |
| | SLAM (Cartographer) | 导航定位 |
| | GStreamer | 视频采集编码 |
| | MQTT | 通信协议 |
| **监控中心后端** | Spring Boot / Go | 服务框架 |
| | PostgreSQL + TimescaleDB | 主数据库 |
| | Redis | 缓存 |
| | RabbitMQ / Kafka | 消息队列 |
| | MinIO | 对象存储 |
| **监控中心前端** | Vue3 + TypeScript | 前端框架 |
| | Element Plus | UI组件库 |
| | Three.js | 3D可视化 |
| | ECharts | 图表库 |
| | Video.js | 视频播放 |
| **通信协议** | MQTT | 设备通信 |
| | WebSocket | 实时推送 |
| | HTTP/REST | API接口 |
| | RTMP/HLS | 视频流 |

### 6.2 AI模型选型

| 识别任务 | 模型选型 | 输入尺寸 | 推理时间 | 精度 |
|---------|---------|---------|---------|------|
| 明火检测 | YOLOv8n | 640×640 | <10ms | >95% |
| 烟雾检测 | YOLOv8n | 640×640 | <10ms | >92% |
| 人员检测 | YOLOv8s | 640×640 | <15ms | >96% |
| 姿态识别 | YOLOv8-Pose | 640×640 | <20ms | >90% |
| 车辆检测 | YOLOv8s | 640×640 | <15ms | >95% |
| 行为识别 | SlowFast | 224×224 | <50ms | >88% |

### 6.3 部署架构

```
生产环境部署架构

┌─────────────────────────────────────────────────────────────┐
│                      云端数据中心                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ 监控中心服务 │  │ 数据存储    │  │ 大数据分析  │         │
│  │ (K8s集群)   │  │ (PostgreSQL)│  │ (Spark)     │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
└──────────────────────────┬──────────────────────────────────┘
                           │ 专线/VPN
┌──────────────────────────▼──────────────────────────────────┐
│                      场站边缘机房                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              边缘计算终端 (NVIDIA Jetson)            │   │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐             │   │
│  │  │ AI推理  │  │ 数据融合 │  │ 调度决策 │             │   │
│  │  │ 引擎    │  │ 引擎    │  │ 引擎    │             │   │
│  │  └─────────┘  └─────────┘  └─────────┘             │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                 │
│  ┌─────────────┐  ┌───────▼────────┐  ┌─────────────┐     │
│  │ 摄像头网络  │  │   机器狗集群    │  │ 传感器网络  │     │
│  │ (GB28181)   │  │  (MQTT/WS)     │  │ (Modbus)    │     │
│  └─────────────┘  └────────────────┘  └─────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

---

## 七、测试方案

### 7.1 测试策略

| 测试类型 | 测试内容 | 测试方法 | 通过标准 |
|---------|---------|---------|---------|
| **单元测试** | 各模块功能 | 自动化测试 | 覆盖率>80% |
| **集成测试** | 模块间接口 | 接口测试 | 100%通过 |
| **端到端测试** | 完整业务流程 | 场景模拟 | 核心流程100%通过 |
| **性能测试** | 并发/响应时间 | 压力测试 | 满足性能指标 |
| **安全测试** | 漏洞扫描 | 渗透测试 | 无高危漏洞 |
| **现场测试** | 真实环境验证 | 实地测试 | 功能正常 |

### 7.2 关键测试场景

| 场景ID | 场景名称 | 测试步骤 | 预期结果 |
|-------|---------|---------|---------|
| TC-001 | 明火检测闭环 | 模拟明火→AI识别→边缘确认→调度机器狗→现场取证 | 3分钟内完成闭环 |
| TC-002 | 人员倒地救援 | 模拟人员倒地→姿态识别→P0告警→机器狗到场→救援引导 | 2分钟内到场 |
| TC-003 | 多机协同调度 | 多个告警同时触发→智能调度分配→多机器狗并行处置 | 无冲突、全覆盖 |
| TC-004 | 网络中断恢复 | 断开网络→本地缓存→网络恢复→数据同步 | 数据无丢失 |
| TC-005 | 误报过滤 | 模拟误报场景(光影/反光)→系统过滤→不触发告警 | 误报率<2% |

---

## 八、项目里程碑

| 里程碑 | 时间节点 | 交付物 | 验收标准 |
|-------|---------|-------|---------|
| **M1** | 第4周末 | 基础框架版本 | 设备接入、基础通信正常 |
| **M2** | 第8周末 | AI识别版本 | 明火/烟雾/人员检测可用 |
| **M3** | 第12周末 | 完整功能版本 | 告警-调度-处置闭环可用 |
| **M4** | 第16周末 | 测试优化版本 | 通过功能/性能测试 |
| **M5** | 第18周末 | 生产发布版本 | 通过验收测试、上线运行 |

---

## 九、风险与应对

### 9.1 技术风险

| 风险 | 影响 | 应对措施 | 责任人 |
|-----|------|---------|-------|
| 边缘算力不足 | 识别延迟 | 模型量化、硬件升级 | 架构师 |
| AI模型精度不达标 | 误报/漏报 | 数据增强、模型调优 | AI工程师 |
| 机器狗导航失败 | 无法到场 | 多机备份、人工兜底 | 嵌入式工程师 |
| 网络不稳定 | 数据丢失 | 本地缓存、断点续传 | 后端工程师 |

### 9.2 进度风险

| 风险 | 影响 | 应对措施 | 责任人 |
|-----|------|---------|-------|
| 需求变更 | 延期 | 需求冻结、变更控制 | 产品经理 |
| 人员变动 | 延期 | 知识沉淀、备份培养 | 项目经理 |
| 第三方依赖 | 延期 | 提前对接、备选方案 | 项目经理 |

---

## 十、附录

### 10.1 术语表

| 术语 | 说明 |
|-----|------|
| **边缘终端** | 部署在场站的边缘计算设备，负责本地AI推理和数据处理 |
| **固定监控** | 固定安装的摄像头设备，持续监控特定区域 |
| **机器狗** | 四足移动机器人，用于移动巡检和现场处置 |
| **多模态融合** | 视频、传感器、热成像等多种数据源的综合分析 |
| **闭环处置** | 从发现到处置完成的完整业务流程 |
| **P0-P4** | 告警优先级分级，P0为最高优先级 |

### 10.2 参考文档

- 机器狗系统PRD V2.0
- 智能巡检中枢产品原型设计文档
- GB28181-2016 公共安全视频监控联网系统信息传输、交换、控制技术要求
- GB/T 28181-2022 公共安全视频监控联网系统信息传输、交换、控制技术要求

---

**文档版本**: V3.0  
**更新日期**: 2026-04-14  
**编写人**: AI Assistant  
**审核状态**: 待研发评审
