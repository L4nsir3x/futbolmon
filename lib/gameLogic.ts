import { Player, players } from './playersData';

export interface GameState {
  collectedPlayers: number[];
  coins: number;
  battlesWon: number;
  captureAttempts: number;
}

export const initialGameState: GameState = {
  collectedPlayers: [1, 2], // Messi y CR7 iniciales
  coins: 1000,
  battlesWon: 0,
  captureAttempts: 0,
};

export function getGameState(): GameState {
  if (typeof window === 'undefined') return initialGameState;
  
  const saved = localStorage.getItem('futbolmon-game-state');
  if (saved) {
    return JSON.parse(saved);
  }
  return initialGameState;
}

export function saveGameState(state: GameState) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('futbolmon-game-state', JSON.stringify(state));
  }
}

export function capturePlayer(playerId: number): boolean {
  const state = getGameState();
  
  if (state.collectedPlayers.includes(playerId)) {
    return false; // Ya capturado
  }
  
  const player = players.find(p => p.id === playerId);
  if (!player) return false;
  
  // Calcular probabilidad de captura basada en rareza
  const captureRates = {
    common: 0.8,
    rare: 0.5,
    epic: 0.3,
    legendary: 0.1,
  };
  
  const success = Math.random() < captureRates[player.rarity];
  
  if (success) {
    state.collectedPlayers.push(playerId);
    state.captureAttempts++;
    saveGameState(state);
    return true;
  }
  
  state.captureAttempts++;
  saveGameState(state);
  return false;
}

export function getCollection(): Player[] {
  const state = getGameState();
  return players.filter(player => state.collectedPlayers.includes(player.id));
}

export function addCoins(amount: number) {
  const state = getGameState();
  state.coins += amount;
  saveGameState(state);
}