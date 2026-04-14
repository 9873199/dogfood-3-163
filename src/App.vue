<template>
  <div id="app">
    <div id="scene-container" ref="sceneContainer"></div>
    <Header />
    <SearchPanel @select-location="handleSelectLocation" @search-results="handleSearchResults" />
    <InfoPanel 
      v-if="activeLocation" 
      :location="activeLocation" 
      :poems="filteredPoems" 
      :selected-dynasty="selectedDynasty"
      :is-search-mode="isSearchMode"
      @close="closePanel"
      @select-dynasty="selectDynasty"
      @play-audio="playAudio"
      @stop-effect="stopCurrentEffect"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import Header from './components/Header.vue'
import SearchPanel from './components/SearchPanel.vue'
import InfoPanel from './components/InfoPanel.vue'
import { initScene, addLocationMarkers, setEffectManager } from './utils/threeScene.js'
import { EffectManager } from './utils/EffectManager.js'
import poetryData from './data/poetry.json'

const sceneContainer = ref(null)
const activeLocation = ref(null)
const selectedDynasty = ref('all')
const searchResults = ref([])
const isSearchMode = ref(false)
let currentUtterance = null

const handleSelectLocation = (location) => {
  stopAudio()
  isSearchMode.value = false
  activeLocation.value = location
  triggerLocationEffect(location)
}

const handleSearchResults = (results) => {
  stopAudio()
  searchResults.value = results
  isSearchMode.value = true
  if (results.length > 0) {
    const firstPoem = results[0]
    const location = {
      id: firstPoem.locationId,
      name: firstPoem.location,
      position: firstPoem.coordinates,
      effectType: firstPoem.effectType
    }
    activeLocation.value = location
    triggerLocationEffect(location)
  }
}

const stopAudio = () => {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel()
  }
  currentUtterance = null
}

const filteredPoems = computed(() => {
  if (!activeLocation.value) return []
  
  let poems = isSearchMode.value 
    ? searchResults.value 
    : poetryData.filter(p => p.locationId === activeLocation.value.id)
  
  if (selectedDynasty.value !== 'all') {
    poems = poems.filter(p => p.dynasty === selectedDynasty.value)
  }
  return poems
})

const selectDynasty = (dynasty) => {
  selectedDynasty.value = dynasty
}

const stopCurrentEffect = () => {
  if (activeLocation.value) {
    window.effectManager.stopEffect(activeLocation.value.effectType)
  }
}

const closePanel = () => {
  stopAudio()
  stopCurrentEffect()
  activeLocation.value = null
  selectedDynasty.value = 'all'
}

const triggerLocationEffect = (location) => {
  if (location.effectType) {
    window.effectManager.playEffect(location.effectType, location.position)
  }
}

const playAudio = (text) => {
  if (speechSynthesis.speaking) {
    stopAudio()
    return
  }
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  utterance.rate = 0.8
  currentUtterance = utterance
  speechSynthesis.speak(utterance)
}

onMounted(() => {
  const scene = initScene(sceneContainer.value)
  window.effectManager = new EffectManager(scene)
  setEffectManager(window.effectManager)
  
  const locations = poetryData.reduce((acc, poem) => {
    if (!acc.find(l => l.id === poem.locationId)) {
      acc.push({
        id: poem.locationId,
        name: poem.location,
        position: poem.coordinates,
        effectType: poem.effectType
      })
    }
    return acc
  }, [])
  
  addLocationMarkers(locations, (location) => {
    activeLocation.value = location
    triggerLocationEffect(location)
  })
})

watch(activeLocation, (newLoc, oldLoc) => {
  if (oldLoc && oldLoc.id !== newLoc?.id) {
    window.effectManager.stopEffect(oldLoc.effectType)
  }
})
</script>
