<template>
  <div class="search-bar">
    <div class="search-input-wrapper">
      <span class="search-icon">🔍</span>
      <input
        type="text"
        :value="searchQuery"
        @input="$emit('update:search-query', $event.target.value)"
        placeholder="搜索地点、诗人、诗名、诗句..."
        class="search-input"
      />
      <button 
        v-if="searchQuery"
        @click="$emit('update:search-query', '')"
        class="clear-btn"
      >
        ✕
      </button>
    </div>
    <div v-if="searchQuery && resultCount !== undefined" class="search-results">
      找到 {{ resultCount }} / {{ totalCount }} 首相关诗词
    </div>
  </div>
</template>

<script setup>
defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  resultCount: {
    type: Number,
    default: undefined
  },
  totalCount: {
    type: Number,
    default: 0
  }
})

defineEmits(['update:search-query'])
</script>

<style scoped>
.search-bar {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
  width: 90%;
  max-width: 500px;
}

.search-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--panel-bg);
  border: 1px solid var(--border-color);
  border-radius: 25px;
  padding: 10px 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.search-icon {
  font-size: 18px;
  margin-right: 10px;
  opacity: 0.7;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-light);
  font-size: 16px;
  font-family: inherit;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.clear-btn {
  background: transparent;
  border: none;
  color: var(--text-light);
  cursor: pointer;
  padding: 5px;
  opacity: 0.5;
  transition: opacity 0.3s;
}

.clear-btn:hover {
  opacity: 1;
}

.search-results {
  margin-top: 8px;
  text-align: center;
  font-size: 14px;
  color: var(--secondary-color);
  background: rgba(26, 26, 46, 0.8);
  padding: 6px 15px;
  border-radius: 15px;
}
</style>
