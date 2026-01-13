import React, { useEffect, useRef } from 'react';
import Message from './Message';

const MessageList = ({ messages, streaming }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streaming]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <h2 className="text-2xl font-semibold mb-2">Start a conversation</h2>
          <p>Ask me anything and I'll help you!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}
      {streaming && (
        <div className="flex gap-4 p-4 bg-white dark:bg-gray-900">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold bg-green-500 text-white">
              AI
            </div>
          </div>
          <div className="flex-1">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
