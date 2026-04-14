import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

let scene, camera, renderer, controls
let markers = []
let effectManager = null
let raycaster, mouse
let onLocationClickCallback = null

export function initScene(container) {
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a1a)
  scene.fog = new THREE.Fog(0x0a0a1a, 50, 150)

  const width = container.clientWidth
  const height = container.clientHeight

  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
  camera.position.set(0, 30, 50)

  renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.minDistance = 20
  controls.maxDistance = 100
  controls.maxPolarAngle = Math.PI / 2.2

  setupLights()
  createChinaMap()
  setupRaycaster()

  window.addEventListener('resize', () => {
    const width = container.clientWidth
    const height = container.clientHeight
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  })

  animate()

  return scene
}

export function setEffectManager(manager) {
  effectManager = manager
}

function setupLights() {
  const ambientLight = new THREE.AmbientLight(0x404060, 0.5)
  scene.add(ambientLight)

  const mainLight = new THREE.DirectionalLight(0xffffff, 1.2)
  mainLight.position.set(20, 40, 20)
  mainLight.castShadow = true
  mainLight.shadow.mapSize.width = 2048
  mainLight.shadow.mapSize.height = 2048
  scene.add(mainLight)

  const fillLight = new THREE.DirectionalLight(0x6080ff, 0.4)
  fillLight.position.set(-20, 20, -20)
  scene.add(fillLight)

  const rimLight = new THREE.DirectionalLight(0xffcc80, 0.3)
  rimLight.position.set(0, 30, -30)
  scene.add(rimLight)
}

function createChinaMap() {
  const mapGroup = new THREE.Group()

  const baseGeometry = new THREE.PlaneGeometry(60, 55)
  const baseMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a0f18,
    side: THREE.DoubleSide,
    roughness: 0.95
  })
  const base = new THREE.Mesh(baseGeometry, baseMaterial)
  base.rotation.x = -Math.PI / 2
  base.receiveShadow = true
  mapGroup.add(base)

  const chinaBorderPoints = [
    new THREE.Vector2(8, 16),
    new THREE.Vector2(10, 15.5),
    new THREE.Vector2(12, 15),
    new THREE.Vector2(13, 14),
    new THREE.Vector2(14, 12.5),
    new THREE.Vector2(14.5, 11),
    new THREE.Vector2(15, 9),
    new THREE.Vector2(15.5, 7),
    new THREE.Vector2(15, 5),
    new THREE.Vector2(14.5, 3),
    new THREE.Vector2(14, 1),
    new THREE.Vector2(13, -1),
    new THREE.Vector2(12, -2.5),
    new THREE.Vector2(11, -4),
    new THREE.Vector2(10, -5.5),
    new THREE.Vector2(8.5, -7),
    new THREE.Vector2(7, -8.5),
    new THREE.Vector2(5.5, -9.5),
    new THREE.Vector2(4, -10.5),
    new THREE.Vector2(2, -11),
    new THREE.Vector2(0, -11.2),
    new THREE.Vector2(-2, -10.8),
    new THREE.Vector2(-4, -10),
    new THREE.Vector2(-6, -9),
    new THREE.Vector2(-8, -7.5),
    new THREE.Vector2(-9.5, -6),
    new THREE.Vector2(-11, -4.5),
    new THREE.Vector2(-12.5, -3),
    new THREE.Vector2(-13.5, -1),
    new THREE.Vector2(-14.5, 1),
    new THREE.Vector2(-15, 3),
    new THREE.Vector2(-15.2, 5),
    new THREE.Vector2(-15, 7),
    new THREE.Vector2(-14.5, 9),
    new THREE.Vector2(-13.5, 11),
    new THREE.Vector2(-12, 12.5),
    new THREE.Vector2(-10.5, 13.5),
    new THREE.Vector2(-9, 14.2),
    new THREE.Vector2(-7.5, 14.8),
    new THREE.Vector2(-6, 15.2),
    new THREE.Vector2(-4.5, 15.5),
    new THREE.Vector2(-3, 15.8),
    new THREE.Vector2(-1, 16),
    new THREE.Vector2(1, 16.2),
    new THREE.Vector2(3, 16.3),
    new THREE.Vector2(5, 16.2),
    new THREE.Vector2(6.5, 16),
    new THREE.Vector2(8, 16)
  ]

  const borderShape = new THREE.Shape(chinaBorderPoints)
  const extrudeSettings = {
    depth: 0.6,
    bevelEnabled: true,
    bevelThickness: 0.15,
    bevelSize: 0.25,
    bevelSegments: 4
  }

  const territoryGeometry = new THREE.ExtrudeGeometry(borderShape, extrudeSettings)
  const territoryMaterial = new THREE.MeshStandardMaterial({
    color: 0x1f3a5f,
    roughness: 0.8,
    metalness: 0.05
  })
  const territory = new THREE.Mesh(territoryGeometry, territoryMaterial)
  territory.rotation.x = -Math.PI / 2
  territory.position.y = 0.02
  territory.castShadow = true
  territory.receiveShadow = true
  mapGroup.add(territory)

  const borderLineGeometry = new THREE.BufferGeometry().setFromPoints(
    chinaBorderPoints.map(p => new THREE.Vector3(p.x, 0.65, p.y))
  )
  const borderLineMaterial = new THREE.LineBasicMaterial({ color: 0xffcc00, opacity: 0.4, transparent: true })
  const borderLine = new THREE.Line(borderLineGeometry, borderLineMaterial)
  borderLine.rotation.x = -Math.PI / 2
  mapGroup.add(borderLine)

  addProvinceBorders(mapGroup)
  addMajorRivers(mapGroup)
  addMajorMountains(mapGroup)
  addProvinceLabels(mapGroup)

  scene.add(mapGroup)
}

