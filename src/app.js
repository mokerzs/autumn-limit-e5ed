/**
 * ============================================================================
 * AI-武汉公交安全管理平台 - 统一应用模块
 * ============================================================================
 * 
 * 本文件整合了项目中的所有JavaScript功能模块，包括：
 * - 主页面交互逻辑（菜单、开关等）
 * - 机器狗巡检系统（Vue应用）
 * - 数据管理模块
 * - 工具函数模块
 * 
 * @author AI Assistant
 * @version 1.0.0
 * @date 2026-04-23
 * ============================================================================
 */

// ============================================================================
// 第一部分：工具函数模块 (Utils Module)
// ============================================================================

/**
 * 机器狗系统工具函数模块
 * 提供电池状态、健康评分等格式化工具函数
 */
const robotUtilsModule = {
    /**
     * 根据电池百分比获取颜色
     * @param {number} percentage - 电池百分比
     * @returns {string} 颜色代码
     */
    getBatteryColor(percentage) {
        if (percentage > 60) return '#67C23A';
        if (percentage > 30) return '#E6A23C';
        return '#F56C6C';
    },

    /**
     * 根据健康评分获取颜色
     * @param {number} score - 健康评分
     * @returns {string} 颜色代码
     */
    getHealthScoreColor(score) {
        if (score >= 90) return '#67C23A';
        if (score >= 70) return '#E6A23C';
        return '#F56C6C';
    },

    /**
     * 根据健康评分获取标签类型
     * @param {number} score - 健康评分
     * @returns {string} Element Plus标签类型
     */
    getHealthScoreTagType(score) {
        if (score >= 90) return 'success';
        if (score >= 70) return 'warning';
        return 'danger';
    },

    /**
     * 根据健康评分获取等级描述
     * @param {number} score - 健康评分
     * @returns {string} 等级描述
     */
    getHealthScoreLevel(score) {
        if (score >= 90) return '优秀';
        if (score >= 80) return '良好';
        if (score >= 70) return '一般';
        return '较差';
    },

    /**
     * 根据安全等级获取标签类型
     * @param {string} level - 安全等级
     * @returns {string} Element Plus标签类型
     */
    getLevelType(level) {
        if (level === '安全') return 'success';
        if (level === '一般') return 'warning';
        if (level === '危险') return 'danger';
        return '';
    },

    /**
     * 根据安全等级获取CSS类名
     * @param {string} level - 安全等级
     * @returns {string} CSS类名
     */
    getLevelClass(level) {
        if (level === '安全') return 'status-tag-safe';
        if (level === '一般') return 'status-tag-warning';
        if (level === '危险') return 'status-tag-danger';
        return '';
    }
};

// ============================================================================
// 第二部分：数据模块 (Data Module)
// ============================================================================

/**
 * 机器狗系统数据模块
 * 包含设备数据、告警数据、任务数据和页面标题映射
 */
