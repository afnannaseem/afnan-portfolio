import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { reducedMotion } from '../../lib/store'

// A loose ring of fine particles that gives the scene depth.
export default function Dust({ count = 700 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 10
      const a = Math.random() * Math.PI * 2
      p[i * 3] = Math.cos(a) * r
      p[i * 3 + 1] = (Math.random() - 0.5) * 12
      p[i * 3 + 2] = Math.sin(a) * r
    }
    return p
  }, [count])

  useFrame((state) => {
    if (!reducedMotion) ref.current.rotation.y = state.clock.elapsedTime * 0.012
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#efe6da" size={0.03} transparent opacity={0.45} depthWrite={false} />
    </points>
  )
}
