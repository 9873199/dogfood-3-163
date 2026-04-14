import * as THREE from 'three'

export class RainEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.raindrops = null
    this.ripples = []
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createRain()
  }
  
  createRain() {
    const dropCount = 1500
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(dropCount * 3)
    const velocities = new Float32Array(dropCount * 3)
    
    for (let i = 0; i < dropCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = this.location.y + Math.random() * 30 + 10
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 40
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.05
      velocities[i * 3 + 1] = -Math.random() * 1 - 0.5
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.05
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.userData.velocities = velocities
    
    const material = new THREE.PointsMaterial({
      color: 0x87ceeb,
      size: 0.15,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    })
    
    this.raindrops = new THREE.Points(geometry, material)
    this.scene.add(this.raindrops)
  }
  
  createRipple(x, y, z) {
    const geometry = new THREE.RingGeometry(0.1, 0.3, 16)
    const material = new THREE.MeshBasicMaterial({
      color: 0x87ceeb,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide
    })
    const ring = new THREE.Mesh(geometry, material)
    ring.position.set(x, y, z)
    ring.rotation.x = -Math.PI / 2
    ring.userData = { scale: 0.3, opacity: 0.5 }
    this.scene.add(ring)
    this.ripples.push(ring)
  }
  
  stop() {
    this.isActive = false
    if (this.raindrops) {
      this.scene.remove(this.raindrops)
      this.raindrops.geometry.dispose()
      this.raindrops.material.dispose()
      this.raindrops = null
    }
    this.ripples.forEach(ripple => {
      this.scene.remove(ripple)
      ripple.geometry.dispose()
      ripple.material.dispose()
    })
    this.ripples = []
  }
  
  update() {
    if (!this.isActive) return
    
    if (this.raindrops) {
      const positions = this.raindrops.geometry.attributes.position.array
      const velocities = this.raindrops.geometry.userData.velocities
      
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3] += velocities[i * 3]
        positions[i * 3 + 1] += velocities[i * 3 + 1]
        positions[i * 3 + 2] += velocities[i * 3 + 2]
        
        if (positions[i * 3 + 1] < this.location.y - 2) {
          if (Math.random() < 0.1) {
            this.createRipple(positions[i * 3], this.location.y - 2, positions[i * 3 + 2])
          }
          
          positions[i * 3] = this.location.x + (Math.random() - 0.5) * 40
          positions[i * 3 + 1] = this.location.y + Math.random() * 30 + 10
          positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 40
        }
      }
      this.raindrops.geometry.attributes.position.needsUpdate = true
    }
    
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const ripple = this.ripples[i]
      ripple.userData.scale += 0.05
      ripple.userData.opacity -= 0.02
      ripple.scale.setScalar(ripple.userData.scale)
      ripple.material.opacity = ripple.userData.opacity
      
      if (ripple.userData.opacity <= 0) {
        this.scene.remove(ripple)
        ripple.geometry.dispose()
        ripple.material.dispose()
        this.ripples.splice(i, 1)
      }
    }
  }
}
