export interface Quest {
  id: number;
  title: string;
  description: string;
  objective: string;
  reward: {
    coins: number;
    experience: number;
    item?: string;
  };
  completed: boolean;
  type: 'capture' | 'battle' | 'explore';
  target: number; // ID del jugador o cantidad
  currentProgress: number;
  requiredProgress: number;
}

export const initialQuests: Quest[] = [
  {
    id: 1,
    title: 'Primeros Pasos',
    description: 'Captura tu primer jugador',
    objective: 'Captura cualquier jugador',
    reward: {
      coins: 500,
      experience: 100,
      item: 'FutbolBall x5'
    },
    completed: false,
    type: 'capture',
    target: 0,
    currentProgress: 0,
    requiredProgress: 1
  },
  {
    id: 2,
    title: 'Rival Inicial',
    description: 'Derrota al Entrenador Carlos',
    objective: 'Gana una batalla contra Carlos',
    reward: {
      coins: 1000,
      experience: 200,
      item: 'Poción x3'
    },
    completed: false,
    type: 'battle',
    target: 1, // ID del NPC
    currentProgress: 0,
    requiredProgress: 1
  },
  {
    id: 3,
    title: 'Coleccionista',
    description: 'Captura 5 jugadores diferentes',
    objective: 'Expande tu colección',
    reward: {
      coins: 2000,
      experience: 500,
      item: 'FutbolBall Premium x2'
    },
    completed: false,
    type: 'capture',
    target: 0,
    currentProgress: 0,
    requiredProgress: 5
  }
];

export function updateQuestProgress(questId: number, progress: number) {
  const quests = JSON.parse(localStorage.getItem('futbolmon-quests') || JSON.stringify(initialQuests));
  const quest = quests.find((q: Quest) => q.id === questId);
  
  if (quest && !quest.completed) {
    quest.currentProgress += progress;
    
    if (quest.currentProgress >= quest.requiredProgress) {
      quest.completed = true;
      // Dar recompensa
      const inventory = JSON.parse(localStorage.getItem('futbolmon-inventory') || '{"coins": 0}');
      inventory.coins += quest.reward.coins;
      localStorage.setItem('futbolmon-inventory', JSON.stringify(inventory));
    }
    
    localStorage.setItem('futbolmon-quests', JSON.stringify(quests));
  }
}