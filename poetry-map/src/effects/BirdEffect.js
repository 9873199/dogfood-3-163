import * as THREE from 'three'

export class BirdEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.birds = []
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    this.createBirds()
  }
  
  createBirds() {
    const birdCount = 20
    
    for (let i = 0; i < birdCount; i++) {
      const birdGroup = new THREE.Group()
      
      const bodyGeometry = new THREE.ConeGeometry(0.3, 1, 8)
      const bodyMaterial = new THREE.MeshPhongMaterial({
        color: i % 2 === 0 ? 0xffd700 : 0xffffff
      })
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
      body.rotation.x = Math.PI / 2
      birdGroup.add(body)
      
      const wingGeometry = new THREE.PlaneGeometry(1.5, 0.3)
      const wingMaterial = new THREE.MeshPhongMaterial({
        color: i % 2 === 0 ? 0xffd700 : 0xffffff,
        side: THREE.DoubleSide
      })
      
      const leftWing = new THREE.Mesh(wingGeometry, wingMaterial)
      leftWing.position.x = -0.75
      leftWing.name = 'leftWing'
      birdGroup.add(leftWing)
      
      const rightWing = new THREE.Mesh(wingGeometry, wingMaterial)
      rightWing.position.x = 0.75
      rightWing.name = 'rightWing'
      birdGroup.add(rightWing)
      
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 15 + 5
      const height = Math.random() * 10 + 5
      
      birdGroup.position.set(
        this.location.x + Math.cos(angle) * radius,
        this.location.y + height,
        this.location.z + Math.sin(angle) * radius
      )
      
      birdGroup.userData = {
        angle: angle,
        radius: radius,
        height: height,
        speed: Math.random() * 0.02 + 0.01,
        wingPhase: Math.random() * Math.PI * 2
      }
      
      this.scene.add(birdGroup)
      this.birds.push(birdGroup)
    }
  }
  
  stop() {
    this.isActive = false
    this.birds.forEach(bird => {
      this.scene.remove(bird)
      bird.traverse(child => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) child.material.dispose()
      })
    })
    this.birds = []
  }
  
  update() {
    if (!this.isActive) return
    
    const time = Date.now() * 0.001
    
    this.birds.forEach(bird => {
      const data = bird.userData
      
      data.angle += data.speed
      
      bird.position.x = this.location.x + Math.cos(data.angle) * data.radius
      bird.position.z = this.location.z + Math.sin(data.angle) * data.radius
      bird.position.y = this.location.y + data.height + Math.sin(time * 2 + data.wingPhase) * 2
      
      bird.rotation.y = -data.angle + Math.PI / 2
      
      const wingAngle = Math.sin(time * 15 + data.wingPhase) * 0.5
      const leftWing = bird.getObjectByName('leftWing')
      const rightWing = bird.getObjectByName('rightWing')
      
      if (leftWing) leftWing.rotation.z = wingAngle
      if (rightWing) rightWing.rotation.z = -wingAngle
    })
  }
}
