<template>
  <div class="app-container">
    <!-- 标题 -->
    <header class="app-header">
      <h1 class="title">中国古诗词地图</h1>
      <p class="subtitle">探索千年诗词与地理的交融之美</p>
    </header>

    <!-- 搜索框 -->
    <SearchBox 
      :poems="allPoems" 
      @select-location="handleSearchSelect"
      class="search-container"
    />

    <!-- 3D地图容器 -->
    <div class="map-container">
      <ChinaMap3D 
        :locations="poetryLocations"
        :selected-location="selectedLocation"
        @location-click="handleLocationClick"
        @location-hover="handleLocationHover"
      />
    </div>

    <!-- 信息面板 -->
    <InfoPanel
      v-if="selectedLocation"
      :location="selectedLocation"
      :poems="locationPoems"
      :dynasty-filter="currentDynasty"
      @close="closePanel"
      @dynasty-change="handleDynastyChange"
      @read-poem="readPoem"
    />

    <!-- 年代筛选器 -->
    <DynastyFilter
      :current-dynasty="currentDynasty"
      @change="handleDynastyChange"
      class="dynasty-filter"
    />

    <!-- 图例 -->
    <div class="legend">
      <div class="legend-item">
        <span class="legend-dot tang"></span>
        <span>唐朝</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot song"></span>
        <span>宋朝</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot yuan"></span>
        <span>元朝</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot ming"></span>
        <span>明朝</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot qing"></span>
        <span>清朝</span>
      </div>
    </div>

    <!-- 悬浮提示 -->
    <div v-if="hoverLocation" class="tooltip" :style="tooltipStyle">
      {{ hoverLocation.name }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ChinaMap3D from './components/ChinaMap3D.vue'
import InfoPanel from './components/InfoPanel.vue'
import DynastyFilter from './components/DynastyFilter.vue'
import SearchBox from './components/SearchBox.vue'
import { poetryData } from './data/poetryData.js'

// 状态管理
const selectedLocation = ref(null)
const currentDynasty = ref('all')
const hoverLocation = ref(null)
const tooltipPosition = ref({ x: 0, y: 0 })

// 计算属性
const allPoems = computed(() => {
  const poems = []
  poetryData.locations.forEach(location => {
    location.poems.forEach(poem => {
      poems.push({
        ...poem,
        location: location.name,
        locationId: location.id,
        coordinates: location.coordinates
      })
    })
  })
  return poems
})

const poetryLocations = computed(() => {
  return poetryData.locations.map(location => ({
    id: location.id,
    name: location.name,
    coordinates: location.coordinates,
    poemCount: location.poems.length,
    dynasties: [...new Set(location.poems.map(p => p.dynasty))]
  }))
})

const locationPoems = computed(() => {
  if (!selectedLocation.value) return []
  const location = poetryData.locations.find(l => l.id === selectedLocation.value.id)
  if (!location) return []
  
  if (currentDynasty.value === 'all') {
    return location.poems
  }
  return location.poems.filter(poem => poem.dynasty === currentDynasty.value)
})

const tooltipStyle = computed(() => ({
  left: `${tooltipPosition.value.x + 15}px`,
  top: `${tooltipPosition.value.y + 15}px`
}))

// 事件处理
const handleLocationClick = (location) => {
  selectedLocation.value = location
  currentDynasty.value = 'all'
}

const handleLocationHover = (location, event) => {
  hoverLocation.value = location
  if (event) {
    tooltipPosition.value = { x: event.clientX, y: event.clientY }
  }
}

const handleSearchSelect = (result) => {
  if (!result) return
  
  if (result.type === 'location') {
    const location = poetryLocations.value.find(l => l.id === result.id || l.name === result.name)
    if (location) {
      handleLocationClick(location)
    }
  } else if (result.type === 'poem') {
    // 通过location名称查找location对象
    const location = poetryLocations.value.find(l => l.name === result.location)
    if (location) {
      handleLocationClick(location)
    }
  }
}

const handleDynastyChange = (dynasty) => {
  currentDynasty.value = dynasty
}

const closePanel = () => {
  selectedLocation.value = null
}

// 语音朗读相关
let currentUtterance = null

const readPoem = (poem) => {
  if ('speechSynthesis' in window) {
    // 如果正在朗读，先停止
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel()
      if (currentUtterance && currentUtterance.poemId === poem.id) {
        currentUtterance = null
        return
      }
    }
    
    const utterance = new SpeechSynthesisUtterance(poem.content)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.pitch = 1
    utterance.poemId = poem.id
    
    utterance.onend = () => {
      currentUtterance = null
    }
    
    currentUtterance = utterance
    window.speechSynthesis.speak(utterance)
  } else {
    alert('您的浏览器不支持语音朗读功能')
  }
}

const stopReading = () => {
  if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel()
    currentUtterance = null
  }
}

// 鼠标移动更新tooltip位置
const handleMouseMove = (e) => {
  if (hoverLocation.value) {
    tooltipPosition.value = { x: e.clientX, y: e.clientY }
  }
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
.app-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
}

.app-header {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 100;
  color: #fff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
}

.title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 1rem;
  opacity: 0.9;
  color: #ccc;
}

.map-container {
  width: 100%;
  height: 100%;
}

.search-container {
  position: absolute;
  top: 100px;
  left: 20px;
  z-index: 100;
}

.dynasty-filter {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
}

.legend {
  position: absolute;
  bottom: 100px;
  right: 20px;
  background: rgba(0, 0, 0, 0.7);
  padding: 15px;
  border-radius: 10px;
  color: #fff;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.legend-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.legend-item:last-child {
  margin-bottom: 0;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 8px;
}

.legend-dot.tang { background: #ff6b6b; }
.legend-dot.song { background: #4ecdc4; }
.legend-dot.yuan { background: #45b7d1; }
.legend-dot.ming { background: #96ceb4; }
.legend-dot.qing { background: #dfe6e9; }

.tooltip {
  position: fixed;
  background: rgba(0, 0, 0, 0.8);
  color: #fff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  pointer-events: none;
  z-index: 200;
  backdrop-filter: blur(5px);
}

@media (max-width: 768px) {
  .title {
    font-size: 1.8rem;
  }
  
  .subtitle {
    font-size: 0.8rem;
  }
  
  .search-container {
    top: 80px;
    left: 10px;
    right: 10px;
  }
  
  .legend {
    bottom: 80px;
    right: 10px;
    padding: 10px;
    font-size: 0.8rem;
  }
}
</style>
