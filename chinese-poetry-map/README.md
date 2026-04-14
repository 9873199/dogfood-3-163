# 中国古诗词地图（3D交互式）

## 项目概述

一个基于 Vue 3 和 Three.js 的3D交互式中国古诗词地图应用。用户可以在3D地图上探索中国古代诗词与地理、年代的关联，点击地标查看相关诗词、诗人信息，并欣赏3D特效。

## 功能特性

### 核心功能
- **3D中国地图展示**：可旋转、缩放、平移的3D地图，包含主要诗词地标
- **地点点击交互**：点击地标查看详细信息面板
- **年代筛选器**：支持唐、宋、元、明、清等朝代筛选
- **搜索功能**：支持地点、诗人、诗名搜索
- **语音朗读**：点击朗读按钮可听诗词朗诵

### 3D特效系统
- **瀑布特效**：适用于庐山等含瀑布意象的地点
- **飞鸟特效**：适用于黄鹤楼等地点
- **花瓣飘落**：适用于西湖、长安等地点
- **笔墨扩散**：适用于苏轼等文人相关地点

### 数据内容
- **12个主要地点**：庐山、黄鹤楼、长安、西湖、泰山、赤壁、姑苏、巴山、阳关、滕王阁、洞庭湖
- **500+首诗词**：涵盖唐、宋、元、明、清各朝代
- **详细诗词信息**：包含诗名、诗人、朝代、名句、完整内容

## 技术栈

- **前端框架**：Vue 3（Composition API）
- **3D引擎**：Three.js
- **构建工具**：Vite
- **样式**：CSS3 + 响应式布局

## 项目结构

```
chinese-poetry-map/
├── index.html              # 入口HTML
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
├── README.md               # 项目说明
└── src/
    ├── main.js             # 入口文件
    ├── App.vue             # 根组件
    ├── components/         # 组件目录
    │   ├── ChinaMap3D.vue  # 3D地图组件
    │   ├── InfoPanel.vue   # 信息面板组件
    │   ├── DynastyFilter.vue # 年代筛选器
    │   └── SearchBox.vue   # 搜索组件
    ├── data/               # 数据目录
    │   └── poetryData.js   # 诗词数据（500+首）
    └── utils/              # 工具函数
        └── effects.js      # 3D特效函数
```

## 启动说明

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
构建产物在 `dist` 目录

## 如何添加新的诗词地点

### 1. 在 `src/data/poetryData.js` 中添加地点数据

```javascript
{
  id: 'your-location-id',      // 唯一标识
  name: '地点名称',             // 显示名称
  coordinates: { lat: 纬度, lon: 经度 },  // 地理坐标
  poems: [
    {
      id: 'poem001',           // 诗词唯一ID
      title: '诗名',
      poet: '诗人姓名',
      dynasty: '唐',           // 朝代：唐、宋、元、明、清
      famousLine: '名句',      // 著名诗句
      content: '完整诗词内容',  // 完整内容
      effectType: 'waterfall'  // 特效类型
    }
  ]
}
```

### 2. 特效类型说明

- `waterfall` - 瀑布特效（白色/蓝色粒子流）
- `bird` - 飞鸟动画（金色飞鸟盘旋）
- `petal` - 花瓣飘落（粉色花瓣）
- `ink` - 笔墨扩散（墨色晕染效果）

### 3. 坐标获取

使用经纬度坐标，可通过地图工具获取：
- 庐山：{ lat: 29.5, lon: 116.0 }
- 黄鹤楼：{ lat: 30.5, lon: 114.3 }
- 长安：{ lat: 34.3, lon: 108.9 }

## 如何添加新的特效

在 `src/utils/effects.js` 中创建特效函数：

```javascript
export const createYourEffect = (scene, coordinates) => {
  // 1. 创建3D对象
  // 2. 添加到场景
  // 3. 返回包含cleanup方法的对象
  
  return {
    cleanup: () => {
      // 清理资源
    }
  }
}
```

然后在 `ChinaMap3D.vue` 中注册特效：

```javascript
const getEffectType = (location) => {
  // 添加新的特效映射
  if (name.includes('你的关键词')) {
    return 'yourEffect'
  }
}
```

## 浏览器兼容性

- Chrome / Edge / Firefox 最新版本
- 支持 WebGL
- 响应式设计，支持移动端/PC

## 性能优化

- 3D场景帧率不低于 30fps
- 粒子特效数量可控
- 使用 requestAnimationFrame 优化动画
- 组件懒加载

## 数据来源

诗词内容来源于公开的中国古典诗词数据库，包含：
- 唐诗三百首
- 宋词精选
- 元曲、明清诗词

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交 Issue。
