'use client';

import { useState } from 'react';
import PlayerCard from '../../../components/PlayerCard';
import { players, playerTypes } from '../../../lib/playersData';
import { Search, Filter, X } from 'lucide-react';

export default function PlayersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedRarity, setSelectedRarity] = useState<string>('');

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.club.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.nationality.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = !selectedType || player.type.includes(selectedType);
    const matchesRarity = !selectedRarity || player.rarity === selectedRarity;
    
    return matchesSearch && matchesType && matchesRarity;
  });

  const handleCapture = (playerId: number) => {
    const collection = JSON.parse(localStorage.getItem('futbolmon-collection') || '[]');
    if (!collection.includes(playerId)) {
      collection.push(playerId);
      localStorage.setItem('futbolmon-collection', JSON.stringify(collection));
      alert('¡Jugador capturado!');
    } else {
      alert('¡Ya tienes este jugador en tu colección!');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Todos los Jugadores</h1>
        <p className="text-gray-400">Explora y captura jugadores para tu equipo</p>
      </header>

      {/* Filtros */}
      <div className="bg-gray-800 rounded-xl p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Buscar jugador, club o nacionalidad..."
              className="w-full pl-10 pr-4 py-3 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4">
            <select
              className="bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">Todos los tipos</option>
              {playerTypes.map(type => (
                <option key={type.name} value={type.name}>{type.name}</option>
              ))}
            </select>
            
            <select
              className="bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedRarity}
              onChange={(e) => setSelectedRarity(e.target.value)}
            >
              <option value="">Todas las rarezas</option>
              <option value="common">Común</option>
              <option value="rare">Raro</option>
              <option value="epic">Épico</option>
              <option value="legendary">Legendario</option>
            </select>
          </div>
        </div>
        
        {/* Filtros activos */}
        {(selectedType || selectedRarity) && (
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-gray-400">Filtros activos:</span>
            {selectedType && (
              <button 
                onClick={() => setSelectedType('')}
                className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1 hover:bg-blue-600"
              >
                Tipo: {selectedType}
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedRarity && (
              <button 
                onClick={() => setSelectedRarity('')}
                className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1 hover:bg-purple-600"
              >
                Rareza: {selectedRarity}
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Grid de jugadores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPlayers.map((player) => (
          <PlayerCard 
            key={player.id} 
            player={player} 
            showDetails={true}
            onCapture={() => handleCapture(player.id)}
          />
        ))}
      </div>

      {filteredPlayers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⚽</div>
          <h3 className="text-2xl font-bold mb-2">No se encontraron jugadores</h3>
          <p className="text-gray-400">Intenta con otros filtros de búsqueda</p>
        </div>
      )}
    </main>
  );
}