<template>
  <div class="time-slider">
    <div class="slider-track">
      <div 
        v-for="(dynasty, index) in dynasties" 
        :key="dynasty.value"
        :class="['dynasty-marker', { active: selectedDynasty === dynasty.value }]"
        :style="{ left: `${(index / (dynasties.length - 1)) * 100}%` }"
        @click="$emit('update:selected-dynasty', dynasty.value)"
      >
        <div class="marker-dot"></div>
        <span class="marker-label">{{ dynasty.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  selectedDynasty: {
    type: String,
    default: 'all'
  }
})

defineEmits(['update:selected-dynasty'])

const dynasties = [
  { value: 'all', label: '全部' },
  { value: '春秋', label: '春秋' },
  { value: '汉', label: '汉' },
  { value: '晋', label: '晋' },
  { value: '南北朝', label: '南北朝' },
  { value: '唐', label: '唐' },
  { value: '宋', label: '宋' },
  { value: '元', label: '元' },
  { value: '明', label: '明' },
  { value: '清', label: '清' },
  { value: '现代', label: '现代' }
]
</script>

<style scoped>
.time-slider {
  position: fixed;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  max-width: 800px;
  z-index: 150;
  padding: 15px 20px;
  background: rgba(26, 26, 46, 0.9);
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
}

.slider-track {
  position: relative;
  height: 40px;
  margin: 0 30px;
}

.slider-track::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--border-color);
  transform: translateY(-50%);
}

.dynasty-marker {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s;
}

.marker-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--secondary-color);
  border: 2px solid var(--border-color);
  transition: all 0.3s;
}

.marker-label {
  position: absolute;
  top: 20px;
  font-size: 12px;
  color: var(--text-light);
  white-space: nowrap;
  opacity: 0.7;
  transition: all 0.3s;
}

.dynasty-marker:hover .marker-dot {
  transform: scale(1.3);
  background: var(--text-gold);
}

.dynasty-marker:hover .marker-label {
  opacity: 1;
  color: var(--text-gold);
}

.dynasty-marker.active .marker-dot {
  background: var(--text-gold);
  border-color: var(--text-gold);
  transform: scale(1.5);
  box-shadow: 0 0 10px var(--text-gold);
}

.dynasty-marker.active .marker-label {
  opacity: 1;
  color: var(--text-gold);
  font-weight: bold;
}

@media (max-width: 768px) {
  .time-slider {
    width: 95%;
    padding: 10px;
  }
  
  .slider-track {
    margin: 0 15px;
  }
  
  .marker-label {
    font-size: 10px;
  }
}
</style>
