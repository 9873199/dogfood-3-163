<template>
  <transition name="slide">
    <div class="info-panel" v-if="location">
      <div class="panel-header">
        <h2 class="location-title">{{ location }}</h2>
        <button class="close-btn" @click="$emit('close')">
          <span>✕</span>
        </button>
      </div>
      
      <div class="panel-content">
        <div class="poems-list">
          <div 
            v-for="poem in poems" 
            :key="poem.id" 
            class="poem-card"
          >
            <div class="poem-header">
              <span class="dynasty-tag">{{ poem.dynasty }}</span>
              <h3 class="poem-title">{{ poem.poemTitle }}</h3>
            </div>
            
            <p class="poet-name">
              <span class="poet-avatar">{{ getPoetInitial(poem.poet) }}</span>
              {{ poem.poet }}
            </p>
            
            <div class="poem-content">
              <p 
                v-for="(line, index) in poem.content" 
                :key="index"
                class="poem-line"
              >
                {{ line }}
              </p>
            </div>
            
            <div class="famous-line">
              <span class="quote-icon">"</span>
              {{ poem.famousLine }}
              <span class="quote-icon">"</span>
            </div>
            
            <div class="poem-actions">
              <button 
                class="play-btn"
                :class="{ playing: isPlaying }"
                @click="handlePlay(poem)"
              >
                <span v-if="!isPlaying">🔊 朗读</span>
                <span v-else>⏹️ 停止</span>
              </button>
            </div>
          </div>
        </div>
        
        <div v-if="poems.length === 0" class="no-poems">
          <p>该地点暂无诗词</p>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
const props = defineProps({
  location: {
    type: String,
    default: null
  },
  poems: {
    type: Array,
    default: () => []
  },
  isPlaying: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'play-poem', 'stop-play'])

const getPoetInitial = (name) => {
  return name.charAt(0)
}

const handlePlay = (poem) => {
  if (props.isPlaying) {
    emit('stop-play')
  } else {
    emit('play-poem', poem)
  }
}
</script>

<style scoped>
.info-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: 400px;
  max-width: 90vw;
  height: 100vh;
  background: var(--panel-bg);
  border-left: 1px solid var(--border-color);
  z-index: 300;
  display: flex;
  flex-direction: column;
  box-shadow: -5px 0 30px rgba(0, 0, 0, 0.5);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid var(--border-color);
  background: rgba(139, 69, 19, 0.2);
}

.location-title {
  font-size: 24px;
  color: var(--text-gold);
  margin: 0;
  font-weight: 500;
}

.close-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-light);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.close-btn:hover {
  background: var(--accent-red);
  border-color: var(--accent-red);
}

.panel-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.poems-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.poem-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s;
}

.poem-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: var(--secondary-color);
}

.poem-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.dynasty-tag {
  background: var(--primary-color);
  color: var(--text-gold);
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.poem-title {
  font-size: 18px;
  color: var(--text-light);
  margin: 0;
  font-weight: 500;
}

.poet-name {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--secondary-color);
  margin: 10px 0;
  font-size: 14px;
}

.poet-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary-color);
  color: var(--text-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

.poem-content {
  margin: 15px 0;
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
}

.poem-line {
  margin: 5px 0;
  line-height: 1.8;
  color: var(--text-light);
  font-size: 15px;
}

.famous-line {
  color: var(--text-gold);
  font-size: 16px;
  font-style: italic;
  padding: 10px;
  border-left: 3px solid var(--text-gold);
  background: rgba(255, 215, 0, 0.1);
  margin: 10px 0;
}

.quote-icon {
  font-size: 20px;
  opacity: 0.5;
}

.poem-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.play-btn {
  padding: 8px 16px;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 20px;
  color: var(--text-light);
  cursor: pointer;
  transition: all 0.3s;
  font-family: inherit;
}

.play-btn:hover {
  background: var(--primary-color);
  border-color: var(--text-gold);
}

.play-btn.playing {
  background: var(--accent-red);
  border-color: var(--accent-red);
}

.no-poems {
  text-align: center;
  padding: 40px;
  color: var(--secondary-color);
}

@media (max-width: 600px) {
  .info-panel {
    width: 100%;
    max-width: 100%;
  }
}
</style>
