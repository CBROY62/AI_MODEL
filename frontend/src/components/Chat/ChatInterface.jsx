import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import MessageList from './MessageList';
import InputBox from './InputBox';
import Sidebar from './Sidebar';
import AvatarOverlay from '../3D/AvatarOverlay';

const ChatInterface = () => {
  const { messages, streaming, sendMessage } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAvatarVisible, setIsAvatarVisible] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <div className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            AI Chatbot
          </h1>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Messages */}
        <MessageList messages={messages} streaming={streaming} />

        {/* Input */}
        <InputBox
          onSendMessage={sendMessage}
          disabled={streaming}
          onShowAvatar={() => setIsAvatarVisible(true)}
          isAvatarVisible={isAvatarVisible}
        />
      </div>

      {/* 3D Avatar Overlay */}
      <AvatarOverlay
        isOpen={isAvatarVisible}
        onClose={() => setIsAvatarVisible(false)}
        onAvatarReady={() => {
          // Avatar is ready and has finished speaking
          console.log('Avatar ready for interaction');
        }}
      />
    </div>
  );
};

export default ChatInterface;
