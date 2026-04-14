<template>
  <header class="header ui-overlay">
    <h1 class="title">
      <span class="icon">🏯</span>
      中国古诗词地图
    </h1>
    <p class="subtitle">3D交互式诗词文化体验</p>
    <div class="dynasties">
      <span class="dynasties-label">朝代：</span>
      <span class="dynasty-tag">唐</span>
      <span class="dynasty-tag">宋</span>
      <span class="dynasty-tag">元</span>
      <span class="dynasty-tag">明</span>
      <span class="dynasty-tag">清</span>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.header {
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  background: linear-gradient(135deg, rgba(20, 30, 50, 0.95), rgba(40, 50, 80, 0.9));
  padding: 15px 40px;
  border-radius: 12px;
  border: 1px solid rgba(255, 204, 0, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
}

.title {
  color: #ffcc00;
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 5px;
  text-shadow: 0 2px 8px rgba(255, 204, 0, 0.3);
  letter-spacing: 4px;
}

.icon {
  margin-right: 10px;
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.dynasties {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.dynasties-label {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

.dynasty-tag {
  padding: 4px 12px;
  background: linear-gradient(135deg, rgba(255, 204, 0, 0.2), rgba(255, 153, 0, 0.1));
  border: 1px solid rgba(255, 204, 0, 0.4);
  border-radius: 20px;
  color: #ffdd88;
  font-size: 12px;
  transition: all 0.3s;
}

.dynasty-tag:hover {
  background: rgba(255, 204, 0, 0.3);
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .header {
    width: 90%;
    padding: 12px 20px;
  }
  
  .title {
    font-size: 20px;
    letter-spacing: 2px;
  }
  
  .subtitle {
    font-size: 11px;
  }
  
  .dynasties {
    display: none;
  }
}
</style>
