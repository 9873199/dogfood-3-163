<template>
  <div class="info-panel" :class="{ 'mobile': isMobile }">
    <!-- 关闭按钮 -->
    <button class="close-btn" @click="$emit('close')">
      <span>×</span>
    </button>
    
    <!-- 地点标题 -->
    <div class="location-header">
      <h2 class="location-name">{{ location.name }}</h2>
      <p class="location-desc">{{ locationDescription }}</p>
    </div>
    
    <!-- 相关诗人 -->
    <div class="poets-section" v-if="poets.length > 0">
      <h3 class="section-title">相关诗人</h3>
      <div class="poets-list">
        <div 
          v-for="poet in poets" 
          :key="poet.name"
          class="poet-item"
          :class="{ active: selectedPoet === poet.name }"
          @click="selectPoet(poet.name)"
        >
          <div class="poet-avatar">{{ poet.name[0] }}</div>
          <div class="poet-info">
            <span class="poet-name">{{ poet.name }}</span>
            <span class="poet-dynasty">{{ poet.dynasty }}</span>
          </div>
          <span class="poem-count">{{ poet.poemCount }}首</span>
        </div>
      </div>
    </div>
    
    <!-- 诗词列表 -->
    <div class="poems-section">
      <h3 class="section-title">
        诗词作品
        <span class="poem-total">({{ filteredPoems.length }}首)</span>
      </h3>
      
      <div class="poems-list" ref="poemsList">
        <div 
          v-for="poem in filteredPoems" 
          :key="poem.id"
          class="poem-card"
          :class="{ expanded: expandedPoem === poem.id }"
        >
          <div class="poem-header" @click="togglePoem(poem.id)">
            <div class="poem-title-row">
              <h4 class="poem-title">{{ poem.title }}</h4>
              <span class="poem-dynasty-tag" :class="getDynastyClass(poem.dynasty)">
                {{ poem.dynasty }}
              </span>
            </div>
            <div class="poem-author">
              <span class="author-name">{{ poem.poet }}</span>
            </div>
          </div>
          
          <div class="poem-content" v-show="expandedPoem === poem.id">
            <p class="famous-line">{{ poem.famousLine }}</p>
            <div class="full-content">
              <p v-for="(line, index) in formatContent(poem.content)" :key="index">
                {{ line }}
              </p>
            </div>
            <button class="read-btn" @click.stop="$emit('read-poem', poem)">
              <span class="read-icon">🔊</span>
              朗读诗词
            </button>
          </div>
        </div>
      </div>
      
      <!-- 空状态 -->
      <div v-if="filteredPoems.length === 0" class="empty-state">
        <p>该朝代暂无诗词作品</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  location: {
    type: Object,
    required: true
  },
  poems: {
    type: Array,
    default: () => []
  },
  dynastyFilter: {
    type: String,
    default: 'all'
  }
})

const emit = defineEmits(['close', 'dynasty-change', 'read-poem'])

const expandedPoem = ref(null)
const selectedPoet = ref(null)
const isMobile = ref(false)

// 地点描述
const locationDescription = computed(() => {
  const descriptions = {
    '庐山': '匡庐奇秀甲天下，李白笔下的银河落九天',
    '黄鹤楼': '天下江山第一楼，崔颢题诗在上头',
    '长安': '十三朝古都，诗词中的繁华盛世',
    '西湖': '欲把西湖比西子，淡妆浓抹总相宜',
    '泰山': '五岳独尊，会当凌绝顶，一览众山小',
    '赤壁': '大江东去，浪淘尽，千古风流人物',
    '姑苏': '姑苏城外寒山寺，夜半钟声到客船',
    '巴山': '巴山夜雨涨秋池，何当共剪西窗烛',
    '庐山瀑布': '飞流直下三千尺，疑是银河落九天',
    '阳关': '西出阳关无故人，丝绸之路的重要关隘',
    '玉门关': '春风不度玉门关，边塞诗的重要地标',
    '白帝城': '朝辞白帝彩云间，千里江陵一日还',
    '洞庭湖': '气蒸云梦泽，波撼岳阳城',
    '滕王阁': '落霞与孤鹜齐飞，秋水共长天一色',
    '鹳雀楼': '欲穷千里目，更上一层楼'
  }
  return descriptions[props.location.name] || `${props.location.name} - 千年诗词文化圣地`
})