function addProvinceBorders(mapGroup) {
  const provinces = [
    { center: [-6, 4], name: '陕西', color: 0x2a4a6a, size: [3.5, 3] },
    { center: [10, 2], name: '江苏', color: 0x2d5070, size: [2.5, 2] },
    { center: [2, 8], name: '北京', color: 0x254565, size: [1.5, 1.5] },
    { center: [0, 0], name: '湖北', color: 0x2f5575, size: [3, 2.5] },
    { center: [11, 0], name: '浙江', color: 0x305878, size: [2, 2.5] },
    { center: [-11, 0], name: '四川', color: 0x284868, size: [3.5, 3.5] },
    { center: [2, -4], name: '湖南', color: 0x335a7a, size: [2.5, 3] },
    { center: [6, 5], name: '山东', color: 0x2b4b6b, size: [2.5, 2] },
    { center: [-4, 2], name: '陕西', color: 0x2e5272, size: [3, 2.5] },
    { center: [13, 1], name: '上海', color: 0x355d7d, size: [1, 1] },
    { center: [0, 5], name: '山西', color: 0x274767, size: [2.5, 3] },
    { center: [10, -3], name: '福建', color: 0x325b7b, size: [2, 2.5] },
    { center: [-8, -3], name: '云南', color: 0x294969, size: [3, 3.5] },
    { center: [3, 2], name: '河南', color: 0x2c4e6e, size: [3, 2.5] },
    { center: [-2, 10], name: '内蒙古', color: 0x264464, size: [4, 3] },
    { center: [8, 10], name: '东北', color: 0x244262, size: [4, 3] },
    { center: [6, -2], name: '江西', color: 0x315777, size: [2.5, 2.5] },
    { center: [-2, -5], name: '广西', color: 0x2d4f6f, size: [3, 3] },
    { center: [-13, 6], name: '新疆', color: 0x234060, size: [4, 4] },
    { center: [-12, 10], name: '北疆', color: 0x213e5e, size: [3.5, 3] }
  ]

  provinces.forEach(province => {
    const geometry = new THREE.BoxGeometry(province.size[0], 0.25, province.size[1])
    const material = new THREE.MeshStandardMaterial({
      color: province.color,
      roughness: 0.85,
      transparent: true,
      opacity: 0.6
    })
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(province.center[0], 0.62, province.center[1])
    mesh.castShadow = true
    mesh.receiveShadow = true
    mapGroup.add(mesh)
  })
}

function addMajorRivers(mapGroup) {
  const rivers = [
    {
      name: '长江',
      points: [[-11, 1], [-9, 0.5], [-7, 0], [-5, -0.5], [-3, -1], [0, -1.5], [3, -2], [6, -2.5], [9, -3], [12, -2.5]],
      width: 0.25,
      color: 0x5aa0d8
    },
    {
      name: '黄河',
      points: [[-9, 5], [-7, 6], [-5, 6.5], [-3, 6], [0, 5], [2, 4], [5, 3.5], [7, 3], [10, 2]],
      width: 0.2,
      color: 0xc4a35a
    },
    {
      name: '珠江',
      points: [[1, -8], [3, -7.5], [6, -7], [9, -6.5], [11, -6]],
      width: 0.18,
      color: 0x6ab0e5
    }
  ]

  rivers.forEach(river => {
    const curvePoints = river.points.map(p => new THREE.Vector3(p[0], 0.7, p[1]))
    const curve = new THREE.CatmullRomCurve3(curvePoints)
    const tubeGeometry = new THREE.TubeGeometry(curve, 64, river.width, 8, false)
    const tubeMaterial = new THREE.MeshStandardMaterial({
      color: river.color,
      roughness: 0.2,
      metalness: 0.4,
      transparent: true,
      opacity: 0.85
    })
    const tube = new THREE.Mesh(tubeGeometry, tubeMaterial)
    mapGroup.add(tube)
  })
}

