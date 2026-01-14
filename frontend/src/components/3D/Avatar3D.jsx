import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { ANIMATION_STATES } from '../../utils/avatarAnimations';

// Main Avatar Model Component - Using React Three Fiber declarative syntax
const AvatarModel = ({ isTalking, expression, onLoaded }) => {
  const groupRef = useRef();
  const mouthRef = useRef();
  
  // Call onLoaded when component mounts
  useEffect(() => {
    if (onLoaded) {
      onLoaded();
    }
  }, [onLoaded]);
  
  // Animation frame for idle animations (breathing)
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      const breathing = 1 + Math.sin(time * 0.5) * 0.01;
      groupRef.current.scale.y = breathing;
    }
    
    // Animate mouth when talking
    if (mouthRef.current && isTalking) {
      const time = state.clock.elapsedTime;
      const mouthScale = 1 + Math.abs(Math.sin(time * 10)) * 0.5;
      mouthRef.current.scale.y = mouthScale;
    } else if (mouthRef.current && !isTalking) {
      mouthRef.current.scale.y = 1;
    }
  });

  // Handle expressions
  const mouthScaleX = expression === 'happy' ? 1.2 : 1;
  const mouthScaleY = expression === 'happy' ? 1.2 : 1;

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Head */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial 
          color={0xffdbac}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.8, 32]} />
        <meshStandardMaterial 
          color={0x4a90e2}
          roughness={0.6}
        />
      </mesh>
      
      {/* Hair */}
      <mesh position={[0, 1.35, 0]} scale={[1, 0.6, 1]}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial 
          color={0x8b4513}
          roughness={0.8}
        />
      </mesh>
      
      {/* Left Eye */}
      <mesh position={[-0.1, 1.25, 0.28]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color={0x000000} />
      </mesh>
      
      {/* Right Eye */}
      <mesh position={[0.1, 1.25, 0.28]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color={0x000000} />
      </mesh>
      
      {/* Mouth - animated when talking */}
      <mesh 
        ref={mouthRef}
        position={[0, 1.1, 0.28]} 
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[mouthScaleX, mouthScaleY, 1]}
      >
        <ringGeometry args={[0.03, 0.08, 32]} />
        <meshStandardMaterial color={0xff6b6b} />
      </mesh>
    </group>
  );
};

// Alternative: Load actual GLTF model with blend shapes support
const GLTFAvatar = ({ modelUrl, isTalking, expression, onLoaded, scale = 1.0, position = [0, -1, 0] }) => {
  const { scene, animations } = useGLTF(modelUrl);
  const groupRef = useRef();
  const mixerRef = useRef(null);
  const actionsRef = useRef({});
  const blendShapesRef = useRef({});
  
  // Find all meshes with morph targets (blend shapes) for facial expressions
  useEffect(() => {
    if (!scene) return;
    
    scene.traverse((child) => {
      if (child.isMesh && child.morphTargetInfluences) {
        // Store reference to mesh for expression control
        const meshName = child.name.toLowerCase();
        if (meshName.includes('head') || meshName.includes('face') || meshName.includes('body')) {
          blendShapesRef.current[child.name] = child;
        }
      }
    });
  }, [scene]);
  
  useEffect(() => {
    if (animations && animations.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(scene);
      animations.forEach((clip) => {
        const action = mixerRef.current.clipAction(clip);
        actionsRef.current[clip.name.toLowerCase()] = action;
      });
    }
    
    if (onLoaded) {
      onLoaded();
    }
  }, [animations, scene, onLoaded]);

  useFrame((state, delta) => {
    if (mixerRef.current) {
      mixerRef.current.update(delta);
    }
  });

  // Handle animations
  useEffect(() => {
    if (!mixerRef.current || !actionsRef.current) return;
    
    if (isTalking) {
      // Try to find talking animation
      const talkAnimations = ['talking', 'talk', 'speak', 'mouth', 'viseme'];
      const talkAction = talkAnimations.find(name => actionsRef.current[name]);
      
      if (talkAction) {
        Object.values(actionsRef.current).forEach(action => action.stop());
        actionsRef.current[talkAction].reset().play();
      }
    } else {
      // Try to find idle animation
      const idleAnimations = ['idle', 'breathing', 'rest', 'default'];
      const idleAction = idleAnimations.find(name => actionsRef.current[name]);
      
      if (idleAction) {
        Object.values(actionsRef.current).forEach(action => action.stop());
        actionsRef.current[idleAction].reset().play();
      }
    }
  }, [isTalking]);

  // Handle facial expressions using blend shapes
  useEffect(() => {
    if (!blendShapesRef.current || Object.keys(blendShapesRef.current).length === 0) return;
    
    Object.values(blendShapesRef.current).forEach((mesh) => {
      if (!mesh.morphTargetInfluences) return;
      
      // Apply expression based on blend shape names
      // This is a simplified version - adjust based on your model's blend shape names
      for (let i = 0; i < mesh.morphTargetInfluences.length; i++) {
        const targetName = mesh.morphTargetDictionary 
          ? Object.keys(mesh.morphTargetDictionary).find(
              key => mesh.morphTargetDictionary[key] === i
            )?.toLowerCase() || ''
          : '';
        
        if (expression === 'happy') {
          if (targetName.includes('smile') || targetName.includes('happy')) {
            mesh.morphTargetInfluences[i] = 1.0;
          } else {
            mesh.morphTargetInfluences[i] = 0;
          }
        } else if (expression === 'listening') {
          if (targetName.includes('listen') || targetName.includes('attention')) {
            mesh.morphTargetInfluences[i] = 0.5;
          } else {
            mesh.morphTargetInfluences[i] = 0;
          }
        } else {
          // Neutral - reset all
          mesh.morphTargetInfluences[i] = 0;
        }
      }
    });
  }, [expression]);

  return (
    <primitive 
      ref={groupRef}
      object={scene} 
      position={position}
      scale={[scale, scale, scale]}
    />
  );
};

// Main Avatar3D Component
const Avatar3D = ({ 
  isTalking = false, 
  expression = 'neutral', 
  modelUrl = null, 
  onLoaded,
  scale = 1.0,
  position = [0, -1, 0],
  cameraPosition = [0, 0, 3],
  cameraFov = 50,
  autoRotate = true,
  autoRotateSpeed = 0.5
}) => {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov: cameraFov }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#ffffff" />
      
      <Suspense fallback={null}>
        {modelUrl ? (
          <GLTFAvatar 
            modelUrl={modelUrl}
            isTalking={isTalking}
            expression={expression}
            onLoaded={onLoaded}
            scale={scale}
            position={position}
          />
        ) : (
          <AvatarModel 
            isTalking={isTalking}
            expression={expression}
            onLoaded={onLoaded}
          />
        )}
      </Suspense>
      
      <OrbitControls 
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
      />
      
      <Environment preset="sunset" />
    </Canvas>
  );
};

export default Avatar3D;
