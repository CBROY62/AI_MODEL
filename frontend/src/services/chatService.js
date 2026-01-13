import api from './api';

export const chatService = {
  // Send message (non-streaming)
  sendMessage: async (message, conversationId = null) => {
    const response = await api.post('/chat', {
      message,
      conversationId,
      stream: false,
    });
    return response.data;
  },

  // Send message with streaming
  sendMessageStream: async (message, conversationId, onChunk, onComplete, onError) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          conversationId,
          stream: true,
        }),
      });

      if (!response.ok) {
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (e) {
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.error) {
                // Send the actual error message
                const errorMsg = typeof data.error === 'string' ? data.error : data.error.message || 'An error occurred';
                onError?.(errorMsg);
                return;
              }

              if (data.chunk) {
                onChunk?.(data.chunk);
              }

              if (data.done) {
                onComplete?.(data.conversationId);
                return;
              }
            } catch (e) {
              console.error('Error parsing SSE data:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Chat service error:', error);
      const errorMessage = error.message || 'Failed to connect to server. Please check if backend is running.';
      onError?.(errorMessage);
    }
  },

  // Get all conversations
  getConversations: async () => {
    const response = await api.get('/chat/conversations');
    return response.data;
  },

  // Get specific conversation
  getConversation: async (id) => {
    const response = await api.get(`/chat/conversations/${id}`);
    return response.data;
  },

  // Delete conversation
  deleteConversation: async (id) => {
    const response = await api.delete(`/chat/conversations/${id}`);
    return response.data;
  },

  // Update conversation title
  updateConversationTitle: async (id, title) => {
    const response = await api.post(`/chat/conversations/${id}/title`, { title });
    return response.data;
  },
};