const robotDataModule = {
    /**
     * 机器狗设备列表
     */
    robotDevices: [
        {
            id: 1,
            name: '机器狗01',
            status: 'online',
            battery: 75,
            lastOnline: '2024-05-20 10:30:00',
            version: 'v1.2',
            voltage: 24.5,
            temperature: 32,
            speed: 0.8,
            pitch: 2.3,
            roll: 1.5,
            yaw: 45.2,
            healthScore: 92,
            charging: false
        },
        {
            id: 2,
            name: '机器狗02',
            status: 'offline',
            battery: 20,
            lastOnline: '2024-05-19 18:00:00',
            version: 'v1.1',
            voltage: 22.1,
            temperature: 28,
            speed: 0,
            pitch: 0,
            roll: 0,
            yaw: 0,
            healthScore: 65,
            charging: false
        },
        {
            id: 3,
            name: '机器狗03',
            status: 'online',
            battery: 45,
            lastOnline: '2024-05-20 10:25:00',
            version: 'v1.2',
            voltage: 23.8,
            temperature: 30,
            speed: 0.5,
            pitch: 1.2,
            roll: 0.8,
            yaw: 90.5,
            healthScore: 85,
            charging: true
        },
        {
            id: 4,
            name: '机器狗04',
            status: 'online',
            battery: 95,
            lastOnline: '2024-05-20 10:28:00',
            version: 'v1.3',
            voltage: 25.2,
            temperature: 29,
            speed: 0,
            pitch: 0.5,
            roll: 0.3,
            yaw: 180.0,
            healthScore: 96,
            charging: false
        },
        {
            id: 5,
            name: '机器狗05',
            status: 'online',
            battery: 60,
            lastOnline: '2024-05-20 10:29:00',
            version: 'v1.2',
            voltage: 24.0,
            temperature: 31,
            speed: 0.6,
            pitch: 1.8,
            roll: 1.0,
            yaw: 270.3,
            healthScore: 88,
            charging: false
        }
    ],

    /**
     * 最新告警列表
     */
    latestAlarms: [
        { id: 1, deviceName: '机器狗02', type: 'lowBattery', time: '10:30', status: 'pending' },
        { id: 2, deviceName: '机器狗03', type: 'chargingError', time: '09:15', status: 'pending' },
        { id: 3, deviceName: '机器狗02', type: 'lowBattery', time: '昨天 18:00', status: 'processing' },
        { id: 4, deviceName: '机器狗05', type: 'lowBattery', time: '昨天 15:30', status: 'completed' },
        { id: 5, deviceName: '机器狗01', type: 'chargingError', time: '昨天 12:00', status: 'completed' }
    ],

    /**
     * 告警列表
     */
    alarmList: [
        { id: 1, time: '2024-05-20 10:30:00', deviceName: '机器狗02', type: 'lowBattery', status: 'pending' },
        { id: 2, time: '2024-05-20 09:15:00', deviceName: '机器狗03', type: 'chargingError', status: 'pending' },
        { id: 3, time: '2024-05-19 18:00:00', deviceName: '机器狗02', type: 'lowBattery', status: 'processing' },
        { id: 4, time: '2024-05-19 15:30:00', deviceName: '机器狗05', type: 'lowBattery', status: 'completed' }
    ],

    /**
     * 任务列表
     */
    taskList: [
        { id: 1, name: '场站巡检01', deviceName: '机器狗01', status: 'running', planTime: '2024-05-20 10:00:00', progress: 60 },
        { id: 2, name: '场站巡检02', deviceName: '机器狗04', status: 'pending', planTime: '2024-05-20 11:00:00', progress: 0 },
        { id: 3, name: '夜间巡逻', deviceName: '机器狗03', status: 'completed', planTime: '2024-05-20 00:00:00', progress: 100 },
        { id: 4, name: '设备检查', deviceName: '机器狗05', status: 'pending', planTime: '2024-05-20 14:00:00', progress: 0 }
    ],

    /**
     * 页面标题映射
     */
    pageTitleMap: {
        '/robot-health': '机器狗健康状态监测',
        '/robot-list': '设备列表管理',
        '/robot-video': '实时视频查看',
        '/robot-battery': '电量上报与告警',
        '/robot-task': '巡检任务管理',
        '/site-record': '场所安全管理台账'
    }
};

// ============================================================================
// 第三部分：Vue应用控制器模块 (Controller Module)
// ============================================================================

/**
 * 机器狗系统Vue应用控制器模块
 * 负责创建和管理Vue应用实例
 */
