// Animation utilities for 3D avatar
import * as THREE from 'three';

export const ANIMATION_STATES = {
  IDLE: 'idle',
  TALKING: 'talking',
  LISTENING: 'listening',
  HAPPY: 'happy',
  NEUTRAL: 'neutral'
};

// Create breathing animation (subtle scale up/down)
export const createBreathingAnimation = (mesh, speed = 0.002) => {
  let time = 0;
  const originalScale = mesh.scale.clone();
  
  const animate = () => {
    time += speed;
    const scale = 1 + Math.sin(time) * 0.02; // 2% scale variation
    mesh.scale.set(
      originalScale.x * scale,
      originalScale.y * scale,
      originalScale.z * scale
    );
  };
  
  return animate;
};

// Create blinking animation
export const createBlinkingAnimation = (mesh, interval = 3000) => {
  let lastBlink = Date.now();
  let isBlinking = false;
  let blinkProgress = 0;
  
  const animate = () => {
    const now = Date.now();
    
    if (!isBlinking && now - lastBlink > interval) {
      isBlinking = true;
      blinkProgress = 0;
    }
    
    if (isBlinking) {
      blinkProgress += 0.1;
      if (blinkProgress >= 1) {
        isBlinking = false;
        lastBlink = now;
        blinkProgress = 0;
      }
      
      // Close eyes during blink (scale Y down)
      const eyeClose = Math.sin(blinkProgress * Math.PI);
      if (mesh.material) {
        mesh.material.opacity = 1 - eyeClose * 0.5;
      }
    }
  };
  
  return animate;
};

// Create talking animation (mouth movement)
export const createTalkingAnimation = (mesh, intensity = 0.3) => {
  let isTalking = false;
  let talkTime = 0;
  
  const startTalking = () => {
    isTalking = true;
    talkTime = 0;
  };
  
  const stopTalking = () => {
    isTalking = false;
    talkTime = 0;
  };
  
  const animate = () => {
    if (isTalking) {
      talkTime += 0.2;
      // Simulate mouth movement with scale or position
      const mouthOpen = Math.abs(Math.sin(talkTime * 5)) * intensity;
      mesh.scale.y = 1 + mouthOpen;
    } else {
      // Return to neutral
      mesh.scale.y = 1;
    }
  };
  
  return { animate, startTalking, stopTalking };
};

// Expression presets
export const EXPRESSIONS = {
  neutral: {
    mouth: 0,
    eyes: 0,
    eyebrows: 0
  },
  happy: {
    mouth: 0.3,
    eyes: -0.1,
    eyebrows: 0.2
  },
  listening: {
    mouth: 0,
    eyes: 0.1,
    eyebrows: 0.1
  }
};

// Apply expression to mesh
export const applyExpression = (mesh, expression) => {
  if (!mesh) return;
  
  // This is a simplified version - in a real implementation,
  // you would use blend shapes or morph targets
  if (mesh.morphTargetInfluences) {
    // If the model has morph targets, use them
    const influences = mesh.morphTargetInfluences;
    if (influences.length > 0) {
      // Adjust based on expression
      influences[0] = expression.mouth || 0;
      if (influences.length > 1) {
        influences[1] = expression.eyes || 0;
      }
    }
  }
};

// Animation mixer helper for GLTF models
export const setupAnimationMixer = (model, animations) => {
  if (!model || !animations || animations.length === 0) {
    return null;
  }
  
  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  
  animations.forEach((clip) => {
    const action = mixer.clipAction(clip);
    actions[clip.name] = action;
  });
  
  return { mixer, actions };
};

// Play animation by name
export const playAnimation = (actions, name, loop = true) => {
  if (!actions || !actions[name]) return;
  
  // Stop all other animations
  Object.values(actions).forEach(action => {
    action.stop();
  });
  
  const action = actions[name];
  action.reset();
  action.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce);
  action.play();
  
  return action;
};
