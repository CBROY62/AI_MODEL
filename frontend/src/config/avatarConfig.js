// Avatar Model Configuration
// Yahan aap apni 3D model file ka path set kar sakte hain

export const AVATAR_CONFIG = {
  // Model file path (GLTF/GLB format)
  // Options:
  // 1. Local file: '/models/avatar.glb' (public/models folder me rakhein)
  // 2. External URL: 'https://example.com/model.glb'
  // 3. null: Placeholder model use hoga
  modelUrl: null, // Change this to your model path
  
  // Model settings
  scale: 1.0, // Model ka size adjust karne ke liye
  position: [0, -1, 0], // Model position [x, y, z]
  rotation: [0, 0, 0], // Model rotation [x, y, z]
  
  // Animation settings
  autoRotate: true,
  autoRotateSpeed: 0.5,
  
  // Camera settings
  cameraPosition: [0, 0, 3],
  cameraFov: 50,
};

// Example configurations for different model sources:
export const MODEL_EXAMPLES = {
  // Ready Player Me example (if you have a Ready Player Me avatar)
  readyPlayerMe: 'https://models.readyplayer.me/YOUR_AVATAR_ID.glb',
  
  // Sketchfab example (download and place in public/models/)
  sketchfab: '/models/cyborg-avatar.glb',
  
  // Custom model
  custom: '/models/my-avatar.glb',
};
