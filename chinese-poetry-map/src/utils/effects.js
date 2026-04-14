import * as THREE from 'three'

// 将经纬度转换为3D坐标
const latLonToVector3 = (lat, lon, radius = 100) => {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 90) * (Math.PI / 180)
  
  const x = radius * Math.sin(phi) * Math.cos(theta)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  
  return new THREE.Vector3(x, y, z)
}

// 瀑布特效
export const createWaterfallEffect = (scene, coordinates) => {
  const position = latLonToVector3(coordinates.lat, coordinates.lon, 102)
  const particles = []
  const particleCount = 500
  
  // 创建粒子几何体
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particleCount * 3)
  const velocities = []
  const lifetimes = []
  
  for (let i = 0; i < particleCount; i++) {
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 10,
      Math.random() * 20,
      (Math.random() - 0.5) * 10
    )
    const pos = position.clone().add(offset)
    
    positions[i * 3] = pos.x
    positions[i * 3 + 1] = pos.y
    positions[i * 3 + 2] = pos.z
    
    velocities.push({
      x: (Math.random() - 0.5) * 0.5,
      y: -Math.random() * 2 - 1,
      z: (Math.random() - 0.5) * 0.5
    })
    
    lifetimes.push(Math.random() * 100)
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  
  // 创建材质
  const material = new THREE.PointsMaterial({
    color: 0x88ccff,
    size: 3,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  })
  
  const particleSystem = new THREE.Points(geometry, material)
  scene.add(particleSystem)
  
  // 添加水雾效果
  const mistGeometry = new THREE.SphereGeometry(15, 16, 16)
  const mistMaterial = new THREE.MeshBasicMaterial({
    color: 0xaaddff,
    transparent: true,
    opacity: 0.2
  })
  const mist = new THREE.Mesh(mistGeometry, mistMaterial)
  mist.position.copy(position)
  mist.position.y -= 20
  scene.add(mist)
  
  // 动画
  let animationId
  const animate = () => {
    animationId = requestAnimationFrame(animate)
    
    const positions = particleSystem.geometry.attributes.position.array
    
    for (let i = 0; i < particleCount; i++) {
      lifetimes[i]--
      
      if (lifetimes[i] <= 0) {
        // 重置粒子
        const offset = new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          Math.random() * 20,
          (Math.random() - 0.5) * 10
        )
        const pos = position.clone().add(offset)
        
        positions[i * 3] = pos.x
        positions[i * 3 + 1] = pos.y
        positions[i * 3 + 2] = pos.z
        
        lifetimes[i] = 100
      } else {
        // 更新位置
        positions[i * 3] += velocities[i].x
        positions[i * 3 + 1] += velocities[i].y
        positions[i * 3 + 2] += velocities[i].z
        
        // 添加重力
        velocities[i].y -= 0.05
      }
    }
    
    particleSystem.geometry.attributes.position.needsUpdate = true
    
    // 水雾呼吸效果
    mist.scale.setScalar(1 + Math.sin(Date.now() * 0.002) * 0.1)
    mist.material.opacity = 0.15 + Math.sin(Date.now() * 0.003) * 0.05
  }
  
  animate()
  
  return {
    cleanup: () => {
      cancelAnimationFrame(animationId)
      scene.remove(particleSystem)
      scene.remove(mist)
      geometry.dispose()
      material.dispose()
      mistGeometry.dispose()
      mistMaterial.dispose()
    }
  }
}

