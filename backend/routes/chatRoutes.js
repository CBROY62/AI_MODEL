const express = require('express');
const { body, validationResult } = require('express-validator');
const Chat = require('../models/Chat');
const authMiddleware = require('../middleware/authMiddleware');
const { generateResponse, streamResponse } = require('../services/geminiService');

const router = express.Router();

// Authentication removed - routes are now public
// router.use(authMiddleware);

// Send message and get AI response (with streaming support)
router.post('/', [
  body('message').trim().notEmpty().withMessage('Message is required'),
  body('conversationId').optional().isMongoId().withMessage('Invalid conversation ID')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { message, conversationId, stream = false } = req.body;
    const userId = 'public_user';

    let chat;
    
    // Get or create conversation
    if (conversationId) {
      chat = await Chat.findOne({ _id: conversationId, userId });
      if (!chat) {
        return res.status(404).json({ 
          error: 'Conversation not found' 
        });
      }
    } else {
      // Create new conversation
      chat = new Chat({
        userId,
        title: 'New Chat',
        messages: []
      });
    }

    // Add user message
    chat.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });
    chat.lastMessageAt = new Date();

    // Prepare conversation history (last 10 messages for context)
    const conversationHistory = chat.messages
      .slice(-10)
      .map(msg => ({
        role: msg.role,
        content: msg.content
      }));

    // Handle streaming
    if (stream) {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      let fullResponse = '';

      try {
        await streamResponse(message, conversationHistory.slice(0, -1), (chunk) => {
          fullResponse += chunk;
          res.write(`data: ${JSON.stringify({ chunk, done: false })}\n\n`);
        });

        // Add assistant message to chat
        chat.messages.push({
          role: 'assistant',
          content: fullResponse,
          timestamp: new Date()
        });
        await chat.save();

        // Send completion signal
        res.write(`data: ${JSON.stringify({ chunk: '', done: true, conversationId: chat._id })}\n\n`);
        res.end();
      } catch (error) {
        console.error('Streaming error details:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        
        // Create user-friendly error message
        let errorMessage = error.message || 'Unknown error occurred';
        
        // Check for common errors and provide helpful messages
        if (errorMessage.includes('API key') || errorMessage.includes('GOOGLE_GEMINI_API_KEY')) {
          errorMessage = 'Google Gemini API key is not configured. Please set GOOGLE_GEMINI_API_KEY in your .env file. Get your API key from https://makersuite.google.com/app/apikey';
        } else if (errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('invalid API key')) {
          errorMessage = 'Invalid Google Gemini API key. Please check your API key in the .env file.';
        } else if (errorMessage.includes('quota') || errorMessage.includes('rate limit')) {
          errorMessage = 'API quota exceeded. Please check your Google Gemini API usage limits.';
        }
        
        res.write(`data: ${JSON.stringify({ error: errorMessage, done: true })}\n\n`);
        res.end();
      }
    } else {
      // Non-streaming response
      const aiResponse = await generateResponse(message, conversationHistory.slice(0, -1));

      // Add assistant message to chat
      chat.messages.push({
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      });
      await chat.save();

      res.json({
        success: true,
        message: aiResponse,
        conversationId: chat._id,
        conversation: chat
      });
    }
  } catch (error) {
    console.error('Chat error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    res.status(500).json({ 
      error: 'Failed to process message', 
      message: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Get all conversations for user
router.get('/conversations', async (req, res) => {
  try {
    const userId = 'public_user';
    const conversations = await Chat.find({ userId })
      .select('title messages lastMessageAt createdAt')
      .sort({ lastMessageAt: -1 })
      .limit(50);

    // Format response
    const formattedConversations = conversations.map(conv => ({
      id: conv._id,
      title: conv.title,
      lastMessage: conv.messages[conv.messages.length - 1]?.content || '',
      lastMessageAt: conv.lastMessageAt,
      createdAt: conv.createdAt,
      messageCount: conv.messages.length
    }));

    res.json({
      success: true,
      conversations: formattedConversations
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ 
      error: 'Failed to get conversations', 
      message: error.message 
    });
  }
});

// Get specific conversation
router.get('/conversations/:id', async (req, res) => {
  try {
    const userId = 'public_user';
    const chat = await Chat.findOne({ 
      _id: req.params.id, 
      userId 
    });

    if (!chat) {
      return res.status(404).json({ 
        error: 'Conversation not found' 
      });
    }

    res.json({
      success: true,
      conversation: chat
    });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ 
      error: 'Failed to get conversation', 
      message: error.message 
    });
  }
});

// Delete conversation
router.delete('/conversations/:id', async (req, res) => {
  try {
    const userId = 'public_user';
    const chat = await Chat.findOneAndDelete({ 
      _id: req.params.id, 
      userId 
    });

    if (!chat) {
      return res.status(404).json({ 
        error: 'Conversation not found' 
      });
    }

    res.json({
      success: true,
      message: 'Conversation deleted successfully'
    });
  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ 
      error: 'Failed to delete conversation', 
      message: error.message 
    });
  }
});

// Update conversation title
router.post('/conversations/:id/title', [
  body('title').trim().notEmpty().withMessage('Title is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const userId = 'public_user';
    const chat = await Chat.findOneAndUpdate(
      { _id: req.params.id, userId },
      { title: req.body.title },
      { new: true }
    );

    if (!chat) {
      return res.status(404).json({ 
        error: 'Conversation not found' 
      });
    }

    res.json({
      success: true,
      conversation: chat
    });
  } catch (error) {
    console.error('Update title error:', error);
    res.status(500).json({ 
      error: 'Failed to update title', 
      message: error.message 
    });
  }
});

module.exports = router;
