# 目录使用说明

本目录根据指定网页导出，包含页面结构、样式、主题信息与资产文件。

## 目录结构
- assets/images/：抽取并规范化后的图片资源。
- assets/fonts/：下载到的 Web 字体（如可获取）。
- doms.toon：DOM 节点映射（TOON 格式，见下）。
- styles.toon：去重后的样式池（TOON 格式，见下）。
- theme.json：页面常用的设计令牌（颜色、文本样式、间距、阴影等 Top10）。
- content.md：页面内容（由 body 转换得到的 Markdown）。
- screenshot.png：页面或元素截图预览。

## 文件格式说明
### TOON 简介
TOON 是一种紧凑、可读的结构化表示，可视为“更省 token 的 JSON”。本包中的 .toon 文件均为 TOON 编码（可用官方库 @toon-format/toon 解码）。

### doms.toon
结构示例：
```
{ nodes: { n1: { tag, children: ['n2'], styleId, width?, height?, text?, id?, class?, label?, src? }, ... }, root: 'n1' }
```
- nodes：键为节点 id（如 n1），值为节点属性。
- 节点字段：tag、children（可选）、styleId（指向 styles.toon）、width/height（从样式独立存放）、text（纯文本时存在）、id/class/label/src 等。
- root：根节点 id。

### styles.toon
结构示例：
```
{ styles: { style_1: { display, color, ... }, ... } }
```
- styles：键为 styleId，值为去重后的样式对象（不含 width/height）。

### theme.json
结构概览：
```
{
  colors: { background: [...], text: [...], border: [...] },
  typography: { families: [...], textStyles: [{ size, lineHeight, weight, ... }] },
  spacing: [...],
  radius: [...],
  lineWidth: [...],
  shadow: { box: [...], text: [...] }
}
```
各数组按出现频次排序，包含 count 与 tags（若含 body 则仅保留 body）。

## 快速还原指引
任务：快速生成页面视觉效果，节省 token

数据源：
1. screenshot.png     -> 页面或局部截图，用于视觉参考
2. theme.json         -> 页面常用设计令牌（颜色、字体、间距、阴影等 Top10）
3. content.md         -> 页面内容 Markdown（用于快速理解信息结构/文案）

操作指导：
1. 使用 screenshot 分析页面整体布局和主要视觉元素。
2. 提取 theme.json 中设计令牌：
   - colors: 背景、文本、边框颜色
   - typography: 字体家族、字号、行高、粗细
   - spacing: margin、padding、gap
   - radius、lineWidth、shadow: 边角、线宽、阴影效果
3. 根据截图和设计令牌生成 DOM 节点：
   - 不必严格按照 doms.toon，DOM 层级可简化
   - 样式使用 theme.json 提供的最常用属性
4. 图片资源：
   - assets/images 中对应图片可替换节点内容
   - 尽量匹配截图中的大小和位置
5. 字体资源：
   - 若 assets/fonts 可用，则使用，否则选择最接近的系统字体
6. 微调：
   - 根据截图微调布局和视觉样式
   - 确保页面整体风格接近原页面

优先级：
- 截图 > theme.json
- 不必读取 doms.toon 或 styles.toon，节省 token


## 精细还原指引
任务：高保真还原页面结构与样式

数据源：
1. screenshot.png     -> 页面或局部截图，用于视觉参考
2. theme.json         -> 页面常用设计令牌（颜色、字体、间距、阴影等 Top10）
3. doms.toon          -> DOM 节点映射，严格按 children 关联
4. styles.toon        -> 样式池，每个节点绑定 styleId

操作指导：
1. 使用 screenshot 进行视觉分析：
   - 页面整体布局、颜色分布、主要元素
2. 提取 theme.json 中设计令牌：
   - colors、typography、spacing、radius、lineWidth、shadow
   - 用于统一样式风格，保证视觉一致性
3. 使用 doms.toon 构建 DOM 树：
   - 按 children 严格构建节点层级
   - 每个节点分配唯一 id
   - text、src、label 等字段按实际内容还原
4. 使用 styles.toon 绑定节点样式：
   - 样式去重、一致
   - 样式优先覆盖 theme.json 提供的设计令牌
5. 图片与字体：
   - 图片：assets/images 中对应资源替换节点内容，保证大小与截图一致
   - 字体：assets/fonts 中的 Web 字体优先使用，不可用则选择最接近字体
6. 微调：
   - 对比截图微调节点尺寸、间距、字体、阴影等
   - 确保视觉效果高度还原
7. 输出：
   - 完整 DOM 树 + 样式映射 + 图片/字体引用
   - 页面外观应与截图高度一致

优先级：
- 截图 > doms.toon > styles.toon > theme.json
- 若截图与其他数据冲突，以截图为准，保证视觉一致