// 飞鸟特效
export const createBirdEffect = (scene, coordinates) => {
  const position = latLonToVector3(coordinates.lat, coordinates.lon, 102)
  const birds = []
  const birdCount = 15
  
  // 创建鸟的形状
  const birdShape = new THREE.Shape()
  birdShape.moveTo(0, 0)
  birdShape.lineTo(-2, 1)
  birdShape.lineTo(0, -1)
  birdShape.lineTo(2, 1)
  birdShape.lineTo(0, 0)
  
  const birdGeometry = new THREE.ShapeGeometry(birdShape)
  const birdMaterial = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9
  })
  
  for (let i = 0; i < birdCount; i++) {
    const bird = new THREE.Mesh(birdGeometry, birdMaterial.clone())
    
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 30,
      Math.random() * 20 + 10,
      (Math.random() - 0.5) * 30
    )
    
    bird.position.copy(position).add(offset)
    bird.userData = {
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.5,
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.5
      ),
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.5
    }
    
    scene.add(bird)
    birds.push(bird)
  }
  
  // 动画
  let animationId
  const animate = () => {
    animationId = requestAnimationFrame(animate)
    const time = Date.now() * 0.001
    
    birds.forEach((bird, index) => {
      const data = bird.userData
      
      // 飞行轨迹 - 螺旋上升
      const angle = time * data.speed + data.phase
      const radius = 20 + Math.sin(time * 0.5 + index) * 10
      
      bird.position.x += Math.cos(angle) * 0.3 * data.speed
      bird.position.z += Math.sin(angle) * 0.3 * data.speed
      bird.position.y += Math.sin(time * 2 + index) * 0.1
      
      // 朝向飞行方向
      bird.rotation.z = Math.sin(time * 10 + index) * 0.3
      bird.rotation.y = -angle
      
      // 翅膀扇动效果（缩放）
      const wingScale = 1 + Math.sin(time * 15 + index) * 0.3
      bird.scale.set(1, wingScale, 1)
      
      // 淡出效果
      const distance = bird.position.distanceTo(position)
      bird.material.opacity = Math.max(0, 0.9 - distance * 0.01)
      
      // 重置位置
      if (distance > 80 || bird.material.opacity <= 0) {
        const offset = new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          Math.random() * 15 + 5,
          (Math.random() - 0.5) * 20
        )
        bird.position.copy(position).add(offset)
        bird.material.opacity = 0.9
      }
    })
  }
  
  animate()
  
  return {
    cleanup: () => {
      cancelAnimationFrame(animationId)
      birds.forEach(bird => {
        scene.remove(bird)
      })
      birdGeometry.dispose()
      birdMaterial.dispose()
    }
  }
}

// 花瓣飘落特效
export const createPetalEffect = (scene, coordinates) => {
  const position = latLonToVector3(coordinates.lat, coordinates.lon, 102)
  const petals = []
  const petalCount = 100
  
  // 创建花瓣几何体
  const petalGeometry = new THREE.PlaneGeometry(2, 2)
  const petalColors = [0xffb7c5, 0xffc0cb, 0xff69b4, 0xff1493, 0xdb7093]
  
  for (let i = 0; i < petalCount; i++) {
    const color = petalColors[Math.floor(Math.random() * petalColors.length)]
    const material = new THREE.MeshBasicMaterial({
      color: color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    })
    
    const petal = new THREE.Mesh(petalGeometry, material)
    
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 40,
      Math.random() * 30 + 20,
      (Math.random() - 0.5) * 40
    )
    
    petal.position.copy(position).add(offset)
    petal.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    )
    
    petal.userData = {
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.3,
        -Math.random() * 0.5 - 0.2,
        (Math.random() - 0.5) * 0.3
      ),
      rotationSpeed: new THREE.Vector3(
        (Math.random() - 0.5) * 0.1,
        (Math.random() - 0.5) * 0.1,
        (Math.random() - 0.5) * 0.1
      ),
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.5 + Math.random() * 0.5
    }
    
    scene.add(petal)
    petals.push(petal)
  }
  
  // 动画
  let animationId
  const animate = () => {
    animationId = requestAnimationFrame(animate)
    const time = Date.now() * 0.001
    
    petals.forEach((petal, index) => {
      const data = petal.userData
      
      // 飘落运动
      petal.position.add(data.velocity)
      
      // 左右摇摆
      petal.position.x += Math.sin(time * data.swaySpeed + data.swayPhase) * 0.1
      
      // 旋转
      petal.rotation.x += data.rotationSpeed.x
      petal.rotation.y += data.rotationSpeed.y
      petal.rotation.z += data.rotationSpeed.z
      
      // 重置
      if (petal.position.y < position.y - 30) {
        petal.position.copy(position).add(new THREE.Vector3(
          (Math.random() - 0.5) * 40,
          Math.random() * 20 + 20,
          (Math.random() - 0.5) * 40
        ))
        petal.material.opacity = 0.8
      }
      
      // 渐隐
      if (petal.position.y < position.y) {
        petal.material.opacity = Math.max(0, 0.8 - (position.y - petal.position.y) * 0.02)
      }
    })
  }
  
  animate()
  
  return {
    cleanup: () => {
      cancelAnimationFrame(animationId)
      petals.forEach(petal => {
        scene.remove(petal)
        petal.material.dispose()
      })
      petalGeometry.dispose()
    }
  }
}

