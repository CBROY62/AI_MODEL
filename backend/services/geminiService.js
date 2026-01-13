const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const API_KEY = process.env.GOOGLE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('⚠️  WARNING: GOOGLE_GEMINI_API_KEY is not set in environment variables!');
  console.warn('⚠️  Please set GOOGLE_GEMINI_API_KEY in your .env file');
  console.warn('⚠️  Get your API key from: https://makersuite.google.com/app/apikey');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// Get the model - using gemini-flash-latest (confirmed available, supports generateContent, free tier friendly)
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-flash-latest' }) : null;

/**
 * Generate AI response from message and conversation history
 * @param {string} message - User's message
 * @param {Array} conversationHistory - Previous messages in format [{role: 'user'|'assistant', content: string}]
 * @returns {Promise<string>} - AI response
 */
const generateResponse = async (message, conversationHistory = []) => {
  try {
    if (!genAI || !model) {
      throw new Error('Google Gemini API key is not configured. Please set GOOGLE_GEMINI_API_KEY in your .env file');
    }

    // Build chat history for Gemini
    const chatHistory = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Start chat with history
    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    });

    // Send message and get response
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    console.error('Error details:', {
      message: error.message,
      status: error.status,
      statusText: error.statusText
    });
    throw new Error(`Failed to generate response: ${error.message}`);
  }
};

/**
 * Stream AI response chunk by chunk
 * @param {string} message - User's message
 * @param {Array} conversationHistory - Previous messages
 * @param {Function} onChunk - Callback function for each chunk
 * @returns {Promise<void>}
 */
const streamResponse = async (message, conversationHistory = [], onChunk) => {
  try {
    if (!genAI || !model) {
      throw new Error('Google Gemini API key is not configured. Please set GOOGLE_GEMINI_API_KEY in your .env file');
    }

    // Build chat history for Gemini
    const chatHistory = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Start chat with history
    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      },
    });

    // Send message and stream response
    const result = await chat.sendMessageStream(message);
    
    // Process stream
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      if (chunkText && onChunk) {
        onChunk(chunkText);
      }
    }
  } catch (error) {
    console.error('Gemini Streaming Error:', error);
    console.error('Error details:', {
      message: error.message,
      status: error.status,
      statusText: error.statusText
    });
    throw new Error(`Failed to stream response: ${error.message}`);
  }
};

module.exports = {
  generateResponse,
  streamResponse
};
