<template>
  <div ref="containerRef" class="map-container"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { createChinaMapGeometry, geoToMapCoords } from '../utils/chinaMapGeometry.js'
import { EffectManager } from '../effects/EffectManager.js'

const props = defineProps({
  poems: {
    type: Array,
    default: () => []
  },
  selectedLocation: {
    type: String,
    default: null
  },
  highlightLocations: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['location-click'])

const containerRef = ref(null)
let scene, camera, renderer, controls
let mapMesh, landmarkMeshes = []
let effectManager
let raycaster, mouse
let animationId

const initScene = () => {
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x1a1a2e)
  
  camera = new THREE.PerspectiveCamera(
    60,
    containerRef.value.clientWidth / containerRef.value.clientHeight,
    0.1,
    1000
  )
  camera.position.set(0, 60, 80)
  
  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  containerRef.value.appendChild(renderer.domElement)
  
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.minDistance = 30
  controls.maxDistance = 200
  controls.maxPolarAngle = Math.PI / 2.2
  controls.target.set(0, 0, 0)
  
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()
  
  effectManager = new EffectManager(scene)
  
  addLights()
  createMap()
  createLandmarks()
  addStars()
  
  animate()
}

const addLights = () => {
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
  scene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(50, 100, 50)
  scene.add(directionalLight)
  
  const pointLight = new THREE.PointLight(0xffd700, 0.5, 200)
  pointLight.position.set(0, 50, 0)
  scene.add(pointLight)
}

const createMap = () => {
  const mapGeometry = createChinaMapGeometry()
  
  const mapMaterial = new THREE.MeshPhongMaterial({
    color: 0x2d5a27,
    side: THREE.DoubleSide,
    flatShading: true,
    transparent: true,
    opacity: 0.9
  })
  
  mapMesh = new THREE.Mesh(mapGeometry, mapMaterial)
  scene.add(mapMesh)
  
  const wireframeMaterial = new THREE.LineBasicMaterial({
    color: 0x8b4513,
    transparent: true,
    opacity: 0.3
  })
  const wireframe = new THREE.LineSegments(
    new THREE.WireframeGeometry(mapGeometry),
    wireframeMaterial
  )
  scene.add(wireframe)
  
  const gridHelper = new THREE.GridHelper(200, 40, 0x444444, 0x333333)
  gridHelper.position.y = -6
  scene.add(gridHelper)
}

const createLandmarks = () => {
  const uniqueLocations = new Map()
  
  props.poems.forEach(poem => {
    if (!uniqueLocations.has(poem.location.name)) {
      uniqueLocations.set(poem.location.name, poem.location)
    }
  })
  
  uniqueLocations.forEach((location, name) => {
    createLandmark(location, name)
  })
}

const createLandmark = (location, name) => {
  const group = new THREE.Group()
  
  const isHighlighted = props.highlightLocations.includes(name)
  const color = isHighlighted ? 0x00ff00 : 0xffd700
  
  const sphereGeometry = new THREE.SphereGeometry(1.5, 16, 16)
  const sphereMaterial = new THREE.MeshPhongMaterial({
    color: color,
    emissive: color,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.8
  })
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
  group.add(sphere)
  
  const glowGeometry = new THREE.SphereGeometry(2, 16, 16)
  const glowMaterial = new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.3
  })
  const glow = new THREE.Mesh(glowGeometry, glowMaterial)
  group.add(glow)
  
  const ringGeometry = new THREE.RingGeometry(2.5, 3, 32)
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide
  })
  const ring = new THREE.Mesh(ringGeometry, ringMaterial)
  ring.rotation.x = -Math.PI / 2
  group.add(ring)
  
  let x, z
  if (location.longitude !== undefined && location.latitude !== undefined) {
    const coords = geoToMapCoords(location.longitude, location.latitude)
    x = coords.x
    z = coords.z
  } else {
    x = location.x || 0
    z = location.z || 0
  }
  
  const y = 2
  
  group.position.set(x, y, z)
  group.userData = { name, location: { x, y, z } }
  
  scene.add(group)
  landmarkMeshes.push(group)
}

