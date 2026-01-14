# 3D Model Setup Guide (Hindi/English)

## Overview
Aapke website me detailed cyborg/android style 3D female avatar add karne ke liye yeh guide follow karein.

## Step 1: Model File Download Karein

### Option A: Sketchfab se (Recommended - Free models available)
1. https://sketchfab.com par jayein
2. Search karein: "female cyborg", "android character", "3d avatar female"
3. Free model select karein
4. Download button click karein
5. Format select karein: **GLB** (recommended) ya **GLTF**
6. Model download ho jayega

**Popular Search Terms:**
- "female cyborg character"
- "android 3d model"
- "futuristic female avatar"
- "robot character female"

### Option B: Ready Player Me se
1. https://readyplayer.me par jayein
2. Apna avatar create karein
3. Export as GLB format
4. Download karein

### Option C: Mixamo se (Adobe)
1. https://www.mixamo.com par jayein
2. Free character select karein
3. GLTF format me download karein

## Step 2: Model File Ko Project Me Add Karein

1. **Folder create karein** (agar nahi hai):
   ```
   frontend/public/models/
   ```

2. **Model file ko copy karein**:
   - Download ki hui `.glb` ya `.gltf` file ko copy karein
   - `frontend/public/models/` folder me paste karein
   - Example: `frontend/public/models/cyborg-avatar.glb`

## Step 3: Config File Update Karein

1. **File open karein**: `frontend/src/config/avatarConfig.js`

2. **modelUrl update karein**:
   ```javascript
   export const AVATAR_CONFIG = {
     modelUrl: '/models/cyborg-avatar.glb', // Apni file ka naam
     scale: 1.0, // Size adjust karne ke liye
     position: [0, -1, 0],
     // ... other settings
   };
   ```

3. **Settings adjust karein** (agar zarurat ho):
   - `scale`: Model ka size (1.0 = normal, 1.5 = 50% bada, 0.5 = 50% chhota)
   - `position`: Model ki position [x, y, z]
   - `cameraPosition`: Camera ki position

## Step 4: Test Karein

1. **Development server start karein**:
   ```bash
   cd frontend
   npm run dev
   ```

2. **Browser me check karein**:
   - Mic button click karein
   - Avatar load hona chahiye
   - Agar error aaye to console check karein

## Troubleshooting

### Problem: Model load nahi ho raha
**Solution:**
- Check karein file path sahi hai (`/models/filename.glb`)
- Browser console me error check karein
- File size check karein (10MB se kam hona chahiye)

### Problem: Model bahut bada/chhota dikh raha hai
**Solution:**
- `avatarConfig.js` me `scale` value adjust karein
- Example: `scale: 1.5` (bada) ya `scale: 0.8` (chhota)

### Problem: Model position sahi nahi hai
**Solution:**
- `position` array adjust karein: `[x, y, z]`
- Y-axis up/down ke liye: `[0, -0.5, 0]` (up) ya `[0, -1.5, 0]` (down)

### Problem: Model slow load ho raha hai
**Solution:**
- File size check karein
- Model optimize karein (gltf-pipeline use karein)
- GLB format use karein (GLTF se chhota)

## Model Optimization (Optional)

Agar model file bahut bada hai, to optimize karein:

```bash
# gltf-pipeline install karein
npm install -g gltf-pipeline

# Model optimize karein
gltf-pipeline -i input.glb -o output.glb --draco.compressionLevel 10
```

## Recommended Model Specifications

- **Format**: GLB (binary, smaller file size)
- **File Size**: < 10MB (web ke liye ideal)
- **Polygons**: < 50,000 triangles
- **Textures**: Compressed (JPEG/WebP)
- **Animations**: Optional (idle, talking)

## Example Model URLs (For Testing)

Agar aap directly URL se model load karna chahte hain:

```javascript
// Example (Ready Player Me style)
modelUrl: 'https://models.readyplayer.me/YOUR_AVATAR_ID.glb'

// Example (CDN)
modelUrl: 'https://cdn.example.com/models/avatar.glb'
```

**Note**: External URLs use karne se pehle CORS check karein.

## Next Steps

1. Model file add karein
2. Config update karein
3. Test karein
4. Settings fine-tune karein

Agar koi problem ho to console me error check karein aur file paths verify karein.
