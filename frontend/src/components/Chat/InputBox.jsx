import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic } from 'lucide-react';

const InputBox = ({ onSendMessage, disabled, onShowAvatar, isAvatarVisible }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  // Check if browser supports Speech Recognition
  const isSpeechRecognitionSupported = () => {
    return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
  };

  // Start voice recording
  const startRecording = () => {
    if (!isSpeechRecognitionSupported()) {
      alert('Your browser does not support speech recognition. Please use Chrome, Edge, or Safari.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = navigator.language || 'en-US';

    finalTranscriptRef.current = '';

    recognition.onresult = (event) => {
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscriptRef.current += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      // Update message with final + interim transcript
      setMessage(finalTranscriptRef.current + interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech' || event.error === 'audio-capture') {
        // Don't show error for these cases, just stop recording
        stopRecording();
      } else {
        alert(`Speech recognition error: ${event.error}`);
        stopRecording();
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      // Auto-send the final transcribed message
      const messageToSend = finalTranscriptRef.current.trim();
      if (messageToSend && !disabled) {
        onSendMessage(messageToSend);
        setMessage('');
        if (textareaRef.current) {
          textareaRef.current.style.height = 'auto';
        }
      } else {
        setMessage('');
      }
      finalTranscriptRef.current = '';
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsRecording(true);
    setMessage(''); // Clear message when starting new recording
  };

  // Stop voice recording
  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const handleMicClick = () => {
    // If avatar is not visible, show it first
    if (!isAvatarVisible && onShowAvatar) {
      onShowAvatar();
      return;
    }
    
    // If avatar is visible, then handle recording
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const speechSupported = isSpeechRecognitionSupported();

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
      <form onSubmit={handleSubmit} className="flex gap-2 items-end">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white resize-none max-h-32 overflow-y-auto"
          />
        </div>
        <button
          type="button"
          onClick={handleMicClick}
          disabled={disabled || !speechSupported}
          className={`p-3 rounded-lg transition-colors flex items-center justify-center ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-pulse'
              : 'bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed'
          } text-white`}
          title={speechSupported ? (isRecording ? 'Stop recording' : 'Start voice input') : 'Speech recognition not supported'}
        >
          <Mic className="w-5 h-5" />
        </button>
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="p-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center justify-center"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default InputBox;