const robotControllerModule = {
    /**
     * 设置并初始化机器狗模块Vue应用
     * @returns {Object} Vue应用实例
     */
    setupRobotModule() {
        const { createApp, ref, reactive, computed } = Vue;

        const app = createApp({
            setup() {
                // ==================== 基础状态 ====================
                const toggleValue = ref(false);
                const activeMenu = ref('/robot-health');

                // ==================== 页面标题 ====================
                const currentPageTitle = computed(() => {
                    return robotDataModule.pageTitleMap[activeMenu.value] || '机器狗巡检';
                });

                // ==================== 设备管理 ====================
                const robotDevices = ref([...robotDataModule.robotDevices]);
                const selectedDevice = ref(1);
                const currentDevice = computed(() => {
                    return robotDevices.value.find(d => d.id === selectedDevice.value) || robotDevices.value[0];
                });

                const videoDeviceId = ref(1);
                const currentVideoDevice = computed(() => {
                    return robotDevices.value.find(d => d.id === videoDeviceId.value) || robotDevices.value[0];
                });

                const onlineCount = computed(() => robotDevices.value.filter(d => d.status === 'online').length);
                const offlineCount = computed(() => robotDevices.value.filter(d => d.status === 'offline').length);

                // ==================== 设备列表筛选 ====================
                const listFilter = reactive({
                    status: '',
                    search: ''
                });

                const filteredRobotList = computed(() => {
                    return robotDevices.value.filter(device => {
                        const statusMatch = !listFilter.status || device.status === listFilter.status;
                        const searchMatch = !listFilter.search || device.name.includes(listFilter.search);
                        return statusMatch && searchMatch;
                    });
                });

                const listCurrentPage = ref(1);
                const listPageSize = ref(10);
                const listTotal = computed(() => filteredRobotList.value.length);

                // ==================== 告警数据 ====================
                const latestAlarms = ref([...robotDataModule.latestAlarms]);
                const alarmList = ref([...robotDataModule.alarmList]);

                // ==================== 任务管理 ====================
                const taskList = ref([...robotDataModule.taskList]);
                const taskFilter = reactive({
                    status: '',
                    date: null
                });

                // ==================== 创建任务表单 ====================
                const showCreateTask = ref(false);
                const createTaskForm = reactive({
                    name: '',
                    deviceId: null,
                    area: '',
                    planTime: null
                });

                // ==================== 场所管理筛选 ====================
                const filterForm = reactive({
                    area: '',
                    type: '',
                    level: ''
                });

                // ==================== 场所管理表格数据 ====================
                const tableData = ref([
                    {
                        id: 1,
                        name: '汉口火车站公交枢纽站',
                        area: '江汉区',
                        type: '枢纽站',
                        manager: '张三',
                        phone: '13800138001',
                        level: '安全',
                        checkDate: '2024-05-20',
                        status: '正常'
                    },
                    {
                        id: 2,
                        name: '武昌火车站公交枢纽站',
                        area: '武昌区',
                        type: '枢纽站',
                        manager: '李四',
                        phone: '13800138002',
                        level: '一般',
                        checkDate: '2024-05-19',
                        status: '正常'
                    },
                    {
                        id: 3,
                        name: '武汉火车站公交枢纽站',
                        area: '洪山区',
                        type: '枢纽站',
                        manager: '王五',
                        phone: '13800138003',
                        level: '危险',
                        checkDate: '2024-05-18',
                        status: '需整改'
                    }
                ]);

                const currentPage = ref(1);
                const pageSize = ref(20);
                const total = ref(37);

                // ==================== 方法定义 ====================

                /**
                 * 刷新健康数据
                 */
                const refreshHealthData = () => {
                    ElementPlus.ElMessage.success('数据已刷新');
                };

                /**
                 * 按状态筛选设备
                 * @param {string} status - 设备状态
                 */
                const filterByStatus = (status) => {
                    listFilter.status = status;
                    activeMenu.value = '/robot-list';
                };

                /**
                 * 搜索设备列表
                 */
                const searchList = () => {
                    console.log('搜索设备列表', listFilter);
                };

                /**
                 * 重置列表筛选
                 */
                const resetListFilter = () => {
                    listFilter.status = '';
                    listFilter.search = '';
                };

                /**
                 * 查看设备详情
                 * @param {Object} row - 设备数据行
                 */
                const viewDeviceDetail = (row) => {
                    selectedDevice.value = row.id;
                    activeMenu.value = '/robot-health';
                };

                /**
                 * 重启设备
                 * @param {Object} row - 设备数据行
                 */
                const restartDevice = (row) => {
                    ElementPlus.ElMessageBox.confirm(`确定要重启 ${row.name} 吗？`, '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        ElementPlus.ElMessage.success('重启指令已发送');
                    });
                };

                /**
                 * 远程控制设备
                 * @param {Object} row - 设备数据行
                 */
                const remoteControl = (row) => {
                    videoDeviceId.value = row.id;
                    activeMenu.value = '/robot-video';
                };

                /**
                 * 确认告警
                 * @param {Object} row - 告警数据行
                 */
                const confirmAlarm = (row) => {
                    row.status = 'processing';
                    ElementPlus.ElMessage.success('告警已确认');
                };

                /**
                 * 处理告警
                 * @param {Object} row - 告警数据行
                 */
                const processAlarm = (row) => {
                    row.status = 'processing';
                    ElementPlus.ElMessage.success('正在处理中');
                };

                /**
                 * 关闭告警
                 * @param {Object} row - 告警数据行
                 */
                const closeAlarm = (row) => {
                    ElementPlus.ElMessageBox.confirm('确定要关闭这条告警吗？', '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        row.status = 'completed';
                        ElementPlus.ElMessage.success('告警已关闭');
                    });
                };

                /**
                 * 查看任务详情
                 * @param {Object} row - 任务数据行
                 */
                const viewTaskDetail = (row) => {
                    ElementPlus.ElMessage.info(`查看任务：${row.name}`);
                };

                /**
                 * 提交创建任务
                 */
                const submitCreateTask = () => {
                    if (!createTaskForm.name || !createTaskForm.deviceId) {
                        ElementPlus.ElMessage.warning('请填写完整信息');
                        return;
                    }
                    const device = robotDevices.value.find(d => d.id === createTaskForm.deviceId);
                    taskList.value.unshift({
                        id: taskList.value.length + 1,
                        name: createTaskForm.name,
                        deviceName: device ? device.name : '',
                        status: 'pending',
                        planTime: createTaskForm.planTime ? createTaskForm.planTime.toLocaleString() : '',
                        progress: 0
                    });
                    showCreateTask.value = false;
                    createTaskForm.name = '';
                    createTaskForm.deviceId = null;
                    createTaskForm.area = '';
                    createTaskForm.planTime = null;
                    ElementPlus.ElMessage.success('任务创建成功');
                };

                /**
                 * 搜索场所
                 */
                const onSearch = () => {
                    console.log('搜索', filterForm);
                };

                /**
                 * 重置场所筛选
                 */
                const onReset = () => {
                    filterForm.area = '';
                    filterForm.type = '';
                    filterForm.level = '';
                };

                /**
                 * 处理菜单选择
                 * @param {string} index - 菜单索引
                 */
                const handleMenuSelect = (index) => {
                    activeMenu.value = index;
                };

                // ==================== 返回响应式数据和方法 ====================
                return {
                    // 基础状态
                    toggleValue,
                    activeMenu,
                    currentPageTitle,
                    
                    // 设备管理
                    robotDevices,
                    selectedDevice,
                    currentDevice,
                    videoDeviceId,
                    currentVideoDevice,
                    onlineCount,
                    offlineCount,
                    
                    // 设备列表
                    listFilter,
                    filteredRobotList,
                    listCurrentPage,
                    listPageSize,
                    listTotal,
                    
                    // 告警数据
                    latestAlarms,
                    alarmList,
                    
                    // 任务管理
                    taskList,
                    taskFilter,
                    showCreateTask,
                    createTaskForm,
                    
                    // 场所管理
                    filterForm,
                    tableData,
                    currentPage,
                    pageSize,
                    total,
                    
                    // 工具函数
                    getBatteryColor: robotUtilsModule.getBatteryColor,
                    getHealthScoreColor: robotUtilsModule.getHealthScoreColor,
                    getHealthScoreTagType: robotUtilsModule.getHealthScoreTagType,
                    getHealthScoreLevel: robotUtilsModule.getHealthScoreLevel,
                    getLevelType: robotUtilsModule.getLevelType,
                    getLevelClass: robotUtilsModule.getLevelClass,
                    
                    // 方法
                    refreshHealthData,
                    filterByStatus,
                    searchList,
                    resetListFilter,
                    viewDeviceDetail,
                    restartDevice,
                    remoteControl,
                    confirmAlarm,
                    processAlarm,
                    closeAlarm,
                    viewTaskDetail,
                    submitCreateTask,
                    onSearch,
                    onReset,
                    handleMenuSelect
                };
            }
        });

        return app;
    }
};