const addStars = () => {
  const starsGeometry = new THREE.BufferGeometry()
  const starCount = 1000
  const positions = new Float32Array(starCount * 3)
  
  for (let i = 0; i < starCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 400
    positions[i + 1] = Math.random() * 200 + 50
    positions[i + 2] = (Math.random() - 0.5) * 400
  }
  
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  
  const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.5,
    transparent: true,
    opacity: 0.8
  })
  
  const stars = new THREE.Points(starsGeometry, starsMaterial)
  scene.add(stars)
}

const onMouseMove = (event) => {
  if (!containerRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  
  raycaster.setFromCamera(mouse, camera)
  
  const intersects = raycaster.intersectObjects(landmarkMeshes, true)
  
  landmarkMeshes.forEach(mesh => {
    const ring = mesh.children[2]
    if (ring) {
      ring.material.opacity = 0.5
    }
  })
  
  if (intersects.length > 0) {
    let target = intersects[0].object
    while (target.parent && !target.userData.name) {
      target = target.parent
    }
    if (target.userData.name) {
      const ring = target.children[2]
      if (ring) {
        ring.material.opacity = 1
      }
    }
    containerRef.value.style.cursor = 'pointer'
  } else {
    containerRef.value.style.cursor = 'grab'
  }
}

const onClick = (event) => {
  if (!containerRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  
  raycaster.setFromCamera(mouse, camera)
  
  const intersects = raycaster.intersectObjects(landmarkMeshes, true)
  
  if (intersects.length > 0) {
    let target = intersects[0].object
    while (target.parent && !target.userData.name) {
      target = target.parent
    }
    if (target.userData.name) {
      emit('location-click', target.userData.name)
      triggerEffect(target.userData)
    }
  }
}

const triggerEffect = (userData) => {
  const locationPoems = props.poems.filter(p => p.location.name === userData.name)
  if (locationPoems.length > 0) {
    const effectType = locationPoems[0].effectType
    effectManager.triggerEffect(effectType, userData.location)
  }
}

const stopEffect = () => {
  effectManager.stopAllEffects()
}

const animate = () => {
  animationId = requestAnimationFrame(animate)
  
  controls.update()
  
  const time = Date.now() * 0.001
  landmarkMeshes.forEach((mesh, index) => {
    const sphere = mesh.children[0]
    const glow = mesh.children[1]
    const ring = mesh.children[2]
    
    if (sphere) {
      sphere.position.y = Math.sin(time * 2 + index) * 0.3
    }
    if (glow) {
      glow.scale.setScalar(1 + Math.sin(time * 3 + index) * 0.1)
    }
    if (ring) {
      ring.rotation.z = time * 0.5
    }
  })
  
  effectManager.update()
  
  renderer.render(scene, camera)
}

const onResize = () => {
  if (!containerRef.value || !camera || !renderer) return
  
  camera.aspect = containerRef.value.clientWidth / containerRef.value.clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight)
}

watch(() => props.selectedLocation, (newVal, oldVal) => {
  if (!newVal) {
    stopEffect()
  }
})

watch(() => props.poems, () => {
  landmarkMeshes.forEach(mesh => scene.remove(mesh))
  landmarkMeshes = []
  createLandmarks()
}, { deep: true })

watch(() => props.highlightLocations, () => {
  landmarkMeshes.forEach(mesh => scene.remove(mesh))
  landmarkMeshes = []
  createLandmarks()
}, { deep: true })

onMounted(() => {
  initScene()
  window.addEventListener('resize', onResize)
  containerRef.value.addEventListener('mousemove', onMouseMove)
  containerRef.value.addEventListener('click', onClick)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', onResize)
  if (containerRef.value) {
    containerRef.value.removeEventListener('mousemove', onMouseMove)
    containerRef.value.removeEventListener('click', onClick)
  }
  if (renderer) {
    renderer.dispose()
  }
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
</style>
