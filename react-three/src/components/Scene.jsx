
import {useTexture} from "@react-three/drei"
import {React, useRef}  from "react"
import {useFrame, useThree} from "@react-three/fiber"
// import { CylinderGeometry } from "three";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import {OrbitControls} from "@react-three/drei"




function Cylinder(){

    const {clock} = useThree();

    const group = useRef()
    const mesh = useRef()

    const texture = useTexture("../../public/Group 1.png")
    texture.needsUpdate = true;

    useFrame((state,delta)=>{
        if (mesh.current) {
            mesh.current.rotation.y += delta;
        }
        

    })

    return(
        <group ref = {group} rotation = {[-0.1,0,0]} position = {[10,6,0]}>
            <mesh ref = {mesh}  >
            <cylinderGeometry args={[15,15,13,35,1,true,]}/>
            
            <meshStandardMaterial transparent side={THREE.DoubleSide} map = {texture} />
        </mesh>
        </group>
    )
}



function Scene(){
    return (
    <>
    {/* Lights */}
    <ambientLight intensity={1}/>

    <EffectComposer>
        <Bloom 
            mipmapBlur
            intensity = {3.0}
            luminanceThreshold = {0.0}
            luminanceSmoothing = {0.0}
            
        />
        
       

    </EffectComposer>
    
    <Cylinder />

    {/* Controls */}
    <OrbitControls enableDamping = {true} 
    enableZoom={false}  // optional, keep zoom disabled if you want
        enablePan={true}   // optional, disable panning
        minAzimuthAngle={0} // lock azimuth (Y rotation)
        maxAzimuthAngle={Math.PI}
        minPolarAngle={0}   // limit polar angle range
        maxPolarAngle={Math.PI} // allow full tilt around X 
    />
    </>
    )

}

export default Scene