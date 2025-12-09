'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sword, Users, Trophy, Gamepad2, Home } from 'lucide-react';

export default function PokemonStyleHome() {
  const [showTitle, setShowTitle] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [selectedOption, setSelectedOption] = useState(0);

  useEffect(() => {
    // Animación de entrada estilo Pokémon
    const timer = setTimeout(() => {
      setShowTitle(true);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  // Controles del menú
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showMenu) return;
      
      switch (e.key) {
        case 'ArrowDown':
          setSelectedOption(prev => Math.min(prev + 1, 3));
          break;
        case 'ArrowUp':
          setSelectedOption(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          selectOption();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showMenu, selectedOption]);

  const selectOption = () => {
    switch (selectedOption) {
      case 0:
        window.location.href = '/game';
        break;
      case 1:
        window.location.href = '/players';
        break;
      case 2:
        window.location.href = '/collection';
        break;
      case 3:
        window.location.href = '/battle';
        break;
    }
  };

  const menuOptions = [
    { text: 'NUEVA PARTIDA', icon: Gamepad2, href: '/game' },
    { text: 'FUTBOLDEX', icon: Users, href: '/players' },
    { text: 'MOCHILA', icon: Trophy, href: '/collection' },
    { text: 'COMBATE', icon: Sword, href: '/battle' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f380f] to-[#306230] flex flex-col items-center justify-center p-4">
      {/* Logo Pokémon Style */}
      <div className={`mb-8 transition-all duration-1000 ${showTitle ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="relative">
          {/* Efecto de destello */}
          <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent animate-pulse"></div>
          
          {/* Logo principal */}
          <div className="relative bg-gradient-to-b from-[#e83838] to-[#a02020] border-8 border-[#f8d038] p-8 rounded-lg transform -rotate-2">
            <div className="text-center">
              <h1 className="text-pokemon-large text-6xl md:text-8xl text-white text-outline mb-2">
                FUTBOLMON
              </h1>
              <div className="bg-gradient-to-r from-[#3878c8] to-[#285898] inline-block px-6 py-2 rounded-full">
                <p className="text-white text-lg font-bold">EDICIÓN ROJO FUEGO</p>
              </div>
            </div>
          </div>
          
          {/* Cartucho Game Boy Advance */}
          <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#c83838] to-[#982020] w-32 h-12 transform rotate-12 border-4 border-[#782020]">
            <div className="text-center text-white text-xs font-bold pt-2">GAME BOY</div>
            <div className="text-center text-[#f8d038] text-[10px]">ADVANCE</div>
          </div>
        </div>
      </div>

      {/* Menú Principal estilo Pokémon */}
      <div className={`mt-12 transition-all duration-1000 delay-500 ${showMenu ? 'opacity-100' : 'opacity-0'}`}>
        <div className="bg-gradient-to-b from-[#f8f8f8] to-[#c0c0c0] border-8 border-[#404040] w-80 md:w-96">
          {/* Header del menú */}
          <div className="bg-gradient-to-r from-[#3878c8] to-[#285898] p-3 border-b-4 border-[#204020]">
            <div className="text-white text-center text-xl font-bold">MENÚ PRINCIPAL</div>
          </div>
          
          {/* Opciones del menú */}
          <div className="p-6">
            <div className="space-y-1">
              {menuOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedOption(index);
                    setTimeout(() => selectOption(), 100);
                  }}
                  className={`w-full p-4 text-left flex items-center transition-all ${
                    selectedOption === index 
                      ? 'bg-gradient-to-r from-[#4a752c] to-[#2c5220] text-white border-2 border-[#408040]' 
                      : 'bg-gradient-to-r from-[#c0c0c0] to-[#a0a0a0] text-[#404040] border-2 border-[#808080] hover:brightness-110'
                  }`}
                >
                  <div className={`mr-4 ${selectedOption === index ? 'text-yellow-300' : 'text-[#606060]'}`}>
                    <option.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">{option.text}</div>
                    <div className="text-sm opacity-75">Presiona ENTER</div>
                  </div>
                  {selectedOption === index && (
                    <div className="ml-auto animate-pulse">
                      <div className="w-4 h-4 bg-yellow-300 rounded-full"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
            
            {/* Información del jugador */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-b from-[#204020] to-[#102010] p-3 border-2 border-[#408040]">
                <div className="text-[#80c080] text-xs">TIEMPO DE JUEGO</div>
                <div className="text-white text-xl font-bold">15:42</div>
              </div>
              <div className="bg-gradient-to-b from-[#204020] to-[#102010] p-3 border-2 border-[#408040]">
                <div className="text-[#80c080] text-xs">FUTBOLMON</div>
                <div className="text-white text-xl font-bold">8/50</div>
              </div>
            </div>
            
            {/* Créditos */}
            <div className="mt-6 text-center text-[#606060] text-sm">
              <p>© 2024 FUTBOLMON PROJECT</p>
              <p className="mt-1">Inspirado en POKÉMON ROJO FUEGO</p>
            </div>
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="mt-8 text-center text-[#a0d0ff] text-sm">
        <p>Usa las FLECHAS para navegar • ENTER para seleccionar</p>
        <p className="mt-1">Presiona START para mostrar el menú</p>
      </div>

      {/* Botón START grande */}
      <button
        onClick={() => setShowMenu(true)}
        className={`mt-12 transition-all duration-1000 delay-1000 ${!showMenu ? 'opacity-100 animate-bounce' : 'opacity-0'}`}
      >
        <div className="relative">
          <div className="gb-button-red w-24 h-24 rounded-full flex items-center justify-center shadow-2xl shadow-red-900/50">
            <span className="text-white text-2xl font-bold">START</span>
          </div>
          <div className="absolute -inset-4 bg-red-500/20 rounded-full animate-ping"></div>
        </div>
      </button>

      {/* Efecto de Game Boy */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Patrón de pantalla CRT */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)`,
          backgroundSize: '100% 4px',
          zIndex: 9999,
        }}></div>
        
        {/* Brillo de pantalla */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-green-900/10"></div>
        
        {/* Bordes de Game Boy */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#606060] to-[#404040]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#606060] to-[#404040]"></div>
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-[#606060] to-[#404040]"></div>
        <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-[#606060] to-[#404040]"></div>
      </div>
    </div>
  );
}