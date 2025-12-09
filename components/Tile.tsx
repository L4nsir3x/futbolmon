'use client';

import { CSSProperties } from 'react';

interface TileProps {
  type: 'grass' | 'path' | 'stadium' | 'building' | 'water' | 'gym';
  x: number;
  y: number;
  size?: number;
  hasPlayer?: boolean;
  hasNPC?: boolean;
  onClick?: () => void;
}

export default function Tile({ type, x, y, size = 40, hasPlayer, hasNPC, onClick }: TileProps) {
  const tileStyle: CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    position: 'relative',
    cursor: onClick ? 'pointer' : 'default',
    border: '1px solid rgba(0,0,0,0.2)',
  };

  const getTileContent = () => {
    switch (type) {
      case 'grass':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-green-600 to-green-800">
            {/* Patrón de césped */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="bg-green-700/30 rounded-sm"></div>
              ))}
            </div>
            {/* Rayas de césped */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-400/40 transform -translate-y-1/2"></div>
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-green-400/40 transform -translate-x-1/2"></div>
          </div>
        );
      
      case 'path':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-yellow-800 to-yellow-900">
            {/* Textura de camino */}
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-1/2 h-0.5 bg-yellow-700/60"></div>
              <div className="absolute top-3/4 left-1/4 w-1/2 h-0.5 bg-yellow-700/60"></div>
              <div className="absolute top-1/4 left-1/4 h-1/2 w-0.5 bg-yellow-700/60"></div>
              <div className="absolute top-1/4 left-3/4 h-1/2 w-0.5 bg-yellow-700/60"></div>
            </div>
          </div>
        );
      
      case 'stadium':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-emerald-700 to-emerald-900">
            {/* Cancha de fútbol */}
            <div className="absolute inset-1 border-2 border-white/50 rounded"></div>
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/50 transform -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 w-4 h-4 border-2 border-white/50 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute top-0 bottom-0 left-2 w-2 border-2 border-white/50 border-r-0"></div>
            <div className="absolute top-0 bottom-0 right-2 w-2 border-2 border-white/50 border-l-0"></div>
          </div>
        );
      
      case 'building':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-red-800 to-red-900">
            {/* Edificio con ventanas */}
            <div className="absolute top-1 left-1 right-1 h-3 bg-red-900"></div>
            <div className="absolute bottom-2 left-2 right-2 h-4 bg-red-900/80"></div>
            <div className="absolute top-6 left-3 w-2 h-3 bg-yellow-400/60"></div>
            <div className="absolute top-6 right-3 w-2 h-3 bg-yellow-400/60"></div>
            <div className="absolute top-10 left-3 w-2 h-3 bg-yellow-400/60"></div>
            <div className="absolute top-10 right-3 w-2 h-3 bg-yellow-400/60"></div>
          </div>
        );
      
      case 'water':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-blue-600 to-blue-800">
            {/* Efecto de agua */}
            <div className="absolute inset-0 animate-pulse">
              <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-blue-500/40 rounded-full"></div>
              <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-blue-500/40 rounded-full"></div>
            </div>
            {/* Olas */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-blue-400/30 rounded-t-full"></div>
          </div>
        );
      
      case 'gym':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-purple-700 to-purple-900">
            {/* Gimnasio con trofeo */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-6 h-8 bg-yellow-500 rounded-t-full"></div>
              <div className="w-8 h-2 bg-yellow-600 mx-auto"></div>
            </div>
            <div className="absolute bottom-4 left-2 right-2 h-3 bg-purple-900/80"></div>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-yellow-400/60"></div>
          </div>
        );
    }
  };

  return (
    <div 
      style={tileStyle}
      onClick={onClick}
      className="overflow-hidden transition-transform hover:scale-105 hover:z-10 hover:shadow-lg"
    >
      {getTileContent()}
      
      {/* Jugador */}
      {hasPlayer && (
        <div className="absolute inset-0 flex items-center justify-center animate-bounce">
          <div className="relative">
            {/* Cuerpo */}
            <div className="w-6 h-8 bg-gradient-to-b from-blue-500 to-blue-700 rounded-t-full mx-auto"></div>
            {/* Cabeza */}
            <div className="w-4 h-4 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full mx-auto -mt-1"></div>
            {/* Brazos */}
            <div className="absolute top-2 -left-2 w-3 h-1 bg-blue-600 transform -rotate-45"></div>
            <div className="absolute top-2 -right-2 w-3 h-1 bg-blue-600 transform rotate-45"></div>
            {/* Sombra */}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-black/30 rounded-full blur-sm"></div>
          </div>
        </div>
      )}
      
      {/* NPC */}
      {hasNPC && !hasPlayer && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Cuerpo NPC */}
            <div className="w-6 h-8 bg-gradient-to-b from-red-500 to-red-700 rounded-t-full mx-auto"></div>
            {/* Cabeza NPC */}
            <div className="w-4 h-4 bg-gradient-to-br from-pink-300 to-pink-500 rounded-full mx-auto -mt-1"></div>
            {/* Exclamación */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="w-2 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="w-1 h-1 bg-yellow-400 rounded-full mx-auto mt-0.5"></div>
            </div>
          </div>
        </div>
      )}
      
      {/* Grid coordinates (debug) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-0 right-0 text-[6px] text-white/30 bg-black/20 px-1">
          {x},{y}
        </div>
      )}
    </div>
  );
}