// ============================================================================
// 第四部分：主页面交互模块 (Main Page Module)
// ============================================================================

/**
 * 主页面交互模块
 * 处理菜单切换、开关切换等UI交互
 */
const mainPageModule = {
    /**
     * 初始化所有主页面交互
     */
    init() {
        this.initMenuToggle();
        this.initSwitchToggle();
    },

    /**
     * 初始化菜单切换功能
     * 处理子菜单的展开/收起动画
     */
    initMenuToggle() {
        const subMenuTitles = document.querySelectorAll('.el-sub-menu__title');
        
        subMenuTitles.forEach(title => {
            title.addEventListener('click', function() {
                const subMenu = this.parentElement;
                const subMenuList = subMenu.querySelector('.el-menu--inline');
                const arrow = this.querySelector('.el-sub-menu__icon-arrow');
                
                subMenu.classList.toggle('is-opened');
                
                if (subMenuList) {
                    if (subMenu.classList.contains('is-opened')) {
                        subMenuList.style.display = 'block';
                        if (arrow) {
                            arrow.style.transform = 'rotateZ(180deg)';
                        }
                    } else {
                        subMenuList.style.display = 'none';
                        if (arrow) {
                            arrow.style.transform = 'rotateZ(0deg)';
                        }
                    }
                }
            });
        });
        
        // 自动展开当前激活的子菜单
        const activeSubMenu = document.querySelector('.el-sub-menu.is-active');
        if (activeSubMenu) {
            const subMenuList = activeSubMenu.querySelector('.el-menu--inline');
            if (subMenuList) {
                subMenuList.style.display = 'block';
            }
        }
    },

    /**
     * 初始化开关切换功能
     * 处理Element Plus风格的开关组件
     */
    initSwitchToggle() {
        const switchCore = document.querySelector('.el-switch__core');
        
        if (switchCore) {
            switchCore.addEventListener('click', function() {
                const action = this.querySelector('.el-switch__action');
                
                if (action) {
                    if (action.style.inset === '1px 1px 1px 21px') {
                        action.style.inset = '1px 21px 1px 1px';
                        this.style.backgroundColor = 'rgb(220, 223, 230)';
                        this.style.borderColor = 'rgb(220, 223, 230)';
                    } else {
                        action.style.inset = '1px 1px 1px 21px';
                        this.style.backgroundColor = 'rgb(64, 158, 255)';
                        this.style.borderColor = 'rgb(64, 158, 255)';
                    }
                }
            });
        }
    }
};

