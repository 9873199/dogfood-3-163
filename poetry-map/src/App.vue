<template>
  <div class="app-container">
    <ChinaMap 
      ref="mapRef"
      :poems="filteredPoems"
      :selected-location="selectedLocation"
      :highlight-locations="highlightLocations"
      @location-click="handleLocationClick"
    />
    
    <SearchBar 
      :search-query="searchQuery"
      :result-count="filteredPoems.length"
      :total-count="poemsData.length"
      @update:search-query="searchQuery = $event"
    />
    
    <DynastyFilter 
      :selected-dynasty="selectedDynasty"
      @update:selected-dynasty="selectedDynasty = $event"
    />
    
    <InfoPanel 
      v-if="selectedLocation"
      :location="selectedLocation"
      :poems="locationPoems"
      :is-playing="isPlaying"
      @close="closePanel"
      @play-poem="playPoem"
      @stop-play="stopPlay"
    />
    
    <TimeSlider 
      :selected-dynasty="selectedDynasty"
      @update:selected-dynasty="selectedDynasty = $event"
    />
    
    <div class="controls-hint">
      <p>🖱️ 拖拽旋转 | 滚轮缩放 | 点击地标查看诗词</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ChinaMap from './components/ChinaMap.vue'
import SearchBar from './components/SearchBar.vue'
import DynastyFilter from './components/DynastyFilter.vue'
import InfoPanel from './components/InfoPanel.vue'
import TimeSlider from './components/TimeSlider.vue'
import { poemsData } from './data/poemsExtended.js'

const mapRef = ref(null)
const searchQuery = ref('')
const selectedDynasty = ref('all')
const selectedLocation = ref(null)
const isPlaying = ref(false)
const currentUtterance = ref(null)

const highlightLocations = computed(() => {
  if (!searchQuery.value.trim()) return []
  const locations = new Set()
  filteredPoems.value.forEach(p => locations.add(p.location.name))
  return Array.from(locations)
})

const filteredPoems = computed(() => {
  let result = poemsData
  
  if (selectedDynasty.value !== 'all') {
    result = result.filter(p => p.dynasty === selectedDynasty.value)
  }
  
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.trim()
    const keywords = query.split(/\s+/).filter(k => k.length > 0)
    
    result = result.filter(p => {
      const searchText = [
        p.location.name,
        p.poet,
        p.poemTitle,
        p.famousLine,
        ...p.content,
        p.dynasty
      ].join(' ').toLowerCase()
      
      return keywords.every(keyword => {
        const lowerKeyword = keyword.toLowerCase()
        return searchText.includes(lowerKeyword) ||
               p.location.name.includes(keyword) ||
               p.poet.includes(keyword) ||
               p.poemTitle.includes(keyword) ||
               p.famousLine.includes(keyword) ||
               p.content.some(line => line.includes(keyword))
      })
    })
  }
  
  return result
})

const locationPoems = computed(() => {
  if (!selectedLocation.value) return []
  return filteredPoems.value.filter(p => p.location.name === selectedLocation.value)
})

const handleLocationClick = (locationName) => {
  if (selectedLocation.value === locationName) {
    selectedLocation.value = null
  } else {
    selectedLocation.value = locationName
  }
}

const closePanel = () => {
  selectedLocation.value = null
  stopPlay()
}

const playPoem = (poem) => {
  if (!('speechSynthesis' in window)) {
    alert('您的浏览器不支持语音朗读功能')
    return
  }
  
  stopPlay()
  
  const text = `${poem.poemTitle}，${poem.poet}。${poem.content.join('')}`
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  utterance.rate = 0.8
  utterance.pitch = 1
  
  utterance.onend = () => {
    isPlaying.value = false
  }
  
  currentUtterance.value = utterance
  isPlaying.value = true
  window.speechSynthesis.speak(utterance)
}

const stopPlay = () => {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
  isPlaying.value = false
  currentUtterance.value = null
}

onMounted(() => {
  return () => {
    stopPlay()
  }
})
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.controls-hint {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(26, 26, 46, 0.8);
  padding: 10px 20px;
  border-radius: 20px;
  border: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--secondary-color);
  pointer-events: none;
  z-index: 100;
}

.controls-hint p {
  margin: 0;
}
</style>
