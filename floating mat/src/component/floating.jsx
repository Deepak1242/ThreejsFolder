import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import { useTexture } from "@react-three/drei"

function FloatingCloth() {
  const meshRef = useRef()
  const texture = useTexture("../../public/logo.png")

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const geom = meshRef.current.geometry
    const pos = geom.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const wave = Math.sin(x * 2 + time) * 0.2 + Math.cos(y * 2 + time * 0.7) * 0.2
      pos.setZ(i, wave) // move vertices up/down
    }

    pos.needsUpdate = true
    geom.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[8, 6, 60, 40]} />
      <meshPhysicalMaterial color="white" side={THREE.DoubleSide} map={texture} sheen={6} />
    </mesh>
  )
}

export default function Floating() {
  return (
    <div className="h-[50vh] w-[50vw] ">
        <Canvas className = "transparent "camera={{ position: [0, 7, 4], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 0, 5]} intensity={2} />
      <FloatingCloth />
      {/* <OrbitControls /> */}
        </Canvas>
    </div>
  )
}
