const robotControllerModule = {
    setupRobotModule() {
        const { createApp, ref, reactive, computed } = Vue;

        const app = createApp({
            setup() {
                const toggleValue = ref(false);
                const activeMenu = ref('/robot-health');

                const currentPageTitle = computed(() => {
                    return robotDataModule.pageTitleMap[activeMenu.value] || '机器狗巡检';
                });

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

                const latestAlarms = ref([...robotDataModule.latestAlarms]);
                const alarmList = ref([...robotDataModule.alarmList]);
                const taskList = ref([...robotDataModule.taskList]);

                const taskFilter = reactive({
                    status: '',
                    date: null
                });

                const showCreateTask = ref(false);
                const createTaskForm = reactive({
                    name: '',
                    deviceId: null,
                    area: '',
                    planTime: null
                });

                const filterForm = reactive({
                    area: '',
                    type: '',
                    level: ''
                });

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

                const refreshHealthData = () => {
                    ElementPlus.ElMessage.success('数据已刷新');
                };

                const filterByStatus = (status) => {
                    listFilter.status = status;
                    activeMenu.value = '/robot-list';
                };

                const searchList = () => {
                    console.log('搜索设备列表', listFilter);
                };

                const resetListFilter = () => {
                    listFilter.status = '';
                    listFilter.search = '';
                };

                const viewDeviceDetail = (row) => {
                    selectedDevice.value = row.id;
                    activeMenu.value = '/robot-health';
                };

                const restartDevice = (row) => {
                    ElementPlus.ElMessageBox.confirm(`确定要重启 ${row.name} 吗？`, '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        ElementPlus.ElMessage.success('重启指令已发送');
                    });
                };

                const remoteControl = (row) => {
                    videoDeviceId.value = row.id;
                    activeMenu.value = '/robot-video';
                };

                const confirmAlarm = (row) => {
                    row.status = 'processing';
                    ElementPlus.ElMessage.success('告警已确认');
                };

                const processAlarm = (row) => {
                    row.status = 'processing';
                    ElementPlus.ElMessage.success('正在处理中');
                };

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

                const viewTaskDetail = (row) => {
                    ElementPlus.ElMessage.info(`查看任务：${row.name}`);
                };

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

                const onSearch = () => {
                    console.log('搜索', filterForm);
                };

                const onReset = () => {
                    filterForm.area = '';
                    filterForm.type = '';
                    filterForm.level = '';
                };

                const handleMenuSelect = (index) => {
                    activeMenu.value = index;
                };

                return {
                    toggleValue,
                    activeMenu,
                    currentPageTitle,
                    robotDevices,
                    selectedDevice,
                    currentDevice,
                    videoDeviceId,
                    currentVideoDevice,
                    onlineCount,
                    offlineCount,
                    listFilter,
                    filteredRobotList,
                    listCurrentPage,
                    listPageSize,
                    listTotal,
                    latestAlarms,
                    alarmList,
                    taskList,
                    taskFilter,
                    showCreateTask,
                    createTaskForm,
                    filterForm,
                    tableData,
                    currentPage,
                    pageSize,
                    total,
                    getBatteryColor: robotUtilsModule.getBatteryColor,
                    getHealthScoreColor: robotUtilsModule.getHealthScoreColor,
                    getHealthScoreTagType: robotUtilsModule.getHealthScoreTagType,
                    getHealthScoreLevel: robotUtilsModule.getHealthScoreLevel,
                    getLevelType: robotUtilsModule.getLevelType,
                    getLevelClass: robotUtilsModule.getLevelClass,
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
