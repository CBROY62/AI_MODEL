# 3D Models Folder

Yahan aap apni 3D model files (GLTF/GLB format) rakhein.

## Model File Setup

1. **Model file ko yahan rakhein**: `frontend/public/models/your-model.glb`

2. **Config file update karein**: `frontend/src/config/avatarConfig.js` me `modelUrl` set karein:
   ```javascript
   modelUrl: '/models/your-model.glb'
   ```

## Model Sources (Kahan se model lein)

### 1. **Sketchfab** (Recommended)
- Website: https://sketchfab.com
- Search: "female cyborg", "android character", "3d avatar"
- Free models available
- Download GLTF/GLB format
- Example search: "cyborg female character"

### 2. **Ready Player Me**
- Website: https://readyplayer.me
- Create custom avatar
- Export as GLB
- Free to use

### 3. **Mixamo** (by Adobe)
- Website: https://www.mixamo.com
- Free 3D characters
- Download with animations
- GLTF format available

### 4. **TurboSquid**
- Website: https://www.turbosquid.com
- Paid and free models
- High quality models

### 5. **CGTrader**
- Website: https://www.cgtrader.com
- Free and paid models
- Search: "female android", "cyborg character"

## Model Requirements

- **Format**: GLTF (.gltf) or GLB (.glb) - GLB recommended (smaller file size)
- **Size**: Try to keep under 10MB for web performance
- **Animations**: Optional but recommended (idle, talking animations)
- **Blend Shapes**: For facial expressions (happy, sad, etc.)

## Model Optimization Tips

1. **Compress textures**: Use tools like gltf-pipeline
2. **Reduce polygons**: For web, keep model under 50k triangles
3. **Optimize file size**: Use GLB format (binary, smaller)
4. **Test loading**: Make sure model loads quickly

## Example Model Paths

```
frontend/public/models/
  ├── cyborg-avatar.glb
  ├── female-android.glb
  └── avatar-model.glb
```

## Config Example

```javascript
// frontend/src/config/avatarConfig.js
export const AVATAR_CONFIG = {
  modelUrl: '/models/cyborg-avatar.glb', // Your model path
  scale: 1.0,
  position: [0, -1, 0],
  // ... other settings
};
```
