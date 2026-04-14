import * as THREE from 'three'

export function createChinaMapGeometry() {
  const geometry = new THREE.BufferGeometry()
  
  const vertices = []
  const indices = []
  const gridSize = 0.5
  const width = 70
  const height = 55
  
  for (let z = 0; z <= height; z += gridSize) {
    for (let x = 0; x <= width; x += gridSize) {
      const worldX = x - width / 2
      const worldZ = z - height / 2
      
      let y = -5
      
      const chinaShape = isInsideChina(x, z, width, height)
      if (chinaShape.inside) {
        y = chinaShape.height
      }
      
      vertices.push(worldX, y, worldZ)
    }
  }
  
  const segmentsX = width / gridSize
  const segmentsZ = height / gridSize
  
  for (let z = 0; z < segmentsZ; z++) {
    for (let x = 0; x < segmentsX; x++) {
      const a = z * (segmentsX + 1) + x
      const b = a + 1
      const c = a + segmentsX + 1
      const d = c + 1
      
      indices.push(a, c, b)
      indices.push(b, c, d)
    }
  }
  
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  
  return geometry
}

function isInsideChina(x, z, width, mapHeight) {
  const nx = x / width
  const nz = z / mapHeight
  
  let inside = false
  let height = 0
  
  const chinaOutline = [
    [0.02, 0.25],
    [0.05, 0.30],
    [0.08, 0.38],
    [0.10, 0.45],
    [0.12, 0.52],
    [0.15, 0.58],
    [0.18, 0.63],
    [0.22, 0.68],
    [0.26, 0.72],
    [0.30, 0.75],
    [0.35, 0.78],
    [0.40, 0.80],
    [0.45, 0.82],
    [0.50, 0.84],
    [0.55, 0.86],
    [0.60, 0.88],
    [0.65, 0.90],
    [0.70, 0.91],
    [0.75, 0.92],
    [0.80, 0.91],
    [0.85, 0.89],
    [0.88, 0.86],
    [0.91, 0.82],
    [0.93, 0.77],
    [0.95, 0.72],
    [0.96, 0.66],
    [0.97, 0.60],
    [0.97, 0.54],
    [0.96, 0.48],
    [0.95, 0.42],
    [0.93, 0.36],
    [0.90, 0.30],
    [0.87, 0.25],
    [0.83, 0.20],
    [0.78, 0.16],
    [0.73, 0.13],
    [0.68, 0.11],
    [0.63, 0.09],
    [0.58, 0.08],
    [0.53, 0.07],
    [0.48, 0.08],
    [0.43, 0.09],
    [0.38, 0.10],
    [0.33, 0.12],
    [0.28, 0.14],
    [0.23, 0.16],
    [0.18, 0.18],
    [0.14, 0.20],
    [0.10, 0.22],
    [0.06, 0.24],
    [0.02, 0.25]
  ]
  
  inside = isPointInPolygon(nx, nz, chinaOutline)
  
  const excludeTaiwan = [
    [0.92, 0.55],
    [0.96, 0.55],
    [0.96, 0.65],
    [0.92, 0.65]
  ]
  if (isPointInPolygon(nx, nz, excludeTaiwan)) {
    inside = false
  }
  
  const excludeHainan = [
    [0.68, 0.06],
    [0.78, 0.06],
    [0.78, 0.14],
    [0.68, 0.14]
  ]
  if (isPointInPolygon(nx, nz, excludeHainan)) {
    inside = false
  }
  
  if (inside) {
    height = 0.5
    
    if (nx > 0.10 && nx < 0.25 && nz > 0.55 && nz < 0.75) {
      height = 5 + Math.random() * 4
    }
    
    if (nx > 0.25 && nx < 0.40 && nz > 0.60 && nz < 0.85) {
      height = 4 + Math.random() * 3
    }
    
    if (nx > 0.40 && nx < 0.55 && nz > 0.65 && nz < 0.88) {
      height = 3 + Math.random() * 2.5
    }
    
    if (nx > 0.55 && nx < 0.70 && nz > 0.70 && nz < 0.90) {
      height = 2.5 + Math.random() * 2
    }
    
    if (nx > 0.70 && nx < 0.85 && nz > 0.75 && nz < 0.92) {
      height = 2 + Math.random() * 1.5
    }
    
    if (nx > 0.20 && nx < 0.35 && nz > 0.35 && nz < 0.55) {
      height = 3.5 + Math.random() * 2.5
    }
    
    if (nx > 0.35 && nx < 0.50 && nz > 0.40 && nz < 0.60) {
      height = 2.5 + Math.random() * 2
    }
    
    if (nx > 0.50 && nx < 0.65 && nz > 0.45 && nz < 0.65) {
      height = 2 + Math.random() * 1.5
    }
    
    if (nx > 0.65 && nx < 0.80 && nz > 0.50 && nz < 0.70) {
      height = 1.5 + Math.random() * 1
    }
    
    if (nx > 0.80 && nx < 0.95 && nz > 0.55 && nz < 0.75) {
      height = 1 + Math.random() * 0.8
    }
    
    if (nx > 0.05 && nx < 0.20 && nz > 0.30 && nz < 0.50) {
      height = 2.5 + Math.random() * 2
    }
    
    if (nx > 0.15 && nx < 0.30 && nz > 0.15 && nz < 0.35) {
      height = 2 + Math.random() * 1.5
    }
    
    if (nx > 0.30 && nx < 0.45 && nz > 0.10 && nz < 0.30) {
      height = 1.5 + Math.random() * 1
    }
    
    if (nx > 0.45 && nx < 0.60 && nz > 0.08 && nz < 0.25) {
      height = 1 + Math.random() * 0.8
    }
    
    if (nx > 0.60 && nx < 0.75 && nz > 0.06 && nz < 0.20) {
      height = 0.8 + Math.random() * 0.6
    }
    
    height += Math.sin(nx * Math.PI * 4) * 0.2 + Math.cos(nz * Math.PI * 3) * 0.2
  }
  
  return { inside, height }
}

