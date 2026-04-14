import * as THREE from 'three'

export class EffectManager {
  constructor(scene) {
    this.scene = scene
    this.activeEffects = new Map()
  }

  playEffect(type, position) {
    this.stopEffect(type)
    
    switch(type) {
      case 'waterfall':
        this.createWaterfallEffect(position)
        break
      case 'birds':
        this.createBirdsEffect(position)
        break
      case 'petals':
        this.createPetalsEffect(position)
        break
      case 'ink':
        this.createInkEffect(position)
        break
      default:
        this.createWaterfallEffect(position)
    }
  }

  stopEffect(type) {
    if (this.activeEffects.has(type)) {
      const effect = this.activeEffects.get(type)
      if (effect.particles) {
        this.scene.remove(effect.particles)
      }
      if (effect.group) {
        this.scene.remove(effect.group)
      }
      if (effect.interval) {
        clearInterval(effect.interval)
      }
      this.activeEffects.delete(type)
    }
  }

  createWaterfallEffect(position) {
    const particleCount = 2000
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = []
    const sizes = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = position[0] + (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = 12 + Math.random() * 15
      positions[i * 3 + 2] = position[1] + (Math.random() - 0.5) * 15
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.08,
        y: -0.12 - Math.random() * 0.08,
        z: (Math.random() - 0.5) * 0.08
      })
      sizes[i] = Math.random() * 3 + 1
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      color: 0x99ddff,
      transparent: true,
      opacity: 0.25,
      size: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })

    const particles = new THREE.Points(geometry, material)
    this.scene.add(particles)

    this.activeEffects.set('waterfall', {
      particles,
      velocities,
      particleCount,
      baseY: position[1] + 8,
      baseX: position[0],
      baseZ: position[1]
    })
  }

  createBirdsEffect(position) {
    const birdGroup = new THREE.Group()
    const birds = []

    for (let i = 0; i < 40; i++) {
      const bird = this.createBird()
      bird.position.set(
        position[0] + (Math.random() - 0.5) * 30,
        4 + Math.random() * 12,
        position[1] + (Math.random() - 0.5) * 30
      )
      bird.userData = {
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.02,
        radius: 5 + Math.random() * 10,
        centerX: position[0] + (Math.random() - 0.5) * 10,
        centerZ: position[1] + (Math.random() - 0.5) * 10
      }
      bird.material.transparent = true
      bird.material.opacity = 0.4
      birds.push(bird)
      birdGroup.add(bird)
    }

    this.scene.add(birdGroup)
    this.activeEffects.set('birds', { group: birdGroup, birds })
  }

  createBird() {
    const group = new THREE.Group()
    const bodyGeometry = new THREE.SphereGeometry(0.08, 8, 8)
    const bodyMaterial = new THREE.MeshBasicMaterial({ color: 0x1a1a1a })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    group.add(body)

    const wingShape = new THREE.Shape()
    wingShape.moveTo(0, 0)
    wingShape.quadraticCurveTo(0.15, 0.05, 0.3, 0)
    wingShape.quadraticCurveTo(0.15, -0.02, 0, 0)
    
    const wingGeometry = new THREE.ShapeGeometry(wingShape)
    const wingMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x2a2a2a,
      side: THREE.DoubleSide
    })
    
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial)
    leftWing.position.set(-0.05, 0, 0)
    leftWing.userData.offset = 0
    group.add(leftWing)

    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial)
    rightWing.position.set(0.05, 0, 0)
    rightWing.rotation.y = Math.PI
    rightWing.userData.offset = Math.PI
    group.add(rightWing)

    group.userData.leftWing = leftWing
    group.userData.rightWing = rightWing

    return group
  }

  createPetalsEffect(position) {
    const particleCount = 1500
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const rotations = []
    const velocities = []

    const colors = [0xffb6c1, 0xffc0cb, 0xff9cad, 0xffb6c1]

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = position[0] + (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = 8 + Math.random() * 15
      positions[i * 3 + 2] = position[1] + (Math.random() - 0.5) * 40
      
      rotations.push({
        x: Math.random() * Math.PI,
        y: Math.random() * Math.PI,
        z: Math.random() * Math.PI,
        speedX: (Math.random() - 0.5) * 0.02,
        speedY: (Math.random() - 0.5) * 0.03,
        speedZ: (Math.random() - 0.5) * 0.02
      })
      velocities.push({
        x: (Math.random() - 0.5) * 0.03,
        y: -0.015 - Math.random() * 0.015,
        z: (Math.random() - 0.5) * 0.03
      })
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: colors[Math.floor(Math.random() * colors.length)],
      transparent: true,
      opacity: 0.2,
      size: 0.18,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    })

    const particles = new THREE.Points(geometry, material)
    this.scene.add(particles)

    this.activeEffects.set('petals', {
      particles,
      velocities,
      rotations,
      particleCount,
      baseX: position[0],
      baseZ: position[1]
    })
  }

  createInkEffect(position) {
    const group = new THREE.Group()
    const rings = []

    for (let i = 0; i < 25; i++) {
      const ringGeometry = new THREE.RingGeometry(0.2, 0.3, 32)
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x2a2a3a,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      ring.rotation.x = -Math.PI / 2
      ring.position.set(
        position[0] + (Math.random() - 0.5) * 20,
        0.7,
        position[1] + (Math.random() - 0.5) * 20
      )
      ring.userData = {
        scale: 0.1,
        maxScale: 8 + Math.random() * 8,
        speed: 0.003 + Math.random() * 0.003
      }
      rings.push(ring)
      group.add(ring)
    }

    const dropletGeometry = new THREE.SphereGeometry(0.15, 16, 16)
    const dropletMaterial = new THREE.MeshBasicMaterial({
      color: 0x1a1a2a,
      transparent: true,
      opacity: 0.3
    })

    const interval = setInterval(() => {
      const droplet = new THREE.Mesh(dropletGeometry, dropletMaterial)
      droplet.position.set(
        position[0] + (Math.random() - 0.5) * 25,
        10,
        position[1] + (Math.random() - 0.5) * 25
      )
      droplet.userData = { falling: true, speed: 0.08 }
      group.add(droplet)
    }, 200)

    this.scene.add(group)
    this.activeEffects.set('ink', { group, rings, interval })
  }

  update() {
    this.activeEffects.forEach((effect, type) => {
      switch(type) {
        case 'waterfall':
          this.updateWaterfall(effect)
          break
        case 'birds':
          this.updateBirds(effect)
          break
        case 'petals':
          this.updatePetals(effect)
          break
        case 'ink':
          this.updateInk(effect)
          break
      }
    })
  }

  updateWaterfall(effect) {
    const positions = effect.particles.geometry.attributes.position.array
    
    for (let i = 0; i < effect.particleCount; i++) {
      positions[i * 3] += effect.velocities[i].x
      positions[i * 3 + 1] += effect.velocities[i].y
      positions[i * 3 + 2] += effect.velocities[i].z

      if (positions[i * 3 + 1] < effect.baseY - 2) {
        positions[i * 3] = effect.baseX + (Math.random() - 0.5) * 3
        positions[i * 3 + 1] = effect.baseY + 5 + Math.random() * 3
        positions[i * 3 + 2] = effect.baseZ + (Math.random() - 0.5) * 1.5
      }
    }
    
    effect.particles.geometry.attributes.position.needsUpdate = true
  }

  updateBirds(effect) {
    const time = Date.now() * 0.001
    
    effect.birds.forEach(bird => {
      const data = bird.userData
      data.phase += data.speed
      
      bird.position.x = data.centerX + Math.cos(data.phase) * data.radius
      bird.position.z = data.centerZ + Math.sin(data.phase * 0.7) * data.radius * 0.7
      bird.position.y += Math.sin(data.phase * 3) * 0.01
      bird.rotation.y = data.phase + Math.PI / 2

      const wingFlap = Math.sin(time * 10 + bird.userData.leftWing.userData.offset) * 0.5
      bird.userData.leftWing.rotation.z = wingFlap
      bird.userData.rightWing.rotation.z = -wingFlap
    })
  }

  updatePetals(effect) {
    const positions = effect.particles.geometry.attributes.position.array

    for (let i = 0; i < effect.particleCount; i++) {
      positions[i * 3] += effect.velocities[i].x + Math.sin(Date.now() * 0.001 + i) * 0.005
      positions[i * 3 + 1] += effect.velocities[i].y
      positions[i * 3 + 2] += effect.velocities[i].z

      if (positions[i * 3 + 1] < 0.5) {
        positions[i * 3] = effect.baseX + (Math.random() - 0.5) * 8
        positions[i * 3 + 1] = 6 + Math.random() * 4
        positions[i * 3 + 2] = effect.baseZ + (Math.random() - 0.5) * 8
      }
    }

    effect.particles.geometry.attributes.position.needsUpdate = true
  }

  updateInk(effect) {
    effect.rings.forEach(ring => {
      if (ring.userData.scale < ring.userData.maxScale) {
        ring.userData.scale += ring.userData.speed
        ring.scale.set(ring.userData.scale, ring.userData.scale, 1)
        ring.material.opacity = Math.max(0, 0.8 - (ring.userData.scale / ring.userData.maxScale) * 0.8)
      }
    })

    effect.group.children.forEach(child => {
      if (child.userData.falling) {
        child.position.y -= child.userData.speed
        child.userData.speed += 0.005
        if (child.position.y < 0.7) {
          child.userData.falling = false
          child.material.opacity = 0
        }
      }
    })
  }
}
