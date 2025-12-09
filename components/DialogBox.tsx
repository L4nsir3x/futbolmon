'use client';

import { useState, useEffect } from 'react';

interface DialogBoxProps {
  text: string;
  onClose?: () => void;
}

export default function DialogBox({ text, onClose }: DialogBoxProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30); // Velocidad de texto estilo Pokémon
      
      return () => clearTimeout(timer);
    }
  }, [currentIndex, text]);

  // Parpadeo del cursor
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="relative">
      <div className="bg-gradient-to-b from-[#f8f8f8] to-[#e0e0e0] border-4 border-[#000000] p-4">
        <div className="font-vt323 text-lg text-black min-h-[60px]">
          {displayedText}
          {showCursor && currentIndex >= text.length && '█'}
        </div>
        
        {currentIndex >= text.length && (
          <div className="absolute bottom-2 right-4 flex space-x-1 animate-pulse">
            <div className="w-2 h-2 bg-black rounded-full"></div>
            <div className="w-2 h-2 bg-black rounded-full"></div>
          </div>
        )}
      </div>
      
      {onClose && currentIndex >= text.length && (
        <div className="text-center mt-4">
          <button
            onClick={onClose}
            className="gb-button px-8 py-2 font-press-start"
          >
            CONTINUAR
          </button>
        </div>
      )}
    </div>
  );
}