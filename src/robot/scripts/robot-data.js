const robotDataModule = {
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

    latestAlarms: [
        { id: 1, deviceName: '机器狗02', type: 'lowBattery', time: '10:30', status: 'pending' },
        { id: 2, deviceName: '机器狗03', type: 'chargingError', time: '09:15', status: 'pending' },
        { id: 3, deviceName: '机器狗02', type: 'lowBattery', time: '昨天 18:00', status: 'processing' },
        { id: 4, deviceName: '机器狗05', type: 'lowBattery', time: '昨天 15:30', status: 'completed' },
        { id: 5, deviceName: '机器狗01', type: 'chargingError', time: '昨天 12:00', status: 'completed' }
    ],

    alarmList: [
        { id: 1, time: '2024-05-20 10:30:00', deviceName: '机器狗02', type: 'lowBattery', status: 'pending' },
        { id: 2, time: '2024-05-20 09:15:00', deviceName: '机器狗03', type: 'chargingError', status: 'pending' },
        { id: 3, time: '2024-05-19 18:00:00', deviceName: '机器狗02', type: 'lowBattery', status: 'processing' },
        { id: 4, time: '2024-05-19 15:30:00', deviceName: '机器狗05', type: 'lowBattery', status: 'completed' }
    ],

    taskList: [
        { id: 1, name: '场站巡检01', deviceName: '机器狗01', status: 'running', planTime: '2024-05-20 10:00:00', progress: 60 },
        { id: 2, name: '场站巡检02', deviceName: '机器狗04', status: 'pending', planTime: '2024-05-20 11:00:00', progress: 0 },
        { id: 3, name: '夜间巡逻', deviceName: '机器狗03', status: 'completed', planTime: '2024-05-20 00:00:00', progress: 100 },
        { id: 4, name: '设备检查', deviceName: '机器狗05', status: 'pending', planTime: '2024-05-20 14:00:00', progress: 0 }
    ],

    pageTitleMap: {
        '/robot-health': '机器狗健康状态监测',
        '/robot-list': '设备列表管理',
        '/robot-video': '实时视频查看',
        '/robot-battery': '电量上报与告警',
        '/robot-task': '巡检任务管理',
        '/site-record': '场所安全管理台账'
    }
};
