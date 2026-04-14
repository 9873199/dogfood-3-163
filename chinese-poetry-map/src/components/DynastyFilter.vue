<template>
  <div class="dynasty-filter">
    <button 
      v-for="dynasty in dynasties" 
      :key="dynasty.value"
      class="filter-btn"
      :class="{ active: currentDynasty === dynasty.value, [dynasty.class]: true }"
      @click="selectDynasty(dynasty.value)"
    >
      {{ dynasty.label }}
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  currentDynasty: {
    type: String,
    default: 'all'
  }
})

const emit = defineEmits(['change'])

const dynasties = [
  { value: 'all', label: '全部', class: 'all' },
  { value: '唐', label: '唐朝', class: 'tang' },
  { value: '宋', label: '宋朝', class: 'song' },
  { value: '元', label: '元朝', class: 'yuan' },
  { value: '明', label: '明朝', class: 'ming' },
  { value: '清', label: '清朝', class: 'qing' }
]

const selectDynasty = (value) => {
  emit('change', value)
}
</script>

<style scoped>
.dynasty-filter {
  display: flex;
  gap: 12px;
  padding: 12px 20px;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 30px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.filter-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Microsoft YaHei', sans-serif;
}

.filter-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.filter-btn.active {
  font-weight: 600;
}

.filter-btn.active.all {
  background: linear-gradient(135deg, #667eea, #764ba2);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.filter-btn.active.tang {
  background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
}

.filter-btn.active.song {
  background: linear-gradient(135deg, #4ecdc4, #44a08d);
  box-shadow: 0 4px 15px rgba(78, 205, 196, 0.4);
}

.filter-btn.active.yuan {
  background: linear-gradient(135deg, #45b7d1, #3498db);
  box-shadow: 0 4px 15px rgba(69, 183, 209, 0.4);
}

.filter-btn.active.ming {
  background: linear-gradient(135deg, #96ceb4, #74b9a0);
  box-shadow: 0 4px 15px rgba(150, 206, 180, 0.4);
}

.filter-btn.active.qing {
  background: linear-gradient(135deg, #dfe6e9, #b2bec3);
  box-shadow: 0 4px 15px rgba(223, 230, 233, 0.4);
}

@media (max-width: 768px) {
  .dynasty-filter {
    gap: 8px;
    padding: 10px 15px;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .filter-btn {
    padding: 6px 12px;
    font-size: 0.8rem;
  }
}
</style>
