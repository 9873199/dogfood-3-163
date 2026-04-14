import * as THREE from 'three'

export class FlowerEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.petals = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createPetals()
  }
  
  createPetals() {
    const petalCount = 300
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(petalCount * 3)
    const velocities = new Float32Array(petalCount * 3)
    const rotations = new Float32Array(petalCount * 3)
    const colors = new Float32Array(petalCount * 3)
    
    const petalColors = [
      new THREE.Color(0xff69b4),
      new THREE.Color(0xffb6c1),
      new THREE.Color(0xffc0cb),
      new THREE.Color(0xff1493),
      new THREE.Color(0xffffff)
    ]
    
    for (let i = 0; i < petalCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = this.location.y + Math.random() * 25 + 10
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 30
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.1
      velocities[i * 3 + 1] = -Math.random() * 0.15 - 0.05
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1
      
      rotations[i * 3] = Math.random() * Math.PI * 2
      rotations[i * 3 + 1] = Math.random() * Math.PI * 2
      rotations[i * 3 + 2] = Math.random() * Math.PI * 2
      
      const color = petalColors[Math.floor(Math.random() * petalColors.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.userData.velocities = velocities
    geometry.userData.rotations = rotations
    
    const material = new THREE.PointsMaterial({
      size: 0.8,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.NormalBlending,
      depthWrite: false
    })
    
    this.petals = new THREE.Points(geometry, material)
    this.scene.add(this.petals)
  }
  
  stop() {
    this.isActive = false
    if (this.petals) {
      this.scene.remove(this.petals)
      this.petals.geometry.dispose()
      this.petals.material.dispose()
      this.petals = null
    }
  }
  
  update() {
    if (!this.isActive || !this.petals) return
    
    const positions = this.petals.geometry.attributes.position.array
    const velocities = this.petals.geometry.userData.velocities
    const time = Date.now() * 0.001
    
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3] += velocities[i * 3] + Math.sin(time + i) * 0.02
      positions[i * 3 + 1] += velocities[i * 3 + 1]
      positions[i * 3 + 2] += velocities[i * 3 + 2] + Math.cos(time + i) * 0.02
      
      if (positions[i * 3 + 1] < this.location.y - 5) {
        positions[i * 3] = this.location.x + (Math.random() - 0.5) * 30
        positions[i * 3 + 1] = this.location.y + Math.random() * 25 + 10
        positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 30
      }
    }
    
    this.petals.geometry.attributes.position.needsUpdate = true
  }
}