// ============================================================================
// 第五部分：应用初始化模块 (Application Initialization)
// ============================================================================

/**
 * 应用初始化模块
 * 负责在DOM加载完成后初始化所有功能
 */
const appInitializationModule = {
    /**
     * 初始化整个应用
     */
    init() {
        // 等待DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this._initialize());
        } else {
            this._initialize();
        }
    },

    /**
     * 内部初始化方法
     * @private
     */
    _initialize() {
        // 初始化主页面交互
        mainPageModule.init();
        
        // 初始化机器狗模块（如果页面包含相关元素）
        this._initRobotModule();
        
        console.log('AI-武汉公交安全管理平台 应用初始化完成');
    },

    /**
     * 初始化机器狗模块
     * @private
     */
    _initRobotModule() {
        // 检查页面是否包含机器狗模块的挂载点
        const robotMountPoint = document.getElementById('robot-app') || 
                               document.querySelector('[data-app="robot"]');
        
        if (robotMountPoint && typeof Vue !== 'undefined') {
            try {
                const app = robotControllerModule.setupRobotModule();
                app.use(ElementPlus);
                app.mount(robotMountPoint);
                console.log('机器狗巡检模块初始化成功');
            } catch (error) {
                console.error('机器狗巡检模块初始化失败:', error);
            }
        }
    }
};

// ============================================================================
// 第六部分：全局导出和启动
// ============================================================================

// 将模块挂载到全局命名空间（便于调试和外部访问）
if (typeof window !== 'undefined') {
    window.WuhanBusSafetyPlatform = {
        version: '1.0.0',
        modules: {
            utils: robotUtilsModule,
            data: robotDataModule,
            controller: robotControllerModule,
            mainPage: mainPageModule
        },
        init: () => appInitializationModule.init()
    };
}

// 自动启动应用
appInitializationModule.init();
