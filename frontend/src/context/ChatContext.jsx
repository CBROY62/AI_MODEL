import React, { createContext, useContext, useState, useCallback } from 'react';
import { chatService } from '../services/chatService';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  // Load conversations
  const loadConversations = useCallback(async () => {
    try {
      const response = await chatService.getConversations();
      setConversations(response.conversations);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    }
  }, []);

  // Load specific conversation
  const loadConversation = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await chatService.getConversation(id);
      setCurrentConversation(response.conversation);
      setMessages(response.conversation.messages || []);
    } catch (error) {
      console.error('Failed to load conversation:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Start new conversation
  const startNewConversation = () => {
    setCurrentConversation(null);
    setMessages([]);
  };

  // Send message
  const sendMessage = useCallback(async (message) => {
    if (!message.trim()) return;

    // Add user message immediately
    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);

    // Create placeholder for AI response
    const aiMessageIndex = currentMessages.length;
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      },
    ]);

    setStreaming(true);

    try {
      let fullResponse = '';

      await chatService.sendMessageStream(
        message,
        currentConversation?._id,
        (chunk) => {
          // Update AI message as chunks arrive
          fullResponse += chunk;
          setMessages((prev) => {
            const updated = [...prev];
            if (updated[aiMessageIndex]) {
              updated[aiMessageIndex] = {
                ...updated[aiMessageIndex],
                content: fullResponse,
              };
            }
            return updated;
          });
        },
        (conversationId) => {
          // Stream complete
          setStreaming(false);
          if (conversationId) {
            // Update or set current conversation
            if (!currentConversation) {
              loadConversations();
            }
          }
        },
        (error) => {
          // Handle error
          console.error('Chat error:', error);
          setStreaming(false);
          
          // Convert error to user-friendly message
          let errorMessage = typeof error === 'string' ? error : error?.message || 'An error occurred';
          
          // User-friendly error messages
          if (errorMessage.includes('API key') || errorMessage.includes('GOOGLE_GEMINI_API_KEY')) {
            errorMessage = '⚠️ AI service is not configured. Please contact the administrator to set up the API key.';
          } else if (errorMessage.includes('Failed to connect') || errorMessage.includes('network')) {
            errorMessage = '⚠️ Cannot connect to server. Please check your internet connection and ensure the backend server is running.';
          } else if (errorMessage.includes('MongoDB') || errorMessage.includes('database')) {
            errorMessage = '⚠️ Database connection error. Please try again later.';
          } else if (errorMessage.includes('timeout')) {
            errorMessage = '⚠️ Request timed out. Please try again.';
          } else if (errorMessage.includes('401') || errorMessage.includes('unauthorized')) {
            errorMessage = '⚠️ Authentication failed. Please login again.';
          } else if (errorMessage.includes('500') || errorMessage.includes('Internal Server Error')) {
            errorMessage = '⚠️ Server error occurred. Please try again later.';
          } else {
            // Show actual error for debugging, but make it user-friendly
            errorMessage = `⚠️ ${errorMessage}`;
          }
          
          setMessages((prev) => {
            const updated = [...prev];
            if (updated[aiMessageIndex]) {
              updated[aiMessageIndex] = {
                ...updated[aiMessageIndex],
                content: fullResponse || errorMessage,
                error: true,
              };
            }
            return updated;
          });
        }
      );
    } catch (error) {
      console.error('Chat context error:', error);
      setStreaming(false);
      
      // Convert error to user-friendly message
      let errorMessage = error?.message || 'An error occurred while processing your request.';
      
      // User-friendly error messages
      if (errorMessage.includes('Failed to connect') || errorMessage.includes('network')) {
        errorMessage = '⚠️ Cannot connect to server. Please check if the backend server is running on http://localhost:5000';
      } else if (errorMessage.includes('fetch')) {
        errorMessage = '⚠️ Network error. Please check your connection and try again.';
      } else {
        errorMessage = `⚠️ ${errorMessage}`;
      }
      
      setMessages((prev) => {
        const updated = [...prev];
        if (updated[aiMessageIndex]) {
          updated[aiMessageIndex] = {
            ...updated[aiMessageIndex],
            content: errorMessage,
            error: true,
          };
        }
        return updated;
      });
    }
  }, [currentConversation, messages, loadConversations]);

  // Delete conversation
  const deleteConversation = useCallback(async (id) => {
    try {
      await chatService.deleteConversation(id);
      await loadConversations();
      if (currentConversation?._id === id) {
        startNewConversation();
      }
    } catch (error) {
      console.error('Failed to delete conversation:', error);
    }
  }, [currentConversation, loadConversations]);

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        messages,
        loading,
        streaming,
        loadConversations,
        loadConversation,
        startNewConversation,
        sendMessage,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
