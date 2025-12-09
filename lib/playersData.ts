export interface Player {
  id: number;
  name: string;
  club: string;
  nationality: string;
  position: string;
  overall: number;
  stats: {
    pace: number;
    shooting: number;
    passing: number;
    dribbling: number;
    defending: number;
    physical: number;
  };
  type: string[]; // Tipo de jugador (similar a tipos Pokémon)
  description: string;
  height: number;
  weight: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  moves: string[];
  image: string;
}

export const players: Player[] = [
  {
    id: 1,
    name: "Leo Messi",
    club: "Inter Miami",
    nationality: "Argentina",
    position: "Delantero",
    overall: 93,
    stats: {
      pace: 85,
      shooting: 94,
      passing: 92,
      dribbling: 96,
      defending: 38,
      physical: 65
    },
    type: ["Mago", "Creativo"],
    description: "El mago de la pelota. Con su dribbling excepcional y visión de juego, puede desequilibrar cualquier defensa.",
    height: 170,
    weight: 72,
    rarity: "legendary",
    moves: ["Regate Divino", "Tiro de Messi", "Pase Milimétrico", "Gol de Vaselina"],
    image: "/images/messi.png"
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Al-Nassr",
    nationality: "Portugal",
    position: "Delantero",
    overall: 92,
    stats: {
      pace: 87,
      shooting: 95,
      passing: 82,
      dribbling: 88,
      defending: 40,
      physical: 90
    },
    type: ["Ataque", "Potencia"],
    description: "Máquina goleadora con físico imponente. Especialista en remates y juego aéreo.",
    height: 187,
    weight: 83,
    rarity: "legendary",
    moves: ["Chilena", "Tiro Potente", "Salto de Águila", "Siuuuu"],
    image: "/images/ronaldo.png"
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    club: "PSG",
    nationality: "Francia",
    position: "Delantero",
    overall: 91,
    stats: {
      pace: 97,
      shooting: 89,
      passing: 80,
      dribbling: 91,
      defending: 36,
      physical: 78
    },
    type: ["Velocidad", "Ataque"],
    description: "El fenómeno francés con velocidad sobrehumana y frialdad frente al arco.",
    height: 178,
    weight: 73,
    rarity: "epic",
    moves: ["Aceleración Explosiva", "Definición Fría", "Regate Veloz", "Gol de Cazador"],
    image: "/images/mbappe.png"
  },
  {
    id: 4,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Bélgica",
    position: "Mediocampista",
    overall: 91,
    stats: {
      pace: 76,
      shooting: 88,
      passing: 95,
      dribbling: 85,
      defending: 65,
      physical: 78
    },
    type: ["Creativo", "Pase"],
    description: "El maestro del pase. Su visión y precisión en el último tercio son incomparables.",
    height: 181,
    weight: 76,
    rarity: "epic",
    moves: ["Pase de la Muerte", "Tiro Lejano", "Asistencia Perfecta", "Control del Medio"],
    image: "/images/debruyne.png"
  },
  {
    id: 5,
    name: "Virgil van Dijk",
    club: "Liverpool",
    nationality: "Países Bajos",
    position: "Defensa",
    overall: 90,
    stats: {
      pace: 80,
      shooting: 70,
      passing: 85,
      dribbling: 75,
      defending: 93,
      physical: 92
    },
    type: ["Defensa", "Fuerza"],
    description: "El muro de la defensa. Fuerza física imponente y liderazgo en la zaga.",
    height: 193,
    weight: 92,
    rarity: "epic",
    moves: ["Entrada Limpia", "Cabeza de Muro", "Liderazgo Defensivo", "Recuperación"],
    image: "/images/vandijk.png"
  },
  {
    id: 6,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Noruega",
    position: "Delantero",
    overall: 91,
    stats: {
      pace: 89,
      shooting: 94,
      passing: 65,
      dribbling: 80,
      defending: 45,
      physical: 93
    },
    type: ["Ataque", "Fuerza"],
    description: "Depredador del área. Instinto goleador innato y físico demoledor.",
    height: 194,
    weight: 88,
    rarity: "epic",
    moves: ["Remate de Artillero", "Fuerza Bruta", "Posición de Área", "Celebración Robot"],
    image: "/images/haaland.png"
  },
  {
    id: 7,
    name: "Luka Modrić",
    club: "Real Madrid",
    nationality: "Croacia",
    position: "Mediocampista",
    overall: 88,
    stats: {
      pace: 75,
      shooting: 82,
      passing: 90,
      dribbling: 89,
      defending: 72,
      physical: 68
    },
    type: ["Mago", "Control"],
    description: "El cerebro del equipo. Control absoluto del ritmo y distribución del juego.",
    height: 172,
    weight: 66,
    rarity: "rare",
    moves: ["Control del Tiempo", "Pase Largo", "Regate Elegante", "Visión de Juego"],
    image: "/images/modric.png"
  },
  {
    id: 8,
    name: "Thibaut Courtois",
    club: "Real Madrid",
    nationality: "Bélgica",
    position: "Portero",
    overall: 90,
    stats: {
      pace: 45,
      shooting: 25,
      passing: 85,
      dribbling: 40,
      defending: 30,
      physical: 88
    },
    type: ["Portero", "Agilidad"],
    description: "El guardián de la portería. Envergadura sobresaliente y reflejos felinos.",
    height: 199,
    weight: 96,
    rarity: "rare",
    moves: ["Estirada Imposible", "Salida Aérea", "Reflejos de Gato", "Lanzamiento Preciso"],
    image: "/images/courtois.png"
  }
];

export const playerTypes = [
  { name: "Mago", color: "bg-purple-500" },
  { name: "Creativo", color: "bg-blue-500" },
  { name: "Ataque", color: "bg-red-500" },
  { name: "Potencia", color: "bg-orange-500" },
  { name: "Velocidad", color: "bg-yellow-500" },
  { name: "Pase", color: "bg-cyan-500" },
  { name: "Defensa", color: "bg-green-500" },
  { name: "Fuerza", color: "bg-gray-800" },
  { name: "Control", color: "bg-indigo-500" },
  { name: "Portero", color: "bg-slate-600" },
  { name: "Agilidad", color: "bg-teal-500" }
];

export function getTypeColor(type: string): string {
  const typeObj = playerTypes.find(t => t.name === type);
  return typeObj ? typeObj.color : "bg-gray-400";
}

export function getRarityColor(rarity: string): string {
  switch (rarity) {
    case "common": return "bg-gray-400";
    case "rare": return "bg-blue-500";
    case "epic": return "bg-purple-600";
    case "legendary": return "bg-yellow-500";
    default: return "bg-gray-400";
  }
}