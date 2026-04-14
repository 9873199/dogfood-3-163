<template>
  <div ref="container" class="map-container">
    <canvas ref="canvas"></canvas>
    <!-- 特效容器 -->
    <div ref="effectsContainer" class="effects-container"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { createWaterfallEffect, createBirdEffect, createPetalEffect, createInkEffect } from '../utils/effects.js'

const props = defineProps({
  locations: {
    type: Array,
    required: true
  },
  selectedLocation: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['location-click', 'location-hover'])

const container = ref(null)
const canvas = ref(null)
const effectsContainer = ref(null)

// Three.js 变量
let scene, camera, renderer, controls
let chinaMap, markersGroup
let raycaster, mouse
let animationId
let currentEffect = null

// 中国地图轮廓坐标（基于真实地理数据简化）
// 使用经纬度坐标，按顺时针方向排列
const chinaOutline = [
  // 东北角开始（黑龙江）
  [135, 54], [133, 53], [131, 52], [129, 51], [127, 50], 
  // 东北边境
  [126, 49], [125, 48], [124, 47], [123, 46], [122, 45], [121, 44],
  // 辽宁、河北、天津
  [120, 43], [119, 42], [118, 41], [117, 40], [117, 39], [116, 38],
  // 山东半岛
  [117, 37], [118, 36], [119, 35], [120, 34], [121, 33],
  // 江苏、上海、浙江
  [120, 32], [119, 31], [118, 30], [117, 29], [116, 28], [115, 27],
  // 福建
  [114, 26], [113, 25], [112, 24], [111, 23], [110, 22],
  // 广东
  [109, 21], [108, 20], [107, 19], [106, 18], [105, 19],
  // 广西、海南
  [104, 20], [103, 21], [102, 20], [101, 19], [100, 18],
  // 云南
  [99, 19], [98, 20], [97, 21], [96, 22], [95, 23], [94, 24],
  [93, 25], [92, 26], [91, 27], [90, 28], [89, 29], [88, 30],
  // 西藏
  [87, 31], [86, 32], [85, 33], [84, 34], [83, 35], [82, 36],
  [81, 37], [80, 38], [79, 39], [78, 40], [77, 41], [76, 42],
  [75, 43], [74, 44], [73, 45],
  // 新疆（西部边境）
  [74, 46], [75, 47], [76, 48], [77, 49], [78, 50], [79, 51],
  [80, 52], [81, 53], [82, 54],
  // 北部边境（内蒙古）
  [84, 53], [86, 52], [88, 51], [90, 50], [92, 49], [94, 48],
  [96, 47], [98, 46], [100, 45], [102, 46], [104, 47], [106, 48],
  [108, 49], [110, 50], [112, 51], [114, 52], [116, 53], [118, 54],
  [120, 53], [122, 54], [124, 53], [126, 54], [128, 53], [130, 54],
  [132, 53], [134, 54]
]

// 将经纬度转换为3D坐标（与地图使用相同的坐标映射）
const latLonToVector3 = (lat, lon) => {
  // 使用与地图相同的经纬度范围
  const lonMin = 73, lonMax = 135
  const latMin = 18, latMax = 54
  const scale = 12
  
  // 计算在地图上的位置
  const x = (lon - (lonMin + lonMax) / 2) * scale
  const z = (lat - (latMin + latMax) / 2) * scale
  const y = 15 // 标记点高度（在地图上方）
  
  return new THREE.Vector3(x, y, z)
}

// 创建中国地图
const createChinaMap = () => {
  const group = new THREE.Group()
  
  // 使用真实的经纬度范围进行映射
  // 中国经度范围：73°E - 135°E，纬度范围：18°N - 54°N
  const lonMin = 73, lonMax = 135
  const latMin = 18, latMax = 54
  const scale = 12 // 缩放比例
  
  // 创建地图轮廓线
  const points = []
  for (let i = 0; i < chinaOutline.length; i++) {
    const point = chinaOutline[i]
    const x = (point[0] - (lonMin + lonMax) / 2) * scale
    const z = (point[1] - (latMin + latMax) / 2) * scale
    points.push(new THREE.Vector3(x, 0, z))
  }
  
  // 创建轮廓线
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points)
  const lineMaterial = new THREE.LineBasicMaterial({ 
    color: 0x4a90e2, 
    linewidth: 2,
    transparent: true,
    opacity: 0.8
  })
  const outlineLine = new THREE.Line(lineGeometry, lineMaterial)
  group.add(outlineLine)
  
  // 创建填充平面（使用简单的矩形近似）
  const planeGeometry = new THREE.PlaneGeometry(750, 450, 32, 32)
  const planeMaterial = new THREE.MeshPhongMaterial({
    color: 0x2c3e50,
    emissive: 0x1a252f,
    specular: 0x34495e,
    shininess: 30,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide
  })
  const plane = new THREE.Mesh(planeGeometry, planeMaterial)
  plane.rotation.x = -Math.PI / 2
  plane.position.y = -5
  group.add(plane)
  
  // 添加网格效果
  const gridHelper = new THREE.GridHelper(800, 40, 0x4a90e2, 0x2c3e50)
  gridHelper.position.y = -4
  gridHelper.material.transparent = true
  gridHelper.material.opacity = 0.2
  group.add(gridHelper)
  
  return group
}

