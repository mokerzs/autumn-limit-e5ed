#!/bin/bash

# ============================================================================
# 武汉公交安全管理平台 - 项目打包脚本
# ============================================================================
# 
# 本脚本用于将项目打包成压缩文件，包含：
# - 源代码文件（HTML, JS, CSS, Python等）
# - 配置文件（JSON, VS Code设置等）
# - 资源文件（图片、字体、SVG图标等）
# - 文档文件（README, PRD文档等）
#
# 排除项：
# - 备份文件（*.backup）
# - 临时文件（*.tmp, *.temp）
# - 日志文件（*.log）
# - 依赖目录（node_modules, .git等）
#
# ============================================================================

# 设置变量
PROJECT_NAME="AI-武汉公交安全管理平台"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
PACKAGE_NAME="${PROJECT_NAME}_${TIMESTAMP}"
SOURCE_DIR="/Users/renjun/IT相关/jhx/武汉公交/AI-武汉公交安全管理平台-complete"
OUTPUT_DIR="${SOURCE_DIR}"

# 创建临时打包目录
TEMP_DIR=$(mktemp -d)
PACKAGE_DIR="${TEMP_DIR}/${PACKAGE_NAME}"

echo "=========================================="
echo "开始打包项目: ${PROJECT_NAME}"
echo "时间戳: ${TIMESTAMP}"
echo "=========================================="

# 创建目录结构
mkdir -p "${PACKAGE_DIR}"

# 复制核心源代码文件
echo "[1/6] 复制源代码文件..."
cp "${SOURCE_DIR}/index.html" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/app.js" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/script.js" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/styles.css" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/update_prototype.py" "${PACKAGE_DIR}/" 2>/dev/null

# 复制配置文件
echo "[2/6] 复制配置文件..."
cp "${SOURCE_DIR}/theme.json" "${PACKAGE_DIR}/" 2>/dev/null
mkdir -p "${PACKAGE_DIR}/.vscode"
cp "${SOURCE_DIR}/.vscode/settings.json" "${PACKAGE_DIR}/.vscode/" 2>/dev/null

# 复制文档文件
echo "[3/6] 复制文档文件..."
cp "${SOURCE_DIR}/README.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/content.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/首页.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/会议纪要.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/机器狗系统PRD.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/机器狗系统产品原型设计文档.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/机器狗系统PRD-V3.0-业务闭环版.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/机器狗系统PRD-V3.0-研发实施版.md" "${PACKAGE_DIR}/" 2>/dev/null
cp "${SOURCE_DIR}/机器狗系统PRD-V3.0-闭环增强版.md" "${PACKAGE_DIR}/" 2>/dev/null

# 复制2代文档
echo "[4/6] 复制2代文档..."
mkdir -p "${PACKAGE_DIR}/2代"
cp "${SOURCE_DIR}/2代/智能巡检中枢-产品原型设计文档.md" "${PACKAGE_DIR}/2代/" 2>/dev/null
cp "${SOURCE_DIR}/2代/机器狗系统PRD-V2.0.md" "${PACKAGE_DIR}/2代/" 2>/dev/null

# 复制资源文件
echo "[5/6] 复制资源文件..."
mkdir -p "${PACKAGE_DIR}/assets/images"
mkdir -p "${PACKAGE_DIR}/assets/fonts"
cp -R "${SOURCE_DIR}/assets/images/"* "${PACKAGE_DIR}/assets/images/" 2>/dev/null
cp -R "${SOURCE_DIR}/assets/fonts/"* "${PACKAGE_DIR}/assets/fonts/" 2>/dev/null

# 复制robot目录
echo "[6/6] 复制机器狗模块..."
mkdir -p "${PACKAGE_DIR}/robot/scripts"
mkdir -p "${PACKAGE_DIR}/robot/styles"
cp "${SOURCE_DIR}/robot/README.md" "${PACKAGE_DIR}/robot/" 2>/dev/null
cp "${SOURCE_DIR}/robot/scripts/"* "${PACKAGE_DIR}/robot/scripts/" 2>/dev/null
cp "${SOURCE_DIR}/robot/styles/"* "${PACKAGE_DIR}/robot/styles/" 2>/dev/null

