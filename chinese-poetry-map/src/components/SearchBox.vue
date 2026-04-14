<template>
  <div class="search-box">
    <div class="search-input-wrapper">
      <input 
        v-model="searchQuery"
        type="text"
        placeholder="搜索地点、诗人、诗名..."
        class="search-input"
        @focus="isFocused = true"
        @blur="handleBlur"
        @keydown.enter="handleEnter"
      />
      <span class="search-icon">🔍</span>
      <button v-if="searchQuery" class="clear-btn" @click="clearSearch">
        <span>×</span>
      </button>
    </div>
    
    <!-- 搜索结果下拉框 -->
    <div v-if="showResults" class="search-results">
      <!-- 地点结果 -->
      <div v-if="locationResults.length > 0" class="result-section">
        <h4 class="result-title">地点</h4>
        <div 
          v-for="result in locationResults" 
          :key="result.id"
          class="result-item"
          @click="selectResult(result, 'location')"
        >
          <span class="result-icon">📍</span>
          <div class="result-info">
            <span class="result-name" v-html="highlightMatch(result.name)"></span>
            <span class="result-count">{{ result.poemCount }}首诗词</span>
          </div>
        </div>
      </div>
      
      <!-- 诗人结果 -->
      <div v-if="poetResults.length > 0" class="result-section">
        <h4 class="result-title">诗人</h4>
        <div 
          v-for="result in poetResults" 
          :key="result.name"
          class="result-item"
          @click="selectResult(result, 'poet')"
        >
          <span class="result-icon">👤</span>
          <div class="result-info">
            <span class="result-name" v-html="highlightMatch(result.name)"></span>
            <span class="result-dynasty" :class="getDynastyClass(result.dynasty)">
              {{ result.dynasty }}
            </span>
          </div>
        </div>
      </div>
      
      <!-- 诗词结果 -->
      <div v-if="poemResults.length > 0" class="result-section">
        <h4 class="result-title">诗词</h4>
        <div 
          v-for="result in poemResults" 
          :key="result.id"
          class="result-item"
          @click="selectResult(result, 'poem')"
        >
          <span class="result-icon">📜</span>
          <div class="result-info">
            <span class="result-name" v-html="highlightMatch(result.title)"></span>
            <span class="result-meta">
              {{ result.poet }} · {{ result.location }}
            </span>
          </div>
        </div>
      </div>
      
      <!-- 无结果 -->
      <div v-if="noResults" class="no-results">
        <p>未找到相关结果</p>
        <p class="no-results-tip">试试搜索：庐山、李白、静夜思...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  poems: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['select-location'])

const searchQuery = ref('')
const isFocused = ref(false)

// 提取诗人和地点数据
const poets = computed(() => {
  const poetMap = new Map()
  props.poems.forEach(poem => {
    if (!poetMap.has(poem.poet)) {
      poetMap.set(poem.poet, {
        name: poem.poet,
        dynasty: poem.dynasty,
        locations: new Set()
      })
    }
    poetMap.get(poem.poet).locations.add(poem.location)
  })
  return Array.from(poetMap.values())
})

const locations = computed(() => {
  const locationMap = new Map()
  props.poems.forEach(poem => {
    if (!locationMap.has(poem.location)) {
      locationMap.set(poem.location, {
        id: poem.locationId || poem.location,
        name: poem.location,
        poemCount: 0,
        coordinates: poem.coordinates
      })
    }
    locationMap.get(poem.location).poemCount++
  })
  return Array.from(locationMap.values())
})

// 搜索结果
const locationResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  const query = searchQuery.value.toLowerCase()
  return locations.value
    .filter(loc => loc.name.toLowerCase().includes(query))
    .slice(0, 5)
})

const poetResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  const query = searchQuery.value.toLowerCase()
  return poets.value
    .filter(poet => poet.name.toLowerCase().includes(query))
    .slice(0, 5)
})

const poemResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  const query = searchQuery.value.toLowerCase()
  return props.poems
    .filter(poem => 
      poem.title.toLowerCase().includes(query) ||
      poem.famousLine.toLowerCase().includes(query)
    )
    .slice(0, 5)
})

const showResults = computed(() => {
  return isFocused.value && searchQuery.value.trim().length > 0
})

