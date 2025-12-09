import { Player, getTypeColor, getRarityColor } from '../lib/playersData';
import { Heart, Zap, Target, Shield, Activity, Flame } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  showDetails?: boolean;
  onCapture?: () => void;
}

export default function PlayerCard({ player, showDetails = false, onCapture }: PlayerCardProps) {
  return (
    <div className={`player-card bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 shadow-xl ${player.rarity === 'legendary' ? 'border-yellow-500' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${getRarityColor(player.rarity)}`}>
              {player.rarity.toUpperCase()}
            </span>
            <span className="text-gray-400">#{player.id.toString().padStart(3, '0')}</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">{player.name}</h3>
          <p className="text-gray-400 text-sm">{player.club} • {player.nationality}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-yellow-400">{player.overall}</div>
          <div className="text-sm text-gray-400">OVERALL</div>
        </div>
      </div>
      
      {/* Imagen del jugador (placeholder) */}
      <div className="bg-gradient-to-r from-blue-900 to-green-900 rounded-lg h-48 flex items-center justify-center mb-4 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl font-bold text-white/20">{player.position.charAt(0)}</div>
        </div>
        <div className="relative z-10 text-center">
          <div className="text-4xl font-bold text-white mb-2">{player.position}</div>
          <div className="text-white/80">{player.height}cm • {player.weight}kg</div>
        </div>
      </div>
      
      {/* Tipos */}
      <div className="flex flex-wrap gap-2 mb-4">
        {player.type.map((t) => (
          <span key={t} className={`type-badge ${getTypeColor(t)}`}>
            {t}
          </span>
        ))}
      </div>
      
      {/* Estadísticas */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-yellow-500" />
          <span className="text-sm text-gray-300">Ritmo</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div className="bg-yellow-500 stat-bar" style={{ width: `${player.stats.pace}%` }}></div>
          </div>
          <span className="text-sm font-bold text-white">{player.stats.pace}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-red-500" />
          <span className="text-sm text-gray-300">Tiro</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div className="bg-red-500 stat-bar" style={{ width: `${player.stats.shooting}%` }}></div>
          </div>
          <span className="text-sm font-bold text-white">{player.stats.shooting}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-blue-500" />
          <span className="text-sm text-gray-300">Pase</span>
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div className="bg-blue-500 stat-bar" style={{ width: `${player.stats.passing}%` }}></div>
          </div>
          <span className="text-sm font-bold text-white">{player.stats.passing}</span>
        </div>
      </div>
      
      {/* Movimientos */}
      {showDetails && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <h4 className="font-bold text-white mb-2">Movimientos Especiales</h4>
          <div className="flex flex-wrap gap-2">
            {player.moves.slice(0, 3).map((move, index) => (
              <span key={index} className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full">
                {move}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Botón Capturar */}
      {onCapture && (
        <button
          onClick={onCapture}
          className="mt-4 w-full bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold py-2 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all"
        >
          <div className="flex items-center justify-center gap-2">
            <Heart className="h-4 w-4" />
            Capturar Jugador
          </div>
        </button>
      )}
    </div>
  );
}