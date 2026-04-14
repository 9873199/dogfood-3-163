import * as THREE from 'three'

export class MoonEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.moon = null
    this.moonGlow = null
    this.stars = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createMoon()
    this.createStars()
  }
  
  createMoon() {
    const moonGeometry = new THREE.SphereGeometry(5, 32, 32)
    const moonMaterial = new THREE.MeshBasicMaterial({
      color: 0xfffacd,
      transparent: true,
      opacity: 0.95
    })
    this.moon = new THREE.Mesh(moonGeometry, moonMaterial)
    this.moon.position.set(
      this.location.x + 15,
      this.location.y + 30,
      this.location.z + 15
    )
    this.scene.add(this.moon)
    
    const glowGeometry = new THREE.SphereGeometry(7, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xfffacd,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide
    })
    this.moonGlow = new THREE.Mesh(glowGeometry, glowMaterial)
    this.moonGlow.position.copy(this.moon.position)
    this.scene.add(this.moonGlow)
    
    const light = new THREE.PointLight(0xfffacd, 1, 100)
    light.position.copy(this.moon.position)
    this.moonLight = light
    this.scene.add(this.moonLight)
  }
  
  createStars() {
    const starCount = 200
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)
    
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI * 0.5
      const radius = 40 + Math.random() * 20
      
      positions[i * 3] = this.location.x + Math.sin(phi) * Math.cos(theta) * radius
      positions[i * 3 + 1] = this.location.y + Math.cos(phi) * radius + 20
      positions[i * 3 + 2] = this.location.z + Math.sin(phi) * Math.sin(theta) * radius
      
      sizes[i] = Math.random() * 0.5 + 0.2
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.5,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    })
    
    this.stars = new THREE.Points(geometry, material)
    this.scene.add(this.stars)
  }
  
  stop() {
    this.isActive = false
    if (this.moon) {
      this.scene.remove(this.moon)
      this.moon.geometry.dispose()
      this.moon.material.dispose()
      this.moon = null
    }
    if (this.moonGlow) {
      this.scene.remove(this.moonGlow)
      this.moonGlow.geometry.dispose()
      this.moonGlow.material.dispose()
      this.moonGlow = null
    }
    if (this.moonLight) {
      this.scene.remove(this.moonLight)
      this.moonLight = null
    }
    if (this.stars) {
      this.scene.remove(this.stars)
      this.stars.geometry.dispose()
      this.stars.material.dispose()
      this.stars = null
    }
  }
  
  update() {
    if (!this.isActive) return
    
    const time = Date.now() * 0.001
    
    if (this.moonGlow) {
      this.moonGlow.scale.setScalar(1 + Math.sin(time * 2) * 0.1)
    }
    
    if (this.stars) {
      const positions = this.stars.geometry.attributes.position.array
      for (let i = 0; i < positions.length / 3; i++) {
        const twinkle = Math.sin(time * 3 + i * 0.5) * 0.5 + 0.5
      }
    }
  }
}