const noResults = computed(() => {
  return searchQuery.value.trim().length > 0 &&
    locationResults.value.length === 0 &&
    poetResults.value.length === 0 &&
    poemResults.value.length === 0
})

// 高亮匹配文本
const highlightMatch = (text) => {
  if (!searchQuery.value.trim()) return text
  const query = searchQuery.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`(${query})`, 'gi')
  return text.replace(regex, '<mark>$1</mark>')
}

// 获取朝代样式
const getDynastyClass = (dynasty) => {
  const classMap = {
    '唐': 'tang',
    '宋': 'song',
    '元': 'yuan',
    '明': 'ming',
    '清': 'qing'
  }
  return classMap[dynasty] || ''
}

// 选择结果
const selectResult = (result, type) => {
  if (type === 'location') {
    emit('select-location', { type: 'location', id: result.id, name: result.name })
  } else if (type === 'poet') {
    // 找到该诗人的一个地点
    const poetPoems = props.poems.filter(p => p.poet === result.name)
    if (poetPoems.length > 0) {
      emit('select-location', { 
        type: 'poem', 
        id: poetPoems[0].id,
        location: poetPoems[0].location 
      })
    }
  } else if (type === 'poem') {
    emit('select-location', { 
      type: 'poem', 
      id: result.id,
      location: result.location 
    })
  }
  searchQuery.value = ''
  isFocused.value = false
}

// 清空搜索
const clearSearch = () => {
  searchQuery.value = ''
}

// 处理回车
const handleEnter = () => {
  if (locationResults.value.length > 0) {
    selectResult(locationResults.value[0], 'location')
  } else if (poetResults.value.length > 0) {
    selectResult(poetResults.value[0], 'poet')
  } else if (poemResults.value.length > 0) {
    selectResult(poemResults.value[0], 'poem')
  }
}

// 处理失焦
const handleBlur = () => {
  setTimeout(() => {
    isFocused.value = false
  }, 200)
}
</script>

<style scoped>
.search-box {
  position: relative;
  width: 300px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 40px;
  border: none;
  border-radius: 25px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 0.95rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  font-family: 'Microsoft YaHei', sans-serif;
}

.search-input::placeholder {
  color: #888;
}

.search-input:focus {
  outline: none;
  border-color: rgba(255, 215, 0, 0.5);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.2);
}

.search-icon {
  position: absolute;
  left: 14px;
  font-size: 1rem;
  opacity: 0.7;
}

.clear-btn {
  position: absolute;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.search-results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 8px;
  background: rgba(20, 20, 40, 0.98);
  border-radius: 12px;
  padding: 12px 0;
  max-height: 400px;
  overflow-y: auto;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.result-section {
  margin-bottom: 12px;
}

.result-section:last-child {
  margin-bottom: 0;
}

.result-title {
  font-size: 0.75rem;
  color: #888;
  padding: 0 16px 8px;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.result-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.result-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.result-icon {
  font-size: 1.2rem;
  opacity: 0.8;
}

.result-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.result-name {
  color: #fff;
  font-size: 0.9rem;
}

.result-name :deep(mark) {
  background: rgba(255, 215, 0, 0.3);
  color: #ffd700;
  padding: 0 2px;
  border-radius: 2px;
}

.result-count,
.result-meta {
  font-size: 0.75rem;
  color: #888;
}

.result-dynasty {
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
  width: fit-content;
}

.result-dynasty.tang { background: rgba(255, 107, 107, 0.2); color: #ff6b6b; }
.result-dynasty.song { background: rgba(78, 205, 196, 0.2); color: #4ecdc4; }
.result-dynasty.yuan { background: rgba(69, 183, 209, 0.2); color: #45b7d1; }
.result-dynasty.ming { background: rgba(150, 206, 180, 0.2); color: #96ceb4; }
.result-dynasty.qing { background: rgba(223, 230, 233, 0.2); color: #dfe6e9; }

.no-results {
  text-align: center;
  padding: 30px 20px;
  color: #666;
}

.no-results p {
  margin: 0;
}

.no-results-tip {
  font-size: 0.8rem;
  margin-top: 8px;
  color: #888;
}

@media (max-width: 768px) {
  .search-box {
    width: 100%;
  }
  
  .search-input {
    font-size: 0.9rem;
    padding: 10px 35px 10px 35px;
  }
  
  .search-results {
    max-height: 300px;
  }
}
</style>
