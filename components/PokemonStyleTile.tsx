'use client';

import { useEffect, useRef } from 'react';

interface PokemonTileProps {
  type: 'grass' | 'path' | 'water' | 'tree' | 'building' | 'sign' | 'rock' | 'gym';
  x: number;
  y: number;
}

export default function PokemonTile({ type, x, y }: PokemonTileProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const size = 32;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Limpiar canvas
    ctx.clearRect(0, 0, size, size);

    // Dibujar según el tipo
    switch (type) {
      case 'grass':
        // Césped verde con patrones
        ctx.fillStyle = '#4a752c';
        ctx.fillRect(0, 0, size, size);
        
        // Patrón de hierba
        ctx.fillStyle = '#8bb174';
        for (let i = 0; i < 4; i++) {
          for (let j = 0; j < 4; j++) {
            if ((i + j) % 3 === 0) {
              ctx.fillRect(i * 8 + 2, j * 8 + 2, 4, 4);
            }
          }
        }
        break;

      case 'path':
        // Camino marrón
        ctx.fillStyle = '#a89050';
        ctx.fillRect(0, 0, size, size);
        
        // Textura del camino
        ctx.fillStyle = '#786840';
        ctx.fillRect(8, 0, 16, 32);
        ctx.fillRect(0, 8, 32, 16);
        
        // Detalles
        ctx.fillStyle = '#c0a860';
        ctx.fillRect(12, 12, 8, 8);
        break;

      case 'water':
        // Agua azul con movimiento
        ctx.fillStyle = '#3878c8';
        ctx.fillRect(0, 0, size, size);
        
        // Olas
        ctx.fillStyle = '#58a0f8';
        ctx.fillRect(0, 8, 32, 4);
        ctx.fillRect(0, 20, 32, 4);
        ctx.fillRect(8, 0, 4, 32);
        ctx.fillRect(20, 0, 4, 32);
        break;

      case 'tree':
        // Árbol verde
        ctx.fillStyle = '#204020';
        ctx.fillRect(0, 0, size, size);
        
        // Tronco
        ctx.fillStyle = '#783820';
        ctx.fillRect(12, 16, 8, 16);
        
        // Hojas
        ctx.fillStyle = '#306030';
        ctx.beginPath();
        ctx.arc(16, 12, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Detalles hojas
        ctx.fillStyle = '#408040';
        ctx.fillRect(10, 8, 4, 4);
        ctx.fillRect(18, 8, 4, 4);
        break;

      case 'building':
        // Edificio rojo
        ctx.fillStyle = '#c83838';
        ctx.fillRect(0, 0, size, size);
        
        // Ventanas
        ctx.fillStyle = '#f8d038';
        ctx.fillRect(6, 8, 6, 8);
        ctx.fillRect(20, 8, 6, 8);
        
        // Puerta
        ctx.fillStyle = '#783820';
        ctx.fillRect(12, 20, 8, 12);
        break;

      case 'gym':
        // Gimnasio
        ctx.fillStyle = '#f8d038';
        ctx.fillRect(0, 0, size, size);
        
        // Letrero
        ctx.fillStyle = '#e83838';
        ctx.fillRect(8, 4, 16, 8);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GYM', 16, 10);
        
        // Puertas
        ctx.fillStyle = '#a08020';
        ctx.fillRect(4, 20, 8, 12);
        ctx.fillRect(20, 20, 8, 12);
        break;

      case 'sign':
        // Cartel
        ctx.fillStyle = '#c0c0c0';
        ctx.fillRect(0, 0, size, size);
        
        // Poste
        ctx.fillStyle = '#808080';
        ctx.fillRect(14, 8, 4, 24);
        
        // Signo
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(4, 4, 24, 12);
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('!', 16, 12);
        break;

      case 'rock':
        // Roca
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, size, size);
        
        // Forma de roca
        ctx.fillStyle = '#a0a0a0';
        ctx.beginPath();
        ctx.arc(16, 16, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Sombras
        ctx.fillStyle = '#585858';
        ctx.fillRect(4, 4, 8, 8);
        ctx.fillRect(20, 20, 8, 8);
        break;
    }

    // Borde del tile
    ctx.strokeStyle = '#204020';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
  }, [type]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className="pixel-art"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}