function addMajorMountains(mapGroup) {
  const mountains = [
    { name: '喜马拉雅', pos: [-11, -5], height: 3.5, radius: 2.5 },
    { name: '昆仑山', pos: [-11, 3], height: 2.8, radius: 2 },
    { name: '天山', pos: [-12, 8], height: 2.5, radius: 1.8 },
    { name: '祁连山', pos: [-8, 6], height: 2.2, radius: 1.5 },
    { name: '秦岭', pos: [-4, 3], height: 2, radius: 1.5 },
    { name: '太行山', pos: [0, 6], height: 1.8, radius: 1.3 },
    { name: '武夷山', pos: [11, -4], height: 1.5, radius: 1.2 },
    { name: '大兴安岭', pos: [6, 12], height: 1.8, radius: 1.5 }
  ]

  mountains.forEach(m => {
    for (let i = 0; i < 5; i++) {
      const offsetX = (Math.random() - 0.5) * m.radius
      const offsetZ = (Math.random() - 0.5) * m.radius
      const peakHeight = m.height * (0.5 + Math.random() * 0.5)
      const geometry = new THREE.ConeGeometry(0.8 + Math.random() * 0.5, peakHeight, 7)
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.28 + Math.random() * 0.05, 0.25, 0.25 + Math.random() * 0.1),
        roughness: 0.95
      })
      const mountain = new THREE.Mesh(geometry, material)
      mountain.position.set(m.pos[0] + offsetX, peakHeight / 2 + 0.6, m.pos[1] + offsetZ)
      mountain.castShadow = true
      mapGroup.add(mountain)
    }
  })
}

function addProvinceLabels(mapGroup) {
  const labels = [
    { name: '西域', pos: [-14, 8] },
    { name: '塞北', pos: [-5, 12] },
    { name: '关东', pos: [5, 12] },
    { name: '中原', pos: [-2, 3] },
    { name: '巴蜀', pos: [-11, 0] },
    { name: '江南', pos: [8, 0] },
    { name: '岭南', pos: [5, -8] }
  ]
}

export function addLocationMarkers(locations, onClick) {
  onLocationClickCallback = onClick

  locations.forEach(location => {
    const markerGroup = new THREE.Group()
    
    const glowGeometry = new THREE.SphereGeometry(0.5, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffcc00,
      transparent: true,
      opacity: 0.3
    })
    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    markerGroup.add(glow)

    const coreGeometry = new THREE.SphereGeometry(0.25, 16, 16)
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xffdd44 })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    markerGroup.add(core)

    markerGroup.position.set(
      location.position[0],
      1.5,
      location.position[1]
    )
    markerGroup.userData = { location }

    markers.push(markerGroup)
    scene.add(markerGroup)

    animateMarker(markerGroup)
  })
}

function animateMarker(marker) {
  const startY = marker.position.y
  let phase = Math.random() * Math.PI * 2
  
  function update() {
    phase += 0.02
    marker.position.y = startY + Math.sin(phase) * 0.3
    marker.rotation.y += 0.01
    marker.children[0].material.opacity = 0.2 + Math.sin(phase * 2) * 0.15
    requestAnimationFrame(update)
  }
  update()
}

function setupRaycaster() {
  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()

  renderer.domElement.addEventListener('click', onMouseClick)
  renderer.domElement.addEventListener('mousemove', onMouseMove)
}

function onMouseClick(event) {
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(markers, true)

  if (intersects.length > 0) {
    let object = intersects[0].object
    while (object.parent && !object.userData.location) {
      object = object.parent
    }
    if (object.userData.location && onLocationClickCallback) {
      onLocationClickCallback(object.userData.location)
    }
  }
}

function onMouseMove(event) {
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(markers, true)
  
  renderer.domElement.style.cursor = intersects.length > 0 ? 'pointer' : 'grab'
}

function animate() {
  requestAnimationFrame(animate)
  controls.update()
  
  if (effectManager) {
    effectManager.update()
  }
  
  renderer.render(scene, camera)
}
