'use client';

import { useState, useEffect, useCallback } from 'react';
import PokemonTile from './PokemonStyleTile';
import PlayerSprite from './PlayerSprite';
import DialogBox from './DialogBox';

type TileType = 'grass' | 'path' | 'water' | 'tree' | 'building' | 'gym' | 'sign' | 'rock';

interface NPC {
  id: number;
  name: string;
  x: number;
  y: number;
  dialog: string[];
  sprite: 'trainer' | 'vendor' | 'girl' | 'boy';
}

interface MapData {
  tiles: TileType[][];
  npcs: NPC[];
  width: number;
  height: number;
}

export default function PokemonGameWorld() {
  const TILE_SIZE = 32;
  const MAP_WIDTH = 20;
  const MAP_HEIGHT = 15;
  const VISIBLE_WIDTH = 10;
  const VISIBLE_HEIGHT = 8;

  const [playerPos, setPlayerPos] = useState({ x: 5, y: 7 });
  const [cameraPos, setCameraPos] = useState({ x: 0, y: 0 });
  const [playerDirection, setPlayerDirection] = useState<'up'|'down'|'left'|'right'>('down');
  const [isMoving, setIsMoving] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogText, setDialogText] = useState('');
  const [currentMap, setCurrentMap] = useState<MapData | null>(null);
  const [inventory, setInventory] = useState({
    pokeballs: 5,
    potions: 3,
    money: 3500,
  });

  // Crear mapa estilo Pokémon
  const createMap = useCallback((): MapData => {
    const tiles: TileType[][] = Array(MAP_HEIGHT).fill(null).map(() => Array(MAP_WIDTH).fill('grass'));
    
    // Crear caminos principales
    for (let x = 0; x < MAP_WIDTH; x++) {
      // Camino horizontal central
      if (x >= 4 && x <= 15 && (x !== 10)) {
        tiles[7][x] = 'path';
      }
      // Camino vertical
      if (x >= 3 && x <= 12) {
        tiles[x][10] = 'path';
      }
    }
    
    // Crear ruta con hierba alta (para encuentros)
    for (let x = 5; x <= 14; x++) {
      for (let y = 3; y <= 5; y++) {
        if (Math.random() > 0.3) {
          tiles[y][x] = 'grass';
        }
      }
    }
    
    // Agua (lago)
    for (let x = 2; x <= 6; x++) {
      for (let y = 10; y <= 12; y++) {
        tiles[y][x] = 'water';
      }
    }
    
    // Edificios
    tiles[3][3] = 'building'; // Casa
    tiles[3][16] = 'building'; // Tienda
    tiles[11][14] = 'gym'; // Gimnasio
    
    // Árboles (bordes y bosques)
    for (let x = 0; x < MAP_WIDTH; x++) {
      tiles[0][x] = 'tree';
      tiles[MAP_HEIGHT - 1][x] = 'tree';
    }
    for (let y = 0; y < MAP_HEIGHT; y++) {
      tiles[y][0] = 'tree';
      tiles[y][MAP_WIDTH - 1] = 'tree';
    }
    
    // Rocas y signos
    tiles[6][8] = 'rock';
    tiles[8][12] = 'sign';
    
    // NPCs
    const npcs: NPC[] = [
      {
        id: 1,
        name: 'ENTRENADOR',
        x: 12,
        y: 6,
        dialog: ['¡Te estaba esperando!', '¿Listo para una batalla?', '¡Vamos a luchar!'],
        sprite: 'trainer'
      },
      {
        id: 2,
        name: 'VENDEDOR',
        x: 17,
        y: 3,
        dialog: ['¡Bienvenido!', 'Tenemos FutbolBalls', 'y Pociones en oferta.'],
        sprite: 'vendor'
      },
      {
        id: 3,
        name: 'CHICA',
        x: 8,
        y: 4,
        dialog: ['El PROF. FÚTBOL está', 'en su laboratorio.'],
        sprite: 'girl'
      }
    ];
    
    return { tiles, npcs, width: MAP_WIDTH, height: MAP_HEIGHT };
  }, []);

  useEffect(() => {
    setCurrentMap(createMap());
  }, [createMap]);

  // Actualizar cámara para seguir al jugador
  useEffect(() => {
    const newCameraX = Math.max(0, Math.min(playerPos.x - Math.floor(VISIBLE_WIDTH / 2), MAP_WIDTH - VISIBLE_WIDTH));
    const newCameraY = Math.max(0, Math.min(playerPos.y - Math.floor(VISIBLE_HEIGHT / 2), MAP_HEIGHT - VISIBLE_HEIGHT));
    setCameraPos({ x: newCameraX, y: newCameraY });
  }, [playerPos]);

  const movePlayer = useCallback((dx: number, dy: number) => {
    if (!currentMap || isMoving || showDialog) return;
    
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;
    
    // Verificar límites y tiles bloqueados
    if (newX >= 0 && newX < MAP_WIDTH && newY >= 0 && newY < MAP_HEIGHT) {
      const tile = currentMap.tiles[newY][newX];
      const blockedTiles: TileType[] = ['tree', 'water', 'rock'];
      
      if (!blockedTiles.includes(tile)) {
        setIsMoving(true);
        
        // Actualizar dirección
        if (dx > 0) setPlayerDirection('right');
        else if (dx < 0) setPlayerDirection('left');
        else if (dy > 0) setPlayerDirection('down');
        else if (dy < 0) setPlayerDirection('up');
        
        // Movimiento suave
        setTimeout(() => {
          setPlayerPos({ x: newX, y: newY });
          setIsMoving(false);
          checkTileEvents(newX, newY);
        }, 200);
      }
    }
  }, [playerPos, currentMap, isMoving, showDialog]);

  const checkTileEvents = (x: number, y: number) => {
    if (!currentMap) return;
    
    // Verificar NPCs
    const npc = currentMap.npcs.find(n => n.x === x && n.y === y);
    if (npc) {
      setDialogText(npc.dialog.join('\n'));
      setShowDialog(true);
    }
    
    // Encuentros aleatorios en hierba
    const tile = currentMap.tiles[y][x];
    if (tile === 'grass' && Math.random() > 0.85) {
      const encounters = [
        '¡Un MESSI salvaje apareció!',
        '¡Un RONALDO salvaje te desafía!',
        '¡Apareció un MBAPPÉ salvaje!',
        '¡Un HAALAND salvaje bloquea el camino!'
      ];
      setDialogText(encounters[Math.floor(Math.random() * encounters.length)]);
      setShowDialog(true);
      
      setTimeout(() => {
        window.location.href = '/battle';
      }, 2000);
    }
  };

  // Controles por teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          movePlayer(1, 0);
          break;
        case ' ':
        case 'Enter':
          if (showDialog) {
            setShowDialog(false);
          }
          break;
        case 'i':
        case 'I':
          // Abrir inventario
          setDialogText(`FutbolBalls: ${inventory.pokeballs}\nPociones: ${inventory.potions}\nDinero: ¥${inventory.money}`);
          setShowDialog(true);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, showDialog, inventory]);

  const renderNPCSprite = (npc: NPC) => {
    let color = '#e83838'; // Rojo para entrenadores
    
    if (npc.sprite === 'vendor') color = '#f8d038'; // Amarillo para vendedor
    if (npc.sprite === 'girl') color = '#f858f8'; // Rosa para chica
    if (npc.sprite === 'boy') color = '#58a0f8'; // Azul para chico
    
    return (
      <div 
        className="absolute"
        style={{
          left: (npc.x - cameraPos.x) * TILE_SIZE + (TILE_SIZE - 24) / 2,
          top: (npc.y - cameraPos.y) * TILE_SIZE - 16,
          width: 24,
          height: 32,
        }}
      >
        {/* Cuerpo NPC */}
        <div className="relative">
          <div className="w-6 h-8 mx-auto" style={{ backgroundColor: color }}></div>
          <div className="w-4 h-4 mx-auto -mt-1" style={{ backgroundColor: '#ffcc99' }}></div>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  };

  if (!currentMap) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin mb-4">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
          <p className="text-gray-300 font-press-start">CARGANDO...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Pantalla del juego */}
      <div className="gameboy-screen p-4">
        {/* Mapa visible */}
        <div 
          className="relative bg-gradient-to-b from-[#306230] to-[#0f380f]"
          style={{
            width: VISIBLE_WIDTH * TILE_SIZE,
            height: VISIBLE_HEIGHT * TILE_SIZE,
            margin: '0 auto',
          }}
        >
          {/* Tiles del mapa */}
          {Array.from({ length: VISIBLE_HEIGHT }).map((_, renderY) =>
            Array.from({ length: VISIBLE_WIDTH }).map((_, renderX) => {
              const mapX = cameraPos.x + renderX;
              const mapY = cameraPos.y + renderY;
              
              if (mapX >= 0 && mapX < MAP_WIDTH && mapY >= 0 && mapY < MAP_HEIGHT) {
                const tile = currentMap.tiles[mapY][mapX];
                
                return (
                  <div
                    key={`${renderX}-${renderY}`}
                    className="absolute"
                    style={{
                      left: renderX * TILE_SIZE,
                      top: renderY * TILE_SIZE,
                    }}
                  >
                    <PokemonTile 
                      type={tile} 
                      x={mapX} 
                      y={mapY}
                    />
                  </div>
                );
              }
              return null;
            })
          )}

          {/* NPCs */}
          {currentMap.npcs.map(npc => {
            if (npc.x >= cameraPos.x && npc.x < cameraPos.x + VISIBLE_WIDTH &&
                npc.y >= cameraPos.y && npc.y < cameraPos.y + VISIBLE_HEIGHT) {
              return renderNPCSprite(npc);
            }
            return null;
          })}

          {/* Jugador */}
          <div 
            className="absolute"
            style={{
              left: (playerPos.x - cameraPos.x) * TILE_SIZE - 8,
              top: (playerPos.y - cameraPos.y) * TILE_SIZE - 16,
            }}
          >
            <PlayerSprite direction={playerDirection} isMoving={isMoving} />
          </div>
        </div>

        {/* HUD inferior */}
        <div className="mt-4 bg-gradient-to-b from-[#f8f8f8] to-[#c0c0c0] border-4 border-[#404040] p-3">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-black font-press-start text-sm">JUGADOR</div>
              <div className="text-black font-vt323 text-lg">ASH</div>
            </div>
            <div className="text-right">
              <div className="text-black font-press-start text-sm">POSICIÓN</div>
              <div className="text-black font-vt323 text-lg">{playerPos.x},{playerPos.y}</div>
            </div>
          </div>
          
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="bg-gradient-to-b from-[#204020] to-[#102010] p-2">
              <div className="text-[#80c080] text-xs font-press-start">FUTBOLBALLS</div>
              <div className="text-white text-lg font-bold">{inventory.pokeballs}</div>
            </div>
            <div className="bg-gradient-to-b from-[#204020] to-[#102010] p-2">
              <div className="text-[#80c080] text-xs font-press-start">POCIONES</div>
              <div className="text-white text-lg font-bold">{inventory.potions}</div>
            </div>
            <div className="bg-gradient-to-b from-[#204020] to-[#102010] p-2">
              <div className="text-[#80c080] text-xs font-press-start">DINERO</div>
              <div className="text-white text-lg font-bold">¥{inventory.money}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Diálogo */}
      {showDialog && (
        <div className="dialog-box mt-4">
          <p className="font-vt323 text-lg whitespace-pre-line">{dialogText}</p>
        </div>
      )}

      {/* Controles */}
      <div className="mt-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-4 md:mb-0">
          <div className="text-gray-300 font-vt323 text-sm mb-2">CONTROLES:</div>
          <div className="grid grid-cols-3 gap-1">
            <div></div>
            <button 
              onClick={() => movePlayer(0, -1)}
              className="gb-button w-12 h-12"
            >
              ↑
            </button>
            <div></div>
            
            <button 
              onClick={() => movePlayer(-1, 0)}
              className="gb-button w-12 h-12"
            >
              ←
            </button>
            <button className="gb-button w-12 h-12 opacity-50">
              •
            </button>
            <button 
              onClick={() => movePlayer(1, 0)}
              className="gb-button w-12 h-12"
            >
              →
            </button>
            
            <div></div>
            <button 
              onClick={() => movePlayer(0, 1)}
              className="gb-button w-12 h-12"
            >
              ↓
            </button>
            <div></div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={() => {
              setDialogText('¡Guardando partida...\n¡Guardado exitoso!');
              setShowDialog(true);
            }}
            className="gb-button-a px-6 py-3 font-press-start"
          >
            GUARDAR
          </button>
          
          <button 
            onClick={() => {
              setDialogText(`INVENTARIO:\nFutbolBalls: ${inventory.pokeballs}\nPociones: ${inventory.potions}\nDinero: ¥${inventory.money}`);
              setShowDialog(true);
            }}
            className="gb-button-b px-6 py-3 font-press-start"
          >
            MOCHILA
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="gb-button px-6 py-3 font-press-start"
          >
            MENÚ
          </button>
        </div>
      </div>

      {/* Leyenda */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center space-x-6 bg-gray-900/50 px-6 py-2 rounded">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-700"></div>
            <span className="text-gray-300 text-sm">Hierba (Encuentros)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-800"></div>
            <span className="text-gray-300 text-sm">Camino</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-700"></div>
            <span className="text-gray-300 text-sm">Entrenador</span>
          </div>
        </div>
      </div>
    </div>
  );
}