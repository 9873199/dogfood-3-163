<template>
  <div class="dynasty-filter">
    <button
      v-for="dynasty in dynasties"
      :key="dynasty.value"
      :class="['dynasty-btn', { active: selectedDynasty === dynasty.value }]"
      @click="$emit('update:selected-dynasty', dynasty.value)"
    >
      {{ dynasty.label }}
    </button>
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
  { value: '唐', label: '唐' },
  { value: '宋', label: '宋' },
  { value: '元', label: '元' },
  { value: '明', label: '明' },
  { value: '清', label: '清' },
  { value: '晋', label: '晋' },
  { value: '汉', label: '汉' },
  { value: '春秋', label: '春秋' },
  { value: '南北朝', label: '南北朝' },
  { value: '现代', label: '现代' }
]
</script>

<style scoped>
.dynasty-filter {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 150;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 90%;
  padding: 10px;
  background: rgba(26, 26, 46, 0.8);
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.dynasty-btn {
  padding: 6px 14px;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 15px;
  color: var(--text-light);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}

.dynasty-btn:hover {
  background: rgba(139, 69, 19, 0.3);
  border-color: var(--secondary-color);
}

.dynasty-btn.active {
  background: var(--primary-color);
  border-color: var(--text-gold);
  color: var(--text-gold);
}
</style>
