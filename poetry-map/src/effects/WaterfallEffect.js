import * as THREE from 'three'

export class WaterfallEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.particles = null
    this.sprayParticles = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createMainWaterfall()
    this.createSpray()
  }
  
  createMainWaterfall() {
    const particleCount = 2000
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 4
      positions[i * 3 + 1] = this.location.y + 15 + Math.random() * 10
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 4
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.3
      velocities[i * 3 + 1] = -Math.random() * 1.5 - 0.5
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.3
      
      sizes[i] = Math.random() * 0.5 + 0.3
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    geometry.userData.velocities = velocities
    
    const material = new THREE.PointsMaterial({
      color: 0x87ceeb,
      size: 0.4,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    
    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
  }
  
  createSpray() {
    const particleCount = 500
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 8
      positions[i * 3 + 1] = this.location.y + Math.random() * 5
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 8
      
      const angle = Math.random() * Math.PI * 2
      const speed = Math.random() * 0.5 + 0.2
      velocities[i * 3] = Math.cos(angle) * speed
      velocities[i * 3 + 1] = Math.random() * 0.8
      velocities[i * 3 + 2] = Math.sin(angle) * speed
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.userData.velocities = velocities
    
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.2,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    
    this.sprayParticles = new THREE.Points(geometry, material)
    this.scene.add(this.sprayParticles)
  }
  
  stop() {
    this.isActive = false
    if (this.particles) {
      this.scene.remove(this.particles)
      this.particles.geometry.dispose()
      this.particles.material.dispose()
      this.particles = null
    }
    if (this.sprayParticles) {
      this.scene.remove(this.sprayParticles)
      this.sprayParticles.geometry.dispose()
      this.sprayParticles.material.dispose()
      this.sprayParticles = null
    }
  }
  
  update() {
    if (!this.isActive) return
    
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array
      const velocities = this.particles.geometry.userData.velocities
      
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3] += velocities[i * 3]
        positions[i * 3 + 1] += velocities[i * 3 + 1]
        positions[i * 3 + 2] += velocities[i * 3 + 2]
        
        if (positions[i * 3 + 1] < this.location.y - 2) {
          positions[i * 3] = this.location.x + (Math.random() - 0.5) * 4
          positions[i * 3 + 1] = this.location.y + 15 + Math.random() * 10
          positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 4
        }
      }
      this.particles.geometry.attributes.position.needsUpdate = true
    }
    
    if (this.sprayParticles) {
      const positions = this.sprayParticles.geometry.attributes.position.array
      const velocities = this.sprayParticles.geometry.userData.velocities
      
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3] += velocities[i * 3]
        positions[i * 3 + 1] += velocities[i * 3 + 1]
        positions[i * 3 + 2] += velocities[i * 3 + 2]
        
        if (positions[i * 3 + 1] > this.location.y + 10 || 
            Math.abs(positions[i * 3] - this.location.x) > 10 ||
            Math.abs(positions[i * 3 + 2] - this.location.z) > 10) {
          positions[i * 3] = this.location.x + (Math.random() - 0.5) * 8
          positions[i * 3 + 1] = this.location.y + Math.random() * 5
          positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 8
        }
      }
      this.sprayParticles.geometry.attributes.position.needsUpdate = true
    }
  }
}
