import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"
import { useTexture } from "@react-three/drei"

function Mesh(){

  const mat = useRef();

  useFrame((state,delta) => {
    mat.current.uniforms.u_time.value += delta;
  })

  const vertexShader = `
  uniform float u_time;
  varying vec3 vPosition;
  varying vec2 vUv;

  void main() {
 
  vPosition = position;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
  `
  const fragmentShader = `
  uniform float u_time;
  varying vec3 vPosition;
  varying vec2 vUv;
  
  void main(){
   // !! Stripe Pattern
  // float a = sin(vUv.x * 20.0);
  // vec3 color = vec3(a);
  // gl_FragColor = vec4(color, 1.0);
  
  // !! Circular Pattern

  // float a = length(vUv - 0.5);

  // vec3 color = vec3(a);

  // gl_FragColor = vec4(color, 1.0);

  // !! Checker Pattern with sin and cos

  // float a = sin((vUv.x - 0.5) * 20.0 ) + cos((vUv.y - 0.5) * 20.0 );

  // vec3 color = vec3(a);

  // gl_FragColor = vec4(color, 1.0);

  // !! Checker Pattern with sin and cos

  float a = sin((vUv.x + u_time) * 10.0);

  // vec3 color = vec3(a,a,a);

 // ?? go colors 
  // vec3 color = vec3(a, 1.0, 1.0- a);


 // ?? go rainbow
  // vec3 color = vec3(mod(sin((vUv.x + u_time) * 10.0),1.0), mod(sin((vUv.y + u_time) * 10.0),0.5), mod(cos((vUv.x + vUv.y + u_time) * 10.0),0.5));
  // gl_FragColor = vec4(color, 1.0);

  //!! continous rings


  // float ring = sin(length(vUv - 0.5 ) * 10.0 + u_time);
  // vec3 color =  vec3(ring,ring,ring); 
  // gl_FragColor = vec4(color, 1.0);

  //!! water ripple

  vec2 center = vec2(0.5, 0.5);
  float dist = length(vUv - center);
  // Add time to make ripples move outward
  float ripples = sin(dist * 20.0 - u_time * 5.0);
  // Make the ripples fade as they get farther from center
  float falloff = 1.0 - dist;
  ripples *= falloff;
  // ripples = ripples * 0.5 + 0.5;
  gl_FragColor = vec4(vec3(ripples), 1.0);


  }
  
  `

  return <mesh >
    <planeGeometry args={[7,7,32,32]} rotation={[-Math.PI/2,0,0]} />
    <shaderMaterial 
    ref={mat}

      side={THREE.DoubleSide}

      uniforms = {{u_time : {value : 0}}}
      vertexShader = { vertexShader }
      fragmentShader = { fragmentShader }
    
     />
  </mesh>
}



export default function Floating() {


  return (
    <div className="h-[100vh] w-[100vw] ">
        <Canvas className = "transparent "camera={{ position: [0, 0, 6], fov: 70 }}>

      <Mesh />
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 0, 5]} intensity={2} />
      <OrbitControls />
        </Canvas>
    </div>
  )
}
