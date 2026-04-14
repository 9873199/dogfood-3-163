import * as THREE from 'three'

export class SnowEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.snowflakes = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createSnow()
  }
  
  createSnow() {
    const flakeCount = 1000
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(flakeCount * 3)
    const velocities = new Float32Array(flakeCount * 3)
    const sizes = new Float32Array(flakeCount)
    
    for (let i = 0; i < flakeCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = this.location.y + Math.random() * 30 + 5
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 50
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.05
      velocities[i * 3 + 1] = -Math.random() * 0.1 - 0.03
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.05
      
      sizes[i] = Math.random() * 0.5 + 0.2
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    geometry.userData.velocities = velocities
    
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.4,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    })
    
    this.snowflakes = new THREE.Points(geometry, material)
    this.scene.add(this.snowflakes)
  }
  
  stop() {
    this.isActive = false
    if (this.snowflakes) {
      this.scene.remove(this.snowflakes)
      this.snowflakes.geometry.dispose()
      this.snowflakes.material.dispose()
      this.snowflakes = null
    }
  }
  
  update() {
    if (!this.isActive || !this.snowflakes) return
    
    const positions = this.snowflakes.geometry.attributes.position.array
    const velocities = this.snowflakes.geometry.userData.velocities
    const time = Date.now() * 0.001
    
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3] += velocities[i * 3] + Math.sin(time + i * 0.1) * 0.02
      positions[i * 3 + 1] += velocities[i * 3 + 1]
      positions[i * 3 + 2] += velocities[i * 3 + 2] + Math.cos(time + i * 0.1) * 0.02
      
      if (positions[i * 3 + 1] < this.location.y - 5) {
        positions[i * 3] = this.location.x + (Math.random() - 0.5) * 50
        positions[i * 3 + 1] = this.location.y + Math.random() * 30 + 5
        positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 50
      }
    }
    
    this.snowflakes.geometry.attributes.position.needsUpdate = true
  }
}