// 提取诗人列表
const poets = computed(() => {
  const poetMap = new Map()
  
  props.poems.forEach(poem => {
    if (poetMap.has(poem.poet)) {
      const poet = poetMap.get(poem.poet)
      poet.poemCount++
      if (!poet.dynasties.includes(poem.dynasty)) {
        poet.dynasties.push(poem.dynasty)
      }
    } else {
      poetMap.set(poem.poet, {
        name: poem.poet,
        dynasty: poem.dynasty,
        poemCount: 1,
        dynasties: [poem.dynasty]
      })
    }
  })
  
  return Array.from(poetMap.values()).sort((a, b) => b.poemCount - a.poemCount)
})

// 筛选后的诗词
const filteredPoems = computed(() => {
  let result = props.poems
  
  // 按诗人筛选
  if (selectedPoet.value) {
    result = result.filter(poem => poem.poet === selectedPoet.value)
  }
  
  return result
})

// 格式化诗词内容
const formatContent = (content) => {
  if (!content) return []
  return content.split(/[，。！？；]/).filter(line => line.trim())
}

// 获取朝代样式类
const getDynastyClass = (dynasty) => {
  const classMap = {
    '唐': 'tang',
    '宋': 'song',
    '元': 'yuan',
    '明': 'ming',
    '清': 'qing'
  }
  return classMap[dynasty] || ''
}

// 选择诗人
const selectPoet = (poetName) => {
  selectedPoet.value = selectedPoet.value === poetName ? null : poetName
}

// 展开/收起诗词
const togglePoem = (poemId) => {
  expandedPoem.value = expandedPoem.value === poemId ? null : poemId
}

// 检查是否为移动设备
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style scoped>
.info-panel {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 400px;
  max-height: 80vh;
  background: rgba(20, 20, 40, 0.95);
  border-radius: 16px;
  padding: 24px;
  color: #fff;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  z-index: 150;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
}

.location-header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.location-name {
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.location-desc {
  font-size: 0.9rem;
  color: #aaa;
  line-height: 1.5;
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: #ddd;
  display: flex;
  align-items: center;
  gap: 8px;
}

.poem-total {
  font-size: 0.8rem;
  color: #888;
  font-weight: normal;
}

.poets-section {
  margin-bottom: 20px;
}

.poets-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.poet-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.poet-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.poet-item.active {
  background: rgba(255, 215, 0, 0.2);
  border-color: rgba(255, 215, 0, 0.5);
}

.poet-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
}

.poet-info {
  display: flex;
  flex-direction: column;
}

.poet-name {
  font-size: 0.85rem;
  font-weight: 500;
}

.poet-dynasty {
  font-size: 0.7rem;
  color: #888;
}

.poem-count {
  font-size: 0.75rem;
  color: #666;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 6px;
  border-radius: 10px;
}

.poems-section {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.poems-list {
  flex: 1;
  overflow-y: auto;
  padding-right: 8px;
}

.poems-list::-webkit-scrollbar {
  width: 4px;
}

.poems-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 2px;
}

.poems-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
}

.poem-card {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.poem-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.1);
}

.poem-card.expanded {
  background: rgba(255, 255, 255, 0.08);
}

.poem-header {
  padding: 16px;
  cursor: pointer;
}

.poem-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.poem-title {
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
}

.poem-dynasty-tag {
  font-size: 0.7rem;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: 500;
}

.poem-dynasty-tag.tang { background: rgba(255, 107, 107, 0.3); color: #ff6b6b; }
.poem-dynasty-tag.song { background: rgba(78, 205, 196, 0.3); color: #4ecdc4; }
.poem-dynasty-tag.yuan { background: rgba(69, 183, 209, 0.3); color: #45b7d1; }
.poem-dynasty-tag.ming { background: rgba(150, 206, 180, 0.3); color: #96ceb4; }
.poem-dynasty-tag.qing { background: rgba(223, 230, 233, 0.3); color: #dfe6e9; }

.poem-author {
  font-size: 0.85rem;
  color: #888;
}

.poem-content {
  padding: 0 16px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.famous-line {
  font-size: 1rem;
  color: #ffd700;
  font-style: italic;
  margin: 12px 0;
  padding: 12px;
  background: rgba(255, 215, 0, 0.05);
  border-left: 3px solid #ffd700;
  border-radius: 0 8px 8px 0;
}

.full-content {
  font-size: 0.9rem;
  line-height: 1.8;
  color: #ccc;
  margin-bottom: 16px;
}

.full-content p {
  margin-bottom: 4px;
}

.read-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.read-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.read-icon {
  font-size: 1rem;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #666;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .info-panel {
    right: 0;
    left: 0;
    bottom: 0;
    top: auto;
    transform: none;
    width: 100%;
    max-height: 60vh;
    border-radius: 20px 20px 0 0;
    padding: 20px;
  }
  
  .location-name {
    font-size: 1.5rem;
  }
  
  .poems-list {
    max-height: 300px;
  }
}
</style>
