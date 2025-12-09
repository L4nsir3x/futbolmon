'use client';

interface SpriteProps {
  type: 'player' | 'npc' | 'pokemon' | 'item';
  direction?: 'up' | 'down' | 'left' | 'right';
  animated?: boolean;
  className?: string;
}

export default function Sprite({ type, direction = 'down', animated = true, className = '' }: SpriteProps) {
  const getSprite = () => {
    switch (type) {
      case 'player':
        return (
          <div className={`relative ${className}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-blue-700 rounded-full"></div>
          </div>
        );
      case 'npc':
        return (
          <div className={`relative ${className}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-orange-400 rounded-full"></div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-2 bg-red-700 rounded-full"></div>
          </div>
        );
      case 'pokemon':
        return (
          <div className={`relative ${className}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-green-400 rounded-full animate-bounce"></div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"></div>
          </div>
        );
      case 'item':
        return (
          <div className={`relative ${className}`}>
            <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-400 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 border-2 border-white/30 rounded-full animate-ping"></div>
          </div>
        );
    }
  };

  return (
    <div className={`inline-block ${animated ? 'animate-pulse' : ''}`}>
      {getSprite()}
    </div>
  );
}