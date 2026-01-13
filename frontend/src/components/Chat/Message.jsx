import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const Message = ({ message }) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex gap-4 p-4 ${
        isUser
          ? 'bg-gray-100 dark:bg-gray-800'
          : 'bg-white dark:bg-gray-900'
      }`}
    >
      <div className="flex-shrink-0">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
            isUser
              ? 'bg-blue-500 text-white'
              : 'bg-green-500 text-white'
          }`}
        >
          {isUser ? 'U' : 'AI'}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
          {isUser ? 'You' : 'AI Assistant'}
        </div>
        <div className={`markdown-content ${message.error ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-200'}`}>
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : message.error ? (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <div className="text-red-500 dark:text-red-400 font-semibold">⚠️ Error:</div>
                <div className="flex-1">{message.content}</div>
              </div>
              {message.content.includes('API key') && (
                <div className="mt-3 text-sm text-red-600 dark:text-red-400">
                  <p className="font-medium mb-1">To fix this:</p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Get your Google Gemini API key from <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline">here</a></li>
                    <li>Add it to <code className="bg-red-100 dark:bg-red-900 px-1 rounded">backend/.env</code> file as <code className="bg-red-100 dark:bg-red-900 px-1 rounded">GOOGLE_GEMINI_API_KEY=your_key</code></li>
                    <li>Restart the backend server</li>
                  </ol>
                </div>
              )}
              {message.content.includes('Cannot connect to server') && (
                <div className="mt-3 text-sm text-red-600 dark:text-red-400">
                  <p className="font-medium mb-1">To fix this:</p>
                  <ol className="list-decimal list-inside space-y-1 ml-2">
                    <li>Make sure backend server is running: <code className="bg-red-100 dark:bg-red-900 px-1 rounded">cd backend && npm run dev</code></li>
                    <li>Check if server is running on <code className="bg-red-100 dark:bg-red-900 px-1 rounded">http://localhost:5000</code></li>
                    <li>Check browser console (F12) for network errors</li>
                  </ol>
                </div>
              )}
            </div>
          ) : (
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const codeString = String(children).replace(/\n$/, '');
                  
                  return !inline && match ? (
                    <div className="relative group">
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => copyToClipboard(codeString)}
                          className="p-1.5 bg-gray-700 hover:bg-gray-600 rounded text-white text-xs"
                          title="Copy code"
                        >
                          {copied ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                      <SyntaxHighlighter
                        style={isDark ? vscDarkPlus : vs}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                      >
                        {codeString}
                      </SyntaxHighlighter>
                    </div>
                  ) : (
                    <code
                      className={`${className} bg-gray-200 dark:bg-gray-800 px-1 py-0.5 rounded`}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
              }}
            >
              {message.content || 'Thinking...'}
            </ReactMarkdown>
          )}
        </div>
        {message.timestamp && (
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            {new Date(message.timestamp).toLocaleTimeString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
