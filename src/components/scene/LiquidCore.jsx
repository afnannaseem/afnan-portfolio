import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { noiseGLSL } from './noise.glsl.js'
import { store, alignProgress, easeInOutCubic, smoothstep, reducedMotion } from '../../lib/store'

// A chrome sphere whose surface is displaced by noise in the vertex shader,
// with normals rebuilt from neighbouring samples and a thin-film sheen at grazing angles.
export default function LiquidCore({ detail = 110 }) {
  const mesh = useRef()
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uAmp: { value: 0 }, uMouse: { value: new THREE.Vector2() } }),
    [],
  )

  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: '#d9d4cc',
      metalness: 1,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2,
    })
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms)
      shader.vertexShader = noiseGLSL + '\n' + shader.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `vec3 pw = warp(position);
           vec3 tg = normalize(cross(normal, abs(normal.y) > .99 ? vec3(1.,0.,0.) : vec3(0.,1.,0.)));
           vec3 bt = normalize(cross(normal, tg));
           float e = .012;
           vec3 pa = warp(position + tg * e);
           vec3 pb = warp(position + bt * e);
           vec3 objectNormal = normalize(cross(pa - pw, pb - pw));
           if (dot(objectNormal, normal) < 0.) objectNormal = -objectNormal;`,
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = pw;')
      shader.fragmentShader = 'uniform float uTime;\n' + shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `float fr = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 1.6);
         vec3 film = .5 + .5 * cos(6.2831 * (fr * 1.1 + vec3(0., .33, .67)) + uTime * .25);
         outgoingLight = mix(outgoingLight, outgoingLight * film * 1.6 + film * .06, .38 * fr + .06);
         #include <opaque_fragment>`,
      )
    }
    return m
  }, [uniforms])

  const mouse = useRef({ x: 0, y: 0 })
  useFrame((state, dt) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime
    const a = easeInOutCubic(smoothstep(0.32, 0.9, alignProgress()))
    const { size } = state
    const tx = store.mouseX < 0 ? 0 : store.mouseX / size.width - 0.5
    const ty = store.mouseY < 0 ? 0 : store.mouseY / size.height - 0.5
    mouse.current.x += (tx - mouse.current.x) * Math.min(1, dt * 2)
    mouse.current.y += (ty - mouse.current.y) * Math.min(1, dt * 2)
    uniforms.uTime.value = t
    uniforms.uAmp.value = (0.3 - 0.16 * a) * Math.min(1, state.clock.elapsedTime / 1.4)
    uniforms.uMouse.value.set(mouse.current.x, mouse.current.y)
    mesh.current.rotation.y = t * 0.1
    mesh.current.scale.setScalar(1 - 0.25 * a)
  })

  return (
    <mesh ref={mesh} material={material}>
      <icosahedronGeometry args={[1.1, detail]} />
    </mesh>
  )
}