# 创建打包清单文件
echo "创建打包清单..."
cat > "${PACKAGE_DIR}/PACKAGE_INFO.txt" << EOF
================================================================================
${PROJECT_NAME} - 打包信息
================================================================================

打包时间: $(date "+%Y-%m-%d %H:%M:%S")
打包版本: ${TIMESTAMP}

目录结构:
-----------
├── index.html              # 主页面
├── app.js                  # 整合后的统一应用模块
├── script.js               # 主页面交互脚本
├── styles.css              # 样式文件
├── update_prototype.py     # Python更新脚本
├── theme.json              # 主题配置
├── README.md               # 项目说明
├── content.md              # 内容文档
├── 首页.md                  # 首页说明
├── 会议纪要.md              # 会议纪要
├── 机器狗系统PRD.md         # 产品需求文档
├── 机器狗系统产品原型设计文档.md
├── 机器狗系统PRD-V3.0-业务闭环版.md
├── 机器狗系统PRD-V3.0-研发实施版.md
├── 机器狗系统PRD-V3.0-闭环增强版.md
├── PACKAGE_INFO.txt        # 本文件
│
├── .vscode/
│   └── settings.json       # VS Code设置
│
├── 2代/                     # 第二代文档
│   ├── 智能巡检中枢-产品原型设计文档.md
│   └── 机器狗系统PRD-V2.0.md
│
├── assets/
│   ├── images/             # 图片资源（SVG图标、PNG图片）
│   └── fonts/              # 字体文件
│
└── robot/                   # 机器狗巡检模块
    ├── README.md
    ├── scripts/            # JavaScript模块
    │   ├── robot-controller.js
    │   ├── robot-data.js
    │   └── robot-utils.js
    └── styles/             # CSS样式
        └── robot-common.css

================================================================================
EOF

# 生成文件统计
echo "" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
echo "文件统计:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
echo "-----------" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -type f | wc -l | xargs echo "总文件数:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.html" | wc -l | xargs echo "  - HTML文件:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.js" | wc -l | xargs echo "  - JavaScript文件:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.css" | wc -l | xargs echo "  - CSS文件:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.md" | wc -l | xargs echo "  - Markdown文档:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.json" | wc -l | xargs echo "  - JSON配置文件:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.py" | wc -l | xargs echo "  - Python脚本:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.svg" | wc -l | xargs echo "  - SVG图标:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.png" | wc -l | xargs echo "  - PNG图片:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
find "${PACKAGE_DIR}" -name "*.ttf" -o -name "*.woff" -o -name "*.woff2" | wc -l | xargs echo "  - 字体文件:" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
echo "" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
du -sh "${PACKAGE_DIR}" | awk '{print "总大小: " $1}' >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"
echo "================================================================================" >> "${PACKAGE_DIR}/PACKAGE_INFO.txt"

# 创建ZIP压缩包
echo ""
echo "=========================================="
echo "创建ZIP压缩包..."
cd "${TEMP_DIR}"
zip -r "${PACKAGE_NAME}.zip" "${PACKAGE_NAME}"

# 移动压缩包到项目目录
mv "${PACKAGE_NAME}.zip" "${OUTPUT_DIR}/"

# 清理临时目录
rm -rf "${TEMP_DIR}"

# 显示结果
echo ""
echo "=========================================="
echo "打包完成!"
echo "=========================================="
echo "输出文件: ${OUTPUT_DIR}/${PACKAGE_NAME}.zip"
echo "文件大小: $(du -h "${OUTPUT_DIR}/${PACKAGE_NAME}.zip" | cut -f1)"
echo "=========================================="

# 列出压缩包内容
echo ""
echo "压缩包内容预览:"
unzip -l "${OUTPUT_DIR}/${PACKAGE_NAME}.zip" | tail -20
