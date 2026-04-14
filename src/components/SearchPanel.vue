<template>
  <div class="search-panel ui-overlay">
    <div class="search-box">
      <span class="search-icon">🔍</span>
      <input 
        type="text" 
        v-model="searchQuery" 
        placeholder="搜索地点、诗人、诗词名..."
        @input="handleSearch"
      >
      <button v-if="searchQuery" class="clear-btn" @click="clearSearch">×</button>
    </div>

    <div v-if="results.length > 0" class="search-results">
      <div class="result-category">
        <h4>📍 地点</h4>
        <div 
          v-for="loc in uniqueLocations" 
          :key="loc.id"
          class="result-item"
          @click="selectLocation(loc)"
        >
          <span class="result-name">{{ loc.name }}</span>
          <span class="result-count">{{ getPoemCount(loc.id) }} 首诗词</span>
        </div>
      </div>

      <div class="result-category">
        <h4>👤 诗人</h4>
        <div 
          v-for="poet in uniquePoets" 
          :key="poet"
          class="result-item"
        >
          <span class="result-name">{{ poet }}</span>
        </div>
      </div>

      <div class="result-category">
        <h4>📜 诗词</h4>
        <div 
          v-for="poem in poemResults" 
          :key="poem.id"
          class="result-item poem-item"
          @click="gotoPoemLocation(poem)"
        >
          <div>
            <div class="poem-result-title">{{ poem.poemTitle }}</div>
            <div class="poem-result-meta">{{ poem.poet }} · {{ poem.location }}</div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="searchQuery && results.length === 0" class="no-results">
      未找到相关结果
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import poetryData from '../data/poetry.json'

const emit = defineEmits(['select-location', 'search-results'])

const searchQuery = ref('')
const results = ref([])

const handleSearch = () => {
  if (!searchQuery.value.trim()) {
    results.value = []
    return
  }

  const query = searchQuery.value
  results.value = poetryData.filter(poem => 
    poem.location.includes(query) ||
    poem.poet.includes(query) ||
    poem.poemTitle.includes(query) ||
    poem.famousLine.includes(query)
  )
  
  if (results.value.length > 0) {
    emit('search-results', results.value)
  }
}

const clearSearch = () => {
  searchQuery.value = ''
  results.value = []
}

const uniqueLocations = computed(() => {
  const seen = new Set()
  return results.value
    .filter(p => {
      if (seen.has(p.locationId)) return false
      seen.add(p.locationId)
      return true
    })
    .map(p => ({
      id: p.locationId,
      name: p.location,
      position: p.coordinates
    }))
})

const uniquePoets = computed(() => {
  const seen = new Set()
  return results.value
    .filter(p => {
      if (seen.has(p.poet)) return false
      seen.add(p.poet)
      return true
    })
    .map(p => p.poet)
})

const poemResults = computed(() => {
  return results.value.slice(0, 10)
})

const getPoemCount = (locationId) => {
  return poetryData.filter(p => p.locationId === locationId).length
}

const selectLocation = (location) => {
  clearSearch()
  const locWithEffect = poetryData.find(p => p.locationId === location.id)
  if (locWithEffect) {
    location.effectType = locWithEffect.effectType
  }
  emit('select-location', location)
}

const gotoPoemLocation = (poem) => {
  clearSearch()
  emit('select-location', {
    id: poem.locationId,
    name: poem.location,
    position: poem.coordinates,
    effectType: poem.effectType
  })
}
</script>

<style scoped>
.search-panel {
  top: 120px;
  left: 30px;
  width: 360px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, rgba(20, 30, 50, 0.95), rgba(40, 50, 80, 0.9));
  border-radius: 12px;
  padding: 4px 4px 4px 16px;
  border: 1px solid rgba(255, 204, 0, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
}

.search-icon {
  font-size: 18px;
  margin-right: 10px;
  opacity: 0.7;
}

.search-box input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 14px;
  padding: 12px 8px;
}

.search-box input::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.clear-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.6);
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.clear-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.search-results {
  margin-top: 12px;
  background: linear-gradient(135deg, rgba(20, 30, 50, 0.95), rgba(40, 50, 80, 0.9));
  border-radius: 12px;
  border: 1px solid rgba(255, 204, 0, 0.15);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  max-height: 500px;
  overflow-y: auto;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.search-results::-webkit-scrollbar {
  width: 4px;
}

.search-results::-webkit-scrollbar-thumb {
  background: rgba(255, 204, 0, 0.3);
  border-radius: 2px;
}

.result-category {
  padding: 8px 0;
}

.result-category h4 {
  color: rgba(255, 204, 0, 0.7);
  font-size: 12px;
  padding: 8px 16px;
  font-weight: 500;
  letter-spacing: 1px;
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.result-item:hover {
  background: rgba(255, 204, 0, 0.1);
}

.result-name {
  color: #fff;
  font-size: 14px;
}

.result-count {
  color: rgba(255, 204, 0, 0.6);
  font-size: 12px;
  background: rgba(255, 204, 0, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.poem-item {
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.poem-result-title {
  color: #ffdd88;
  font-size: 14px;
  font-weight: 500;
}

.poem-result-meta {
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
}

.no-results {
  margin-top: 12px;
  padding: 24px;
  text-align: center;
  color: rgba(255, 255, 255, 0.4);
  font-size: 14px;
  background: linear-gradient(135deg, rgba(20, 30, 50, 0.95), rgba(40, 50, 80, 0.9));
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

@media (max-width: 768px) {
  .search-panel {
    width: calc(100% - 40px);
    left: 20px;
    right: 20px;
  }
}
</style>
