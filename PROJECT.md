# 中国古诗词地图 - 3D交互式网站

## 项目概述

基于 Vue 3 + Three.js 开发的 3D 交互式中国古诗词地图，展示中国古代诗词与作者、地点、年代之间的关联，营造沉浸式文化体验。

## 功能特性

### 1. 3D 中国地图展示
- 可交互的 3D 中国地形/行政区划模型
- 支持旋转、缩放、平移的轨道控制
- 18 个诗词地标位置，显示悬浮光点标记
- 包含主要山脉、河流地形渲染

### 2. 地点点击交互
- 点击地标触发信息面板及 3D 特效
- 信息面板展示：地点名称、相关诗人头像/姓名、诗句列表
- 年代筛选器：唐、宋、元、明、清五个朝代
- 全诗词展示及语音朗读功能

### 3. 3D 诗词意境特效系统
- **瀑布粒子效果**：庐山等地点，800+粒子动态下落带水雾感
- **飞鸟动画**：黄鹤楼等地点，12只鸟群环绕飞行带翅膀扇动
- **花瓣飘落**：西湖、成都等地点，桃花/樱花花瓣飘落效果
- **笔墨扩散**：长安、洛阳等文化古都，墨滴扩散动画

### 4. 诗词数据库
- 550 首诗词，覆盖唐宋元明清五代
- 70 位著名诗人作品
- 支持后期通过 JSON 文件扩展，无需修改代码

### 5. 搜索功能
- 支持地点、诗人、诗词名、名句关键词搜索
- 实时搜索结果展示和分类

## 代码结构

```
src/
├── components/
│   ├── Header.vue          # 顶部标题组件
│   ├── SearchPanel.vue     # 搜索面板组件
│   └── InfoPanel.vue       # 信息详情面板
├── utils/
│   ├── threeScene.js       # Three.js 3D场景核心逻辑
│   └── EffectManager.js    # 3D特效管理器
├── data/
│   └── poetry.json         # 诗词数据库
├── App.vue                 # 主应用组件
├── main.js                 # 入口文件
└── style.css               # 全局样式
```

## 如何添加新的诗词地点

### 1. 修改诗词数据文件

编辑 `src/data/poetry.json`，添加新地点的诗词条目：

```json
{
  "id": 551,
  "locationId": 99,
  "location": "新地点名称",
  "coordinates": [x, y],
  "poet": "诗人姓名",
  "dynasty": "唐",
  "poemTitle": "诗词标题",
  "famousLine": "名句节选",
  "fullText": "完整诗词内容",
  "effectType": "waterfall"
}
```

### 2. 坐标说明
- 地图范围：x 轴 [-18, 18], y 轴 [-14, 14]
- 长安坐标：[-8, 6] 作为参考点

### 3. 特效类型可选值
- `waterfall` - 瀑布粒子特效
- `birds` - 飞鸟群特效
- `petals` - 花瓣飘落特效
- `ink` - 墨滴扩散特效

## 如何添加新的 3D 特效

编辑 `src/utils/EffectManager.js`：

1. 在 `playEffect` 方法中添加新的特效分支：
```javascript
case 'newEffect':
  this.createNewEffect(position)
  break
```

2. 创建新的特效方法：
```javascript
createNewEffect(position) {
  // 创建粒子/几何体/动画逻辑
  // 在 update 方法中添加对应的更新逻辑
}
```

3. 在 `update` 方法中添加更新逻辑

## 运行项目

### 开发环境
```bash
npm install
npm run dev
```
访问 http://localhost:3000

### 生产构建
```bash
npm run build
```

## 技术栈

- **前端框架**：Vue 3 (Composition API)
- **3D 引擎**：Three.js
- **构建工具**：Vite
- **语音合成**：Web Speech API

## 性能优化

- 粒子数量可控（瀑布800粒子）
- 使用 BufferGeometry 提升性能
- 特效关闭后自动清理资源
- 设备像素比限制为 2，避免过度渲染
- 阴影贴图优化

## 浏览器兼容性

- Chrome / Edge (推荐)
- Firefox
- Safari