// 创建标记点
const createMarkers = () => {
  const group = new THREE.Group()
  
  props.locations.forEach(location => {
    const { lat, lon } = location.coordinates
    const position = latLonToVector3(lat, lon)
    
    // 创建发光标记
    const geometry = new THREE.SphereGeometry(1.5, 16, 16)
    const material = new THREE.MeshPhongMaterial({
      color: getDynastyColor(location.dynasties),
      emissive: getDynastyColor(location.dynasties),
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.95
    })
    
    const marker = new THREE.Mesh(geometry, material)
    marker.position.copy(position)
    marker.userData = location
    
    // 添加光晕效果
    const glowGeometry = new THREE.SphereGeometry(3, 16, 16)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: getDynastyColor(location.dynasties),
      transparent: true,
      opacity: 0.4
    })
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    marker.add(glow)
    
    // 添加脉冲动画
    marker.userData.originalScale = marker.scale.clone()
    marker.userData.pulsePhase = Math.random() * Math.PI * 2
    
    // 添加柱子连接地图
    const pillarHeight = position.y
    const pillarGeometry = new THREE.CylinderGeometry(0.3, 0.3, pillarHeight, 8)
    const pillarMaterial = new THREE.MeshBasicMaterial({
      color: getDynastyColor(location.dynasties),
      transparent: true,
      opacity: 0.5
    })
    const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial)
    pillar.position.set(position.x, pillarHeight / 2, position.z)
    group.add(pillar)
    
    group.add(marker)
  })
  
  return group
}

// 获取朝代颜色
const getDynastyColor = (dynasties) => {
  const colors = {
    '唐': 0xff6b6b,
    '宋': 0x4ecdc4,
    '元': 0x45b7d1,
    '明': 0x96ceb4,
    '清': 0xdfe6e9
  }
  
  if (dynasties && dynasties.length > 0) {
    return colors[dynasties[0]] || 0xffffff
  }
  return 0xffffff
}

// 初始化场景
const initScene = () => {
  const width = container.value.clientWidth
  const height = container.value.clientHeight
  
  // 场景
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a1a)
  scene.fog = new THREE.Fog(0x0a0a1a, 200, 500)
  
  // 相机 - 调整位置以适应新的地图尺寸
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000)
  camera.position.set(0, 600, 1000)
  
  // 渲染器
  renderer = new THREE.WebGLRenderer({ 
    canvas: canvas.value,
    antialias: true,
    alpha: true
  })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  
  // 控制器
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.minDistance = 400
  controls.maxDistance = 1500
  controls.maxPolarAngle = Math.PI / 2.2
  
  // 灯光 - 增强照明以适应更大的地图
  const ambientLight = new THREE.AmbientLight(0x404040, 1.5)
  scene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
  directionalLight.position.set(400, 800, 400)
  directionalLight.castShadow = true
  directionalLight.shadow.mapSize.width = 2048
  directionalLight.shadow.mapSize.height = 2048
  scene.add(directionalLight)
  
  const pointLight = new THREE.PointLight(0x4a90e2, 0.8, 1000)
  pointLight.position.set(0, 400, 0)
  scene.add(pointLight)
  
  // 添加星空背景
  createStarField()
  
  // 创建地图
  chinaMap = createChinaMap()
  scene.add(chinaMap)
  
  // 创建标记
  markersGroup = createMarkers()
  scene.add(markersGroup)
  
  // 射线检测
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()
  
  // 事件监听
  window.addEventListener('resize', handleResize)
  renderer.domElement.addEventListener('click', handleClick)
  renderer.domElement.addEventListener('mousemove', handleMouseMove)
}

