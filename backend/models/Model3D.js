const mongoose = require('mongoose');

const model3DSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  filename: {
    type: String,
    required: true
  },
  filepath: {
    type: String,
    required: true
  },
  filetype: {
    type: String,
    enum: ['gltf', 'glb', 'obj', 'fbx', 'dae'],
    required: true
  },
  filesize: {
    type: Number,
    required: true
  },
  thumbnail: {
    type: String,
    default: ''
  },
  tags: [{
    type: String
  }],
  category: {
    type: String,
    default: 'general'
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  metadata: {
    vertices: Number,
    faces: Number,
    materials: Number,
    textures: Number
  },
  createdBy: {
    type: String,
    default: 'anonymous'
  }
}, {
  timestamps: true
});

// Index for search
model3DSchema.index({ name: 'text', description: 'text', tags: 'text' });

const Model3D = mongoose.model('Model3D', model3DSchema);

module.exports = Model3D;