function isPointInPolygon(x, z, polygon) {
  let inside = false
  const n = polygon.length
  
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = polygon[i][0], zi = polygon[i][1]
    const xj = polygon[j][0], zj = polygon[j][1]
    
    if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi) + xi)) {
      inside = !inside
    }
  }
  
  return inside
}

export function createChinaBorder() {
  const points = [
    [0.02, 0.25],
    [0.05, 0.30],
    [0.08, 0.38],
    [0.10, 0.45],
    [0.12, 0.52],
    [0.15, 0.58],
    [0.18, 0.63],
    [0.22, 0.68],
    [0.26, 0.72],
    [0.30, 0.75],
    [0.35, 0.78],
    [0.40, 0.80],
    [0.45, 0.82],
    [0.50, 0.84],
    [0.55, 0.86],
    [0.60, 0.88],
    [0.65, 0.90],
    [0.70, 0.91],
    [0.75, 0.92],
    [0.80, 0.91],
    [0.85, 0.89],
    [0.88, 0.86],
    [0.91, 0.82],
    [0.93, 0.77],
    [0.95, 0.72],
    [0.96, 0.66],
    [0.97, 0.60],
    [0.97, 0.54],
    [0.96, 0.48],
    [0.95, 0.42],
    [0.93, 0.36],
    [0.90, 0.30],
    [0.87, 0.25],
    [0.83, 0.20],
    [0.78, 0.16],
    [0.73, 0.13],
    [0.68, 0.11],
    [0.63, 0.09],
    [0.58, 0.08],
    [0.53, 0.07],
    [0.48, 0.08],
    [0.43, 0.09],
    [0.38, 0.10],
    [0.33, 0.12],
    [0.28, 0.14],
    [0.23, 0.16],
    [0.18, 0.18],
    [0.14, 0.20],
    [0.10, 0.22],
    [0.06, 0.24],
    [0.02, 0.25]
  ]
  
  const shape = new THREE.Shape()
  points.forEach((p, i) => {
    const x = (p[0] - 0.5) * 70
    const z = (p[1] - 0.5) * 55
    if (i === 0) {
      shape.moveTo(x, z)
    } else {
      shape.lineTo(x, z)
    }
  })
  
  return new THREE.ShapeGeometry(shape)
}

export function getProvinceBoundaries() {
  return [
    { name: "北京", center: { x: 5, y: 5, z: 15 } },
    { name: "上海", center: { x: 28, y: 3, z: 10 } },
    { name: "广东", center: { x: 20, y: 2, z: -5 } },
    { name: "四川", center: { x: -5, y: 4, z: 5 } },
    { name: "陕西", center: { x: 2, y: 5, z: 12 } },
    { name: "湖北", center: { x: 12, y: 4, z: 8 } },
    { name: "湖南", center: { x: 15, y: 3, z: 3 } },
    { name: "浙江", center: { x: 27, y: 3, z: 8 } },
    { name: "江苏", center: { x: 26, y: 4, z: 12 } },
    { name: "山东", center: { x: 20, y: 4, z: 18 } },
    { name: "河南", center: { x: 13, y: 4, z: 13 } }
  ]
}

export function geoToMapCoords(longitude, latitude) {
  const minLon = 73, maxLon = 135
  const minLat = 18, maxLat = 53
  
  const nx = (longitude - minLon) / (maxLon - minLon)
  const nz = (latitude - minLat) / (maxLat - minLat)
  
  const mapWidth = 70
  const mapHeight = 55
  
  const x = (nx - 0.5) * mapWidth
  const z = (nz - 0.5) * mapHeight
  
  return { x, z }
}