// 创建星空
const createStarField = () => {
  const starsGeometry = new THREE.BufferGeometry()
  const starsCount = 2000
  const positions = new Float32Array(starsCount * 3)
  
  for (let i = 0; i < starsCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 1000
    positions[i + 1] = (Math.random() - 0.5) * 1000
    positions[i + 2] = (Math.random() - 0.5) * 1000
  }
  
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  
  const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1,
    transparent: true,
    opacity: 0.8
  })
  
  const stars = new THREE.Points(starsGeometry, starsMaterial)
  scene.add(stars)
}

// 动画循环
const animate = () => {
  animationId = requestAnimationFrame(animate)
  
  const time = Date.now() * 0.001
  
  // 标记点脉冲动画
  if (markersGroup) {
    markersGroup.children.forEach(marker => {
      const scale = 1 + Math.sin(time * 2 + marker.userData.pulsePhase) * 0.2
      marker.scale.setScalar(scale)
    })
  }
  
  // 地图缓慢旋转
  if (chinaMap && !props.selectedLocation) {
    chinaMap.rotation.y += 0.0002
  }
  
  controls.update()
  renderer.render(scene, camera)
}

// 处理点击
const handleClick = (event) => {
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  
  raycaster.setFromCamera(mouse, camera)
  
  if (markersGroup) {
    const intersects = raycaster.intersectObjects(markersGroup.children)
    
    if (intersects.length > 0) {
      const location = intersects[0].object.userData
      emit('location-click', location)
      playEffect(location)
    }
  }
}

// 处理鼠标移动
const handleMouseMove = (event) => {
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  
  raycaster.setFromCamera(mouse, camera)
  
  if (markersGroup) {
    const intersects = raycaster.intersectObjects(markersGroup.children)
    
    if (intersects.length > 0) {
      const location = intersects[0].object.userData
      emit('location-hover', location, event)
      renderer.domElement.style.cursor = 'pointer'
    } else {
      emit('location-hover', null)
      renderer.domElement.style.cursor = 'default'
    }
  }
}

// 播放特效
const playEffect = (location) => {
  // 清除之前的特效
  if (currentEffect) {
    currentEffect.cleanup()
    currentEffect = null
  }
  
  // 根据地点特性选择特效
  const effectType = getEffectType(location)
  
  switch (effectType) {
    case 'waterfall':
      currentEffect = createWaterfallEffect(scene, location.coordinates)
      break
    case 'bird':
      currentEffect = createBirdEffect(scene, location.coordinates)
      break
    case 'petal':
      currentEffect = createPetalEffect(scene, location.coordinates)
      break
    case 'ink':
      currentEffect = createInkEffect(scene, location.coordinates)
      break
    default:
      currentEffect = createWaterfallEffect(scene, location.coordinates)
  }
}

// 获取特效类型
const getEffectType = (location) => {
  const name = location.name
  if (name.includes('庐山') || name.includes('瀑布') || name.includes('泉')) {
    return 'waterfall'
  } else if (name.includes('黄鹤楼') || name.includes('鸟') || name.includes('燕')) {
    return 'bird'
  } else if (name.includes('花') || name.includes('桃') || name.includes('梅')) {
    return 'petal'
  } else if (name.includes('墨') || name.includes('书') || name.includes('画')) {
    return 'ink'
  }
  return 'waterfall'
}

// 处理窗口大小变化
const handleResize = () => {
  if (!container.value) return
  
  const width = container.value.clientWidth
  const height = container.value.clientHeight
  
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height)
}

// 监听选中地点变化
watch(() => props.selectedLocation, (newLocation) => {
  if (!newLocation) {
    // 关闭面板时清除特效
    if (currentEffect) {
      currentEffect.cleanup()
      currentEffect = null
    }
  }
})

onMounted(() => {
  initScene()
  animate()
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
  if (renderer) {
    renderer.domElement.removeEventListener('click', handleClick)
    renderer.domElement.removeEventListener('mousemove', handleMouseMove)
    renderer.dispose()
  }
  if (currentEffect) {
    currentEffect.cleanup()
  }
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.map-container canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.effects-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
