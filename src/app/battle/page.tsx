'use client';

import { useState } from 'react';
import PokemonBattle from '../../../components/BattleSystem';
import Link from 'next/link';

export default function BattlePage() {
  const [showInstructions, setShowInstructions] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-950 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-b from-red-600 to-red-800 rounded-full flex items-center justify-center">
              <span className="text-2xl">⚽</span>
            </div>
            <h1 className="text-4xl font-press-start text-white">BATALLA FUTBOLMON</h1>
            <div className="w-12 h-12 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
              <span className="text-2xl">🔥</span>
            </div>
          </div>
          <p className="text-gray-300 font-vt323 text-lg">Estilo Pokémon Rojo Fuego</p>

          <div className="flex justify-center space-x-4 mt-6">
            <Link href="/" className="gb-button px-4 py-2">
              MENÚ
            </Link>
            <button
              onClick={() => setShowInstructions(!showInstructions)}
              className="gb-button-a px-4 py-2"
            >
              {showInstructions ? 'OCULTAR' : 'AYUDA'}
            </button>
            <button
              onClick={() => window.location.reload()}
              className="gb-button-b px-4 py-2"
            >
              REINICIAR
            </button>
          </div>
        </header>

        {showInstructions && (
          <div className="mb-6 dialog-box">
            <div className="font-vt323 text-lg">
              <div className="font-press-start text-sm mb-2 text-center">¿CÓMO JUGAR?</div>
              <div className="space-y-2">
                <div>• Presiona <span className="font-bold">LUCHAR</span> para atacar</div>
                <div>• Selecciona un movimiento de la lista</div>
                <div>• Derrota al enemigo antes de que te derrote</div>
                <div>• Puedes <span className="font-bold">HUIR</span> para escapar</div>
              </div>
            </div>
            <div className="text-center mt-4">
              <button
                onClick={() => setShowInstructions(false)}
                className="gb-button px-6 py-2"
              >
                COMENZAR BATALLA
              </button>
            </div>
          </div>
        )}

        <div className="gameboy-screen mb-6" style={{ minHeight: '520px', padding: 0 }}>
          <PokemonBattle />
        </div>

        <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl p-4 border-2 border-gray-700">
          <div className="text-center font-press-start text-sm text-white mb-3">CONTROLES</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">A</span>
              </div>
              <div>
                <div className="text-white font-bold">LUCHAR</div>
                <div className="text-gray-400 text-sm">Seleccionar ataque</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">B</span>
              </div>
              <div>
                <div className="text-white font-bold">HUIR</div>
                <div className="text-gray-400 text-sm">Escapar batalla</div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-gray-900/50 px-4 py-2 rounded">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-300 text-sm font-vt323">MODO: BATALLA SALVAJE</span>
          </div>
          <p className="text-gray-500 text-sm mt-4 font-vt323">
            Sistema de batalla inspirado en Pokémon Rojo Fuego
          </p>
        </footer>
      </div>
    </div>
  );
}
