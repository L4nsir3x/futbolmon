'use client';

import { useState, useEffect } from 'react';
import PlayerCard from '../../../components/PlayerCard';
import { players } from '../../../lib/playersData';
import { Trophy, Users, TrendingUp } from 'lucide-react';

export default function CollectionPage() {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [collectedPlayers, setCollectedPlayers] = useState(players.slice(0, 3));

  useEffect(() => {
    const stored = localStorage.getItem('futbolmon-collection');
    if (stored) {
      const ids = JSON.parse(stored);
      setCollectedIds(ids);
      setCollectedPlayers(players.filter(p => ids.includes(p.id)));
    }
  }, []);

  const totalValue = collectedPlayers.reduce((sum, player) => {
    const value = {
      common: 1000,
      rare: 5000,
      epic: 25000,
      legendary: 100000
    }[player.rarity];
    return sum + value;
  }, 0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Mi Colección</h1>
        <p className="text-gray-400">{collectedIds.length} de {players.length} jugadores capturados</p>
      </header>

      {/* Stats de la colección */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-900/50 to-blue-700/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <Trophy className="h-12 w-12 text-yellow-400" />
            <div>
              <div className="text-3xl font-bold">{collectedIds.length}</div>
              <div className="text-gray-300">Jugadores Capturados</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-900/50 to-green-700/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <TrendingUp className="h-12 w-12 text-green-400" />
            <div>
              <div className="text-3xl font-bold">
                {players.filter(p => collectedIds.includes(p.id) && p.rarity === 'legendary').length}
              </div>
              <div className="text-gray-300">Legendarios</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-900/50 to-purple-700/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <Users className="h-12 w-12 text-purple-400" />
            <div>
              <div className="text-3xl font-bold">${totalValue.toLocaleString()}</div>
              <div className="text-gray-300">Valor de Colección</div>
            </div>
          </div>
        </div>
      </div>

      {/* Jugadores coleccionados */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Mis Jugadores</h2>
        {collectedPlayers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collectedPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} showDetails={true} />
            ))}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-12 text-center">
            <div className="text-6xl mb-4">🏃‍♂️</div>
            <h3 className="text-2xl font-bold mb-2">Colección vacía</h3>
            <p className="text-gray-400 mb-6">¡Ve a la sección de jugadores y empieza a capturar!</p>
            <a 
              href="/players" 
              className="inline-block bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
            >
              Explorar Jugadores
            </a>
          </div>
        )}
      </div>
    </main>
  );
}