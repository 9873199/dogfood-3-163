<template>
  <div class="info-panel ui-overlay">
    <div class="panel-header">
      <h2>
        <span class="location-icon">{{ isSearchMode ? '�' : '�📍' }}</span>
        {{ isSearchMode ? '搜索结果' : location.name }}
      </h2>
      <div class="header-buttons">
        <button class="effect-btn" @click="$emit('stop-effect')" title="关闭特效">✨</button>
        <button class="close-btn" @click="$emit('close')">×</button>
      </div>
    </div>

    <div class="dynasty-filters">
      <button 
        v-for="dynasty in dynasties" 
        :key="dynasty"
        :class="{ active: selectedDynasty === dynasty }"
        @click="$emit('select-dynasty', dynasty)"
      >
        {{ dynasty === 'all' ? '全部' : dynasty }}朝
      </button>
    </div>

    <div class="poems-list">
      <div v-if="poems.length === 0" class="empty-state">
        该朝代暂无诗词记录
      </div>

      <div v-for="poem in poems" :key="poem.id" class="poem-card">
        <div class="poem-header">
          <div class="poet-info">
            <div class="poet-avatar">{{ poem.poet.charAt(0) }}</div>
            <div>
              <div class="poet-name">{{ poem.poet }}</div>
              <div class="poem-dynasty">{{ poem.dynasty }}代</div>
            </div>
          </div>
          <button class="audio-btn" @click="$emit('play-audio', poem.fullText)">
            🔊
          </button>
        </div>

        <h3 class="poem-title">{{ poem.poemTitle }}</h3>
        
        <blockquote class="famous-line">
          "{{ poem.famousLine }}"
        </blockquote>

        <details class="full-poem">
          <summary>查看全诗</summary>
          <div class="poem-content">
            <p v-for="(line, index) in poem.fullText.split('\n')" :key="index">
              {{ line }}
            </p>
          </div>
        </details>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  location: Object,
  poems: Array,
  selectedDynasty: String,
  isSearchMode: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'select-dynasty', 'play-audio', 'stop-effect'])

const dynasties = ['all', '唐', '宋', '元', '明', '清']
</script>

<style scoped>
.info-panel {
  top: 50%;
  right: 30px;
  transform: translateY(-50%);
  width: 420px;
  max-height: 85vh;
  background: linear-gradient(135deg, rgba(20, 30, 50, 0.98), rgba(30, 45, 70, 0.95));
  border-radius: 16px;
  border: 1px solid rgba(255, 204, 0, 0.25);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(20px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slideIn 0.4s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-50%) translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
  }
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 204, 0, 0.15);
  background: linear-gradient(135deg, rgba(255, 204, 0, 0.08), transparent);
}

.panel-header h2 {
  color: #ffcc00;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 2px;
}

.location-icon {
  margin-right: 8px;
}

.header-buttons {
  display: flex;
  gap: 8px;
}

.effect-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(100, 200, 255, 0.2);
  color: #88ddff;
  border-radius: 50%;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.effect-btn:hover {
  background: rgba(100, 200, 255, 0.4);
  transform: scale(1.1);
}

.close-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255, 100, 100, 0.2);
  color: #ff8888;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: rgba(255, 100, 100, 0.4);
  transform: rotate(90deg);
}

.dynasty-filters {
  display: flex;
  gap: 8px;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-wrap: wrap;
}

.dynasty-filters button {
  padding: 6px 14px;
  border: 1px solid rgba(255, 204, 0, 0.3);
  background: transparent;
  color: #ccaa66;
  border-radius: 20px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.dynasty-filters button:hover {
  background: rgba(255, 204, 0, 0.1);
}

.dynasty-filters button.active {
  background: linear-gradient(135deg, rgba(255, 204, 0, 0.4), rgba(255, 153, 0, 0.2));
  color: #fff;
  border-color: #ffcc00;
}

.poems-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px 24px;
}

.poems-list::-webkit-scrollbar {
  width: 6px;
}

.poems-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

.poems-list::-webkit-scrollbar-thumb {
  background: rgba(255, 204, 0, 0.3);
  border-radius: 3px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 14px;
}

.poem-card {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s;
}

.poem-card:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 204, 0, 0.15);
  transform: translateY(-2px);
}

.poem-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.poet-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.poet-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffcc00, #ff9900);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a1a1a;
  font-weight: 700;
  font-size: 16px;
}

.poet-name {
  color: #fff;
  font-size: 15px;
  font-weight: 600;
}

.poem-dynasty {
  color: rgba(255, 204, 0, 0.7);
  font-size: 12px;
}

.audio-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(100, 200, 255, 0.2);
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.audio-btn:hover {
  background: rgba(100, 200, 255, 0.4);
  transform: scale(1.1);
}

.poem-title {
  color: #ffdd88;
  font-size: 17px;
  margin-bottom: 12px;
  font-weight: 600;
}

.famous-line {
  color: #aaddff;
  font-size: 15px;
  font-style: italic;
  padding: 12px 16px;
  background: rgba(100, 150, 255, 0.1);
  border-left: 3px solid #6699ff;
  border-radius: 0 8px 8px 0;
  margin: 0 0 12px 0;
  line-height: 1.6;
}

.full-poem summary {
  color: rgba(255, 204, 0, 0.6);
  cursor: pointer;
  font-size: 13px;
  padding: 8px 0;
  list-style: none;
}

.full-poem summary::-webkit-details-marker {
  display: none;
}

.full-poem summary:hover {
  color: #ffcc00;
}

.poem-content {
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  margin-top: 8px;
}

.poem-content p {
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  line-height: 2;
  font-size: 14px;
  letter-spacing: 2px;
}

@media (max-width: 768px) {
  .info-panel {
    width: calc(100% - 40px);
    right: 20px;
    left: 20px;
    max-height: 70vh;
  }
}
</style>
