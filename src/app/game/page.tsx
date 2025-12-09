'use client';

import { useState } from 'react';
import PokemonGameWorld from '../../../components/GameWorld';
import Link from 'next/link';

export default function GamePage() {
  const [showInstructions, setShowInstructions] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f380f] to-[#1a4a1a] py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-press-start text-white mb-2">FUTBOLMON AVENTURA</h1>
          <p className="text-gray-300 font-vt323 text-lg">Modo: Rojo Fuego</p>
          
          <div className="flex justify-center space-x-4 mt-4">
            <Link href="/" className="gb-button px-4 py-2">
              MENÚ
            </Link>
            <button 
              onClick={() => setShowInstructions(!showInstructions)}
              className="gb-button-a px-4 py-2"
            >
              AYUDA
            </button>
            <button className="gb-button-b px-4 py-2">
              GUARDAR
            </button>
          </div>
        </header>

        {/* Instrucciones */}
        {showInstructions && (
          <div className="dialog-box mb-6">
            <p className="font-vt323 text-lg">
              ¡BIENVENIDO A FUTBOLMON!
              
              CONTROLES:
              • FLECHAS/WASD: Moverse
              • ESPACIO/ENTER: Interactuar
              • I: Inventario
              • S: Guardar partida
              
              OBJETIVO:
              Captura todos los FutbolMon,
              derrota a los 8 Líderes de Gimnasio
              y conviértete en el Campeón.
            </p>
            <div className="text-center mt-4">
              <button
                onClick={() => setShowInstructions(false)}
                className="gb-button px-6 py-2"
              >
                COMENZAR
              </button>
            </div>
          </div>
        )}

        {/* Juego */}
        <PokemonGameWorld />

        {/* Footer */}
        <footer className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gray-900/50 px-4 py-2 rounded">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-300 text-sm font-vt323">Partida Guardada: 14:30</span>
          </div>
          <p className="text-gray-500 text-sm mt-4 font-vt323">
            © 2024 FutbolMon - Inspirado en Pokémon Rojo Fuego
          </p>
        </footer>
      </div>
    </div>
  );
}