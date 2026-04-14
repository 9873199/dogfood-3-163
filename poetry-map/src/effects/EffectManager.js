import * as THREE from 'three'
import { WaterfallEffect } from './WaterfallEffect.js'
import { BirdEffect } from './BirdEffect.js'
import { FlowerEffect } from './FlowerEffect.js'
import { MoonEffect } from './MoonEffect.js'
import { RainEffect } from './RainEffect.js'
import { SnowEffect } from './SnowEffect.js'
import { CloudEffect } from './CloudEffect.js'

export class EffectManager {
  constructor(scene) {
    this.scene = scene
    this.activeEffects = new Map()
    this.effectClasses = {
      waterfall: WaterfallEffect,
      bird: BirdEffect,
      flower: FlowerEffect,
      moon: MoonEffect,
      rain: RainEffect,
      snow: SnowEffect,
      cloud: CloudEffect,
      mountain: CloudEffect,
      water: RainEffect,
      wind: CloudEffect,
      desert: CloudEffect,
      sorrow: RainEffect,
      love: FlowerEffect,
      wine: MoonEffect,
      boat: WaterEffect,
      grass: FlowerEffect,
      fruit: FlowerEffect,
      palace: MoonEffect,
      city: CloudEffect,
      youth: BirdEffect,
      bamboo: FlowerEffect
    }
  }
  
  triggerEffect(effectType, location) {
    this.stopAllEffects()
    
    const EffectClass = this.effectClasses[effectType] || WaterfallEffect
    const effect = new EffectClass(this.scene, location)
    effect.start()
    this.activeEffects.set(effectType, effect)
  }
  
  stopAllEffects() {
    this.activeEffects.forEach((effect, type) => {
      effect.stop()
    })
    this.activeEffects.clear()
  }
  
  update() {
    this.activeEffects.forEach(effect => {
      effect.update()
    })
  }
}

class WaterEffect {
  constructor(scene, location) {
    this.scene = scene
    this.location = location
    this.particles = null
    this.isActive = false
  }
  
  start() {
    this.isActive = true
    const particleCount = 500
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const velocities = new Float32Array(particleCount * 3)
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = this.location.x + (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = this.location.y + 20
      positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 10
      
      velocities[i * 3] = (Math.random() - 0.5) * 0.1
      velocities[i * 3 + 1] = -Math.random() * 0.5 - 0.2
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.userData.velocities = velocities
    
    const material = new THREE.PointsMaterial({
      color: 0x4fc3f7,
      size: 0.3,
      transparent: true,
      opacity: 0.8
    })
    
    this.particles = new THREE.Points(geometry, material)
    this.scene.add(this.particles)
  }
  
  stop() {
    this.isActive = false
    if (this.particles) {
      this.scene.remove(this.particles)
      this.particles.geometry.dispose()
      this.particles.material.dispose()
      this.particles = null
    }
  }
  
  update() {
    if (!this.isActive || !this.particles) return
    
    const positions = this.particles.geometry.attributes.position.array
    const velocities = this.particles.geometry.userData.velocities
    
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3] += velocities[i * 3]
      positions[i * 3 + 1] += velocities[i * 3 + 1]
      positions[i * 3 + 2] += velocities[i * 3 + 2]
      
      if (positions[i * 3 + 1] < this.location.y - 5) {
        positions[i * 3] = this.location.x + (Math.random() - 0.5) * 10
        positions[i * 3 + 1] = this.location.y + 20
        positions[i * 3 + 2] = this.location.z + (Math.random() - 0.5) * 10
      }
    }
    
    this.particles.geometry.attributes.position.needsUpdate = true
  }
}
