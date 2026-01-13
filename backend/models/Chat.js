const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

const chatSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true,
    default: 'public_user'
  },
  title: {
    type: String,
    default: 'New Chat',
    trim: true
  },
  messages: [messageSchema],
  lastMessageAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
chatSchema.index({ userId: 1, lastMessageAt: -1 });

// Auto-generate title from first message
chatSchema.pre('save', function(next) {
  if (this.isNew && this.messages.length > 0 && this.title === 'New Chat') {
    const firstMessage = this.messages[0].content;
    // Generate title from first 50 characters
    this.title = firstMessage.substring(0, 50).trim();
    if (firstMessage.length > 50) {
      this.title += '...';
    }
  }
  next();
});

// Update lastMessageAt when messages are added
chatSchema.methods.addMessage = function(role, content) {
  this.messages.push({
    role,
    content,
    timestamp: new Date()
  });
  this.lastMessageAt = new Date();
  return this.save();
};

const Chat = mongoose.model('Chat', chatSchema);

module.exports = Chat;
