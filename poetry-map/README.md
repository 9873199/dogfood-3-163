# 中国古诗词地图年代网站（3D交互式）

## 项目概述

这是一个基于 Vue 3 的单页面应用，以 3D 中国地图为核心交互界面，展示中国古代诗词与作者、地点、年代之间的关联。用户点击地图上的具体地点后，以 3D 特效动态呈现该地相关的诗人、诗作及名句，营造沉浸式文化体验。

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **3D 引擎**: Three.js
- **构建工具**: Vite
- **样式**: CSS3 + 响应式布局

## 功能特性

### 3D 中国地图展示
- 可交互的 3D 中国地形模型
- 支持旋转、缩放、平移（轨道控制）
- 关键诗词地标位置显示悬浮光点标记

### 地点点击交互
- 点击地标触发信息面板
- 展示地点名称、相关诗人、诗句列表
- 年代筛选器（唐、宋、元、明、清等）

### 3D 特效系统
- **瀑布特效**: 粒子瀑布效果（庐山等）
- **飞鸟动画**: 黄鹤飞翔效果
- **花瓣飘落**: 落英缤纷效果
- **月亮特效**: 明月高悬效果
- **雨雪特效**: 雨滴/雪花飘落
- **云雾特效**: 云雾缭绕效果

### 其他功能
- 搜索功能：支持地点、诗人、诗名搜索
- 诗词朗读：Web Speech API 语音朗读
- 年代时间轴：滑动条按朝代筛选

## 项目结构

```
poetry-map/
├── index.html              # 入口 HTML
├── package.json            # 项目配置
├── vite.config.js          # Vite 配置
└── src/
    ├── main.js             # 应用入口
    ├── App.vue             # 根组件
    ├── components/
    │   ├── ChinaMap.vue    # 3D 地图组件
    │   ├── SearchBar.vue   # 搜索栏组件
    │   ├── DynastyFilter.vue # 朝代筛选组件
    │   ├── InfoPanel.vue   # 信息面板组件
    │   └── TimeSlider.vue  # 时间轴组件
    ├── effects/
    │   ├── EffectManager.js    # 特效管理器
    │   ├── WaterfallEffect.js  # 瀑布特效
    │   ├── BirdEffect.js       # 飞鸟特效
    │   ├── FlowerEffect.js     # 花瓣特效
    │   ├── MoonEffect.js       # 月亮特效
    │   ├── RainEffect.js       # 雨滴特效
    │   ├── SnowEffect.js       # 雪花特效
    │   └── CloudEffect.js      # 云雾特效
    ├── utils/
    │   └── chinaMapGeometry.js # 地图几何生成
    ├── data/
    │   ├── poems.js            # 基础诗词数据
    │   └── poemsExtended.js    # 扩展诗词数据（500+首）
    └── styles/
        └── main.css            # 全局样式
```

## 快速开始

### 安装依赖

```bash
cd poetry-map
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

## 如何添加新的诗词地点

### 方法一：修改 JSON 数据文件

编辑 `src/data/poems.js` 或 `src/data/poemsExtended.js`，添加新的诗词对象：

```javascript
{
  id: 唯一ID数字,
  location: {
    name: "地点名称",
    x: X坐标(45-118),
    y: Y坐标(0-50),
    z: Z坐标(25-75)
  },
  poet: "诗人姓名",
  poetAvatar: "诗人头像标识",
  dynasty: "朝代(唐/宋/元/明/清等)",
  poemTitle: "诗词标题",
  famousLine: "名句",
  effectType: "特效类型",
  content: [
    "诗句第一行",
    "诗句第二行"
  ]
}
```

### 坐标说明

- `x`: 经度方向，范围 45-118（西到东）
- `y`: 高度，范围 0-50
- `z`: 纬度方向，范围 25-75（南到北）

### 特效类型说明

| effectType | 效果描述 |
|------------|----------|
| waterfall | 瀑布粒子效果 |
| bird | 飞鸟动画 |
| flower | 花瓣飘落 |
| moon | 月亮和星空 |
| rain | 雨滴效果 |
| snow | 雪花飘落 |
| cloud | 云雾缭绕 |
| mountain | 山峦云雾 |
| water | 水流效果 |
| wind | 风云效果 |
| desert | 沙漠风云 |
| sorrow | 忧伤雨滴 |
| love | 爱情花瓣 |

## 如何添加新的特效

### 步骤一：创建特效类

在 `src/effects/` 目录下创建新的特效文件，例如 `MyEffect.js`：

```javascript
import * as THREE from 'three'

export class MyEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.particles = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    // 创建粒子或网格对象
    const geometry = new THREE.BufferGeometry()
    // ... 设置粒子属性
    const material = new THREE.PointsMaterial({
      color: 0xff0000,
      size: 0.5,
      transparent: true,
      opacity: 0.8
    })
    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
  }
  
  stop() {
    this.isActive = false
    if (this.particles) {
      this.scene.remove(this.particles)
      this.particles.geometry.dispose()
      this.particles.material.dispose()
      this.particles = null
    }
  }
  
  update() {
    if (!this.isActive || !this.particles) return
    // 更新粒子位置或动画
  }
}
```

### 步骤二：注册特效

在 `src/effects/EffectManager.js` 中导入并注册新特效：

```javascript
import { MyEffect } from './MyEffect.js'

// 在 effectClasses 对象中添加
this.effectClasses = {
  // ... 其他特效
  myeffect: MyEffect
}
```

### 步骤三：使用特效

在诗词数据中设置 `effectType: "myeffect"` 即可使用新特效。

## 性能优化建议

1. **粒子数量控制**: 每个特效的粒子数量建议控制在 500-2000 之间
2. **材质优化**: 使用 `depthWrite: false` 和 `blending` 提升渲染性能
3. **内存管理**: 特效停止时务必清理几何体和材质
4. **帧率监控**: 使用浏览器开发者工具监控帧率，保持 30fps 以上

## 浏览器兼容性

- Chrome (推荐)
- Edge
- Firefox
- Safari

## 许可证

MIT License
