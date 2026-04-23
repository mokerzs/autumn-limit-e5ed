#!/bin/bash

# ============================================================================
# 武汉公交安全管理平台 - 项目文件整理脚本
# ============================================================================
# 
# 本脚本将项目文件按类型分类整理到不同文件夹：
# - src/          源代码文件（HTML, JS, CSS, Python）
# - assets/       资源文件（图片、字体、图标）
# - docs/         文档文件（Markdown, PRD文档）
# - config/       配置文件（JSON, VS Code设置）
#
# ============================================================================

PROJECT_ROOT="/Users/renjun/IT相关/jhx/武汉公交/AI-武汉公交安全管理平台-complete"

echo "=========================================="
echo "开始整理项目文件"
echo "=========================================="

# 创建分类目录
echo "[1/5] 创建分类目录..."
mkdir -p "${PROJECT_ROOT}/src"
mkdir -p "${PROJECT_ROOT}/src/robot"
mkdir -p "${PROJECT_ROOT}/assets/images"
mkdir -p "${PROJECT_ROOT}/assets/fonts"
mkdir -p "${PROJECT_ROOT}/docs/2代"
mkdir -p "${PROJECT_ROOT}/config"

echo "[2/5] 移动源代码文件..."
# 移动主代码文件
mv "${PROJECT_ROOT}/index.html" "${PROJECT_ROOT}/src/" 2>/dev/null
mv "${PROJECT_ROOT}/app.js" "${PROJECT_ROOT}/src/" 2>/dev/null
mv "${PROJECT_ROOT}/script.js" "${PROJECT_ROOT}/src/" 2>/dev/null
mv "${PROJECT_ROOT}/styles.css" "${PROJECT_ROOT}/src/" 2>/dev/null
mv "${PROJECT_ROOT}/update_prototype.py" "${PROJECT_ROOT}/src/" 2>/dev/null

# 移动robot代码文件
mv "${PROJECT_ROOT}/robot/scripts" "${PROJECT_ROOT}/src/robot/" 2>/dev/null
mv "${PROJECT_ROOT}/robot/styles" "${PROJECT_ROOT}/src/robot/" 2>/dev/null
mv "${PROJECT_ROOT}/robot/README.md" "${PROJECT_ROOT}/src/robot/" 2>/dev/null

# 删除空的robot目录
rmdir "${PROJECT_ROOT}/robot" 2>/dev/null

echo "[3/5] 移动资源文件..."
# 移动图片资源
mv "${PROJECT_ROOT}/assets/images/"* "${PROJECT_ROOT}/assets/images/" 2>/dev/null
# 移动字体资源
mv "${PROJECT_ROOT}/assets/fonts/"* "${PROJECT_ROOT}/assets/fonts/" 2>/dev/null

echo "[4/5] 移动文档文件..."
# 移动Markdown文档
mv "${PROJECT_ROOT}/README.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/content.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/首页.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/会议纪要.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/机器狗系统PRD.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/机器狗系统产品原型设计文档.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/机器狗系统PRD-V3.0-业务闭环版.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/机器狗系统PRD-V3.0-研发实施版.md" "${PROJECT_ROOT}/docs/" 2>/dev/null
mv "${PROJECT_ROOT}/机器狗系统PRD-V3.0-闭环增强版.md" "${PROJECT_ROOT}/docs/" 2>/dev/null

# 移动2代文档
mv "${PROJECT_ROOT}/2代/"* "${PROJECT_ROOT}/docs/2代/" 2>/dev/null
rmdir "${PROJECT_ROOT}/2代" 2>/dev/null

echo "[5/5] 移动配置文件..."
# 移动配置文件
mv "${PROJECT_ROOT}/theme.json" "${PROJECT_ROOT}/config/" 2>/dev/null
mv "${PROJECT_ROOT}/.vscode" "${PROJECT_ROOT}/config/" 2>/dev/null

echo ""
echo "=========================================="
echo "文件整理完成！"
echo "=========================================="
echo ""
echo "新的目录结构："
echo "------------------------------"
echo "项目根目录/"
echo "├── src/                    # 源代码"
echo "│   ├── index.html         # 主页面"
echo "│   ├── app.js             # 整合后的应用模块"
echo "│   ├── script.js          # 交互脚本"
echo "│   ├── styles.css         # 样式文件"
echo "│   ├── update_prototype.py # Python脚本"
echo "│   └── robot/             # 机器狗模块"
echo "│       ├── README.md"
echo "│       ├── scripts/       # JS模块"
echo "│       └── styles/        # CSS样式"
echo "│"
echo "├── assets/                # 资源文件"
echo "│   ├── images/            # 图片和图标"
echo "│   └── fonts/             # 字体文件"
echo "│"
echo "├── docs/                  # 文档"
echo "│   ├── README.md"
echo "│   ├── 首页.md"
echo "│   ├── 会议纪要.md"
echo "│   ├── 机器狗系统PRD.md"
echo "│   ├── ..."
echo "│   └── 2代/               # 第二代文档"
echo "│"
echo "├── config/                # 配置文件"
echo "│   ├── theme.json"
echo "│   └── .vscode/"
echo "│"
echo "└── organize_project.sh    # 本脚本"
echo "------------------------------"
