const robotUtilsModule = {
    getBatteryColor(percentage) {
        if (percentage > 60) return '#67C23A';
        if (percentage > 30) return '#E6A23C';
        return '#F56C6C';
    },

    getHealthScoreColor(score) {
        if (score >= 90) return '#67C23A';
        if (score >= 70) return '#E6A23C';
        return '#F56C6C';
    },

    getHealthScoreTagType(score) {
        if (score >= 90) return 'success';
        if (score >= 70) return 'warning';
        return 'danger';
    },

    getHealthScoreLevel(score) {
        if (score >= 90) return '优秀';
        if (score >= 80) return '良好';
        if (score >= 70) return '一般';
        return '较差';
    },

    getLevelType(level) {
        if (level === '安全') return 'success';
        if (level === '一般') return 'warning';
        if (level === '危险') return 'danger';
        return '';
    },

    getLevelClass(level) {
        if (level === '安全') return 'status-tag-safe';
        if (level === '一般') return 'status-tag-warning';
        if (level === '危险') return 'status-tag-danger';
        return '';
    }
};