// 笔墨扩散特效
export const createInkEffect = (scene, coordinates) => {
  const position = latLonToVector3(coordinates.lat, coordinates.lon, 102)
  const inkDrops = []
  const dropCount = 20
  
  // 创建墨滴
  for (let i = 0; i < dropCount; i++) {
    const geometry = new THREE.CircleGeometry(1, 32)
    const material = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    })
    
    const drop = new THREE.Mesh(geometry, material)
    
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 20,
      Math.random() * 10,
      (Math.random() - 0.5) * 20
    )
    
    drop.position.copy(position).add(offset)
    drop.lookAt(position)
    
    drop.userData = {
      maxScale: 5 + Math.random() * 10,
      growthSpeed: 0.05 + Math.random() * 0.05,
      delay: Math.random() * 100,
      phase: 'waiting'
    }
    
    scene.add(drop)
    inkDrops.push(drop)
  }
  
  // 添加墨线效果
  const lineCount = 10
  const lines = []
  
  for (let i = 0; i < lineCount; i++) {
    const points = []
    const segments = 20
    const startOffset = new THREE.Vector3(
      (Math.random() - 0.5) * 15,
      Math.random() * 15,
      (Math.random() - 0.5) * 15
    )
    
    for (let j = 0; j < segments; j++) {
      const point = position.clone().add(startOffset).add(new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        -j * 2,
        (Math.random() - 0.5) * 5
      ))
      points.push(point)
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points)
    const material = new THREE.LineBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0.4
    })
    
    const line = new THREE.Line(geometry, material)
    scene.add(line)
    lines.push(line)
  }
  
  // 动画
  let animationId
  let frameCount = 0
  
  const animate = () => {
    animationId = requestAnimationFrame(animate)
    frameCount++
    
    inkDrops.forEach(drop => {
      const data = drop.userData
      
      if (data.phase === 'waiting') {
        if (frameCount > data.delay) {
          data.phase = 'growing'
        }
      } else if (data.phase === 'growing') {
        const currentScale = drop.scale.x
        if (currentScale < data.maxScale) {
          const newScale = currentScale + data.growthSpeed
          drop.scale.setScalar(newScale)
          drop.material.opacity = Math.max(0, 0.6 - (newScale / data.maxScale) * 0.4)
        } else {
          data.phase = 'fading'
        }
      } else if (data.phase === 'fading') {
        drop.material.opacity -= 0.005
        if (drop.material.opacity <= 0) {
          drop.scale.setScalar(0.1)
          drop.material.opacity = 0.6
          data.phase = 'waiting'
          data.delay = frameCount + Math.random() * 60
        }
      }
    })
    
    // 墨线流动效果
    lines.forEach((line, index) => {
      const positions = line.geometry.attributes.position.array
      
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= 0.1 // 向下流动
        
        // 添加一些随机摆动
        positions[i] += Math.sin(frameCount * 0.05 + index) * 0.02
      }
      
      line.geometry.attributes.position.needsUpdate = true
      
      // 重置
      if (positions[1] < position.y - 30) {
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] = position.x + (Math.random() - 0.5) * 15
          positions[i + 1] = position.y + Math.random() * 15
          positions[i + 2] = position.z + (Math.random() - 0.5) * 15
        }
      }
    })
  }
  
  animate()
  
  return {
    cleanup: () => {
      cancelAnimationFrame(animationId)
      inkDrops.forEach(drop => {
        scene.remove(drop)
        drop.geometry.dispose()
        drop.material.dispose()
      })
      lines.forEach(line => {
        scene.remove(line)
        line.geometry.dispose()
        line.material.dispose()
      })
    }
  }
}
