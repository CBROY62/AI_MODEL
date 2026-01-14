import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Avatar3D from './Avatar3D';
import useTextToSpeech from '../../hooks/useTextToSpeech';
import { AVATAR_CONFIG } from '../../config/avatarConfig';

const AvatarOverlay = ({ isOpen, onClose, onAvatarReady }) => {
  const [isTalking, setIsTalking] = useState(false);
  const [expression, setExpression] = useState('neutral');
  const [modelLoaded, setModelLoaded] = useState(false);
  const { speak, isSpeaking } = useTextToSpeech();

  // Handle opening - speak greeting when avatar appears
  useEffect(() => {
    if (isOpen && modelLoaded) {
      // Small delay to ensure model is visible
      setTimeout(() => {
        setExpression('happy');
        setIsTalking(true);
        
        // Speak the greeting
        speak("How can I help you?", {
          onStart: () => {
            setIsTalking(true);
          },
          onEnd: () => {
            setIsTalking(false);
            setExpression('listening');
            if (onAvatarReady) {
              onAvatarReady();
            }
          },
          onError: () => {
            setIsTalking(false);
            setExpression('neutral');
          }
        });
      }, 500);
    }
  }, [isOpen, modelLoaded, speak, onAvatarReady]);

  // Sync talking state with speech
  useEffect(() => {
    setIsTalking(isSpeaking);
    if (!isSpeaking && isOpen) {
      setExpression('listening');
    }
  }, [isSpeaking, isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      // Prevent body scroll when overlay is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full h-full max-w-4xl max-h-[90vh] flex items-center justify-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Close avatar"
        >
          <X className="w-6 h-6 text-gray-800 dark:text-gray-200" />
        </button>

        {/* 3D Avatar Container */}
        <div className="w-full h-full max-w-2xl max-h-[80vh] rounded-lg overflow-hidden shadow-2xl bg-gray-900">
          <Avatar3D
            isTalking={isTalking}
            expression={expression}
            modelUrl={AVATAR_CONFIG.modelUrl}
            scale={AVATAR_CONFIG.scale}
            position={AVATAR_CONFIG.position}
            cameraPosition={AVATAR_CONFIG.cameraPosition}
            cameraFov={AVATAR_CONFIG.cameraFov}
            autoRotate={AVATAR_CONFIG.autoRotate}
            autoRotateSpeed={AVATAR_CONFIG.autoRotateSpeed}
            onLoaded={() => {
              setModelLoaded(true);
            }}
          />
        </div>

        {/* Loading indicator */}
        {!modelLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white text-lg">Loading avatar...</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvatarOverlay;
