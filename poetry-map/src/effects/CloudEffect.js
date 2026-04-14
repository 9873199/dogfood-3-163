import * as THREE from 'three'

export class CloudEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.clouds = []
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createClouds()
  }
  
  createClouds() {
    const cloudCount = 8
    
    for (let i = 0; i < cloudCount; i++) {
      const cloudGroup = new THREE.Group()
      const sphereCount = Math.floor(Math.random() * 5) + 3
      
      for (let j = 0; j < sphereCount; j++) {
        const geometry = new THREE.SphereGeometry(
          Math.random() * 3 + 2,
          16, 16
        )
        const material = new THREE.MeshPhongMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.7,
          flatShading: true
        })
        const sphere = new THREE.Mesh(geometry, material)
        sphere.position.set(
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 8
        )
        cloudGroup.add(sphere)
      }
      
      const angle = (i / cloudCount) * Math.PI * 2
      const radius = Math.random() * 20 + 10
      const height = Math.random() * 15 + 15
      
      cloudGroup.position.set(
        this.location.x + Math.cos(angle) * radius,
        this.location.y + height,
        this.location.z + Math.sin(angle) * radius
      )
      
      cloudGroup.userData = {
        angle: angle,
        radius: radius,
        speed: Math.random() * 0.005 + 0.002,
        floatPhase: Math.random() * Math.PI * 2
      }
      
      this.scene.add(cloudGroup)
      this.clouds.push(cloudGroup)
    }
  }
  
  stop() {
    this.isActive = false
    this.clouds.forEach(cloud => {
      this.scene.remove(cloud)
      cloud.traverse(child => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) child.material.dispose()
      })
    })
    this.clouds = []
  }
  
  update() {
    if (!this.isActive) return
    
    const time = Date.now() * 0.001
    
    this.clouds.forEach(cloud => {
      const data = cloud.userData
      
      data.angle += data.speed
      
      cloud.position.x = this.location.x + Math.cos(data.angle) * data.radius
      cloud.position.z = this.location.z + Math.sin(data.angle) * data.radius
      cloud.position.y += Math.sin(time + data.floatPhase) * 0.01
    })
  }
}
