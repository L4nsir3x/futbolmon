'use client';

import { useParams, useRouter } from 'next/navigation';
import { players, getTypeColor } from '../../../../lib/playersData';
import { ArrowLeft, Trophy, Flag, Users, Target, Zap, Activity, Shield, Flame } from 'lucide-react';

export default function PlayerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const playerId = parseInt(params.id as string);
  const player = players.find(p => p.id === playerId);

  if (!player) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-8 flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-3xl font-bold mb-4">Jugador no encontrado</h1>
        <button
          onClick={() => router.push('/players')}
          className="bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
        >
          Volver a Jugadores
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-4 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          Volver
        </button>
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-gray-400">#{player.id.toString().padStart(3, '0')}</span>
              <span className="text-4xl font-bold">{player.name}</span>
            </div>
            <p className="text-xl text-gray-400">{player.position} • {player.club}</p>
          </div>
          
          <div className="text-center">
            <div className="text-5xl font-bold text-yellow-400">{player.overall}</div>
            <div className="text-gray-400">OVERALL</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Información del jugador */}
        <div className="space-y-6">
          {/* Imagen/Placeholder */}
          <div className="bg-gradient-to-r from-blue-900 to-green-900 rounded-2xl p-8 h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl font-bold text-white/30 mb-4">{player.position}</div>
              <div className="text-2xl text-white">{player.height}cm • {player.weight}kg</div>
            </div>
          </div>
          
          {/* Tipos */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Especialidades
            </h3>
            <div className="flex flex-wrap gap-3">
              {player.type.map((t) => (
                <span key={t} className={`type-badge ${getTypeColor(t)} px-4 py-2`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          {/* Información adicional */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Flag className="h-5 w-5 text-blue-400" />
                <span className="text-gray-400">Nacionalidad</span>
              </div>
              <div className="text-lg font-bold">{player.nationality}</div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-green-400" />
                <span className="text-gray-400">Club</span>
              </div>
              <div className="text-lg font-bold">{player.club}</div>
            </div>
          </div>
        </div>

        {/* Estadísticas y Movimientos */}
        <div className="space-y-6">
          {/* Estadísticas */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-bold text-xl mb-6">Estadísticas</h3>
            <div className="space-y-4">
              {Object.entries(player.stats).map(([stat, value]) => (
                <div key={stat} className="space-y-2">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      {stat === 'pace' && <Zap className="h-4 w-4 text-yellow-500" />}
                      {stat === 'shooting' && <Target className="h-4 w-4 text-red-500" />}
                      {stat === 'passing' && <Activity className="h-4 w-4 text-blue-500" />}
                      {stat === 'dribbling' && <Flame className="h-4 w-4 text-orange-500" />}
                      {stat === 'defending' && <Shield className="h-4 w-4 text-green-500" />}
                      <span className="capitalize text-gray-300">{stat}</span>
                    </div>
                    <span className="font-bold">{value}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full"
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Movimientos */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="font-bold text-xl mb-4">Movimientos Especiales</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {player.moves.map((move, index) => (
                <div key={index} className="bg-gray-900 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="font-bold">{move}</span>
                  </div>
                  <div className="text-gray-400 text-sm mt-2">
                    Daño: {Math.floor(Math.random() * 50) + 50} • PP: {Math.floor(Math.random() * 10) + 10}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Descripción */}
          <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-xl p-6">
            <h3 className="font-bold text-xl mb-3">Descripción</h3>
            <p className="text-gray-300 leading-relaxed">{player.description}</p>
          </div>
        </div>
      </div>
    </main>
  );
}