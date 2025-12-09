'use client';

import { useEffect, useRef } from 'react';

interface PlayerSpriteProps {
  direction: 'up' | 'down' | 'left' | 'right';
  isMoving: boolean;
}

export default function PlayerSprite({ direction, isMoving }: PlayerSpriteProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const animationRef = useRef<number>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawPlayer = (frame: number) => {
      ctx.clearRect(0, 0, 32, 48);
      
      // Animación de caminar
      const walkOffset = isMoving ? Math.sin(frame * 0.5) * 2 : 0;
      const legOffset = isMoving ? Math.sin(frame) * 3 : 0;

      // Color base según dirección
      let baseColor = '#3878c8';
      if (direction === 'up') baseColor = '#3878c8';
      if (direction === 'left') baseColor = '#285898';
      if (direction === 'right') baseColor = '#4898f8';

      // Cuerpo
      ctx.fillStyle = baseColor;
      ctx.fillRect(8 + walkOffset, 20, 16, 20);
      
      // Camiseta
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(12 + walkOffset, 22, 8, 12);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('10', 16 + walkOffset, 30);
      
      // Cabeza
      ctx.fillStyle = '#ffcc99';
      ctx.fillRect(8 + walkOffset, 8, 16, 12);
      
      // Ojos según dirección
      ctx.fillStyle = '#000000';
      if (direction === 'right') {
        ctx.fillRect(18 + walkOffset, 14, 2, 2);
        ctx.fillRect(22 + walkOffset, 14, 2, 2);
      } else if (direction === 'left') {
        ctx.fillRect(10 + walkOffset, 14, 2, 2);
        ctx.fillRect(6 + walkOffset, 14, 2, 2);
      } else {
        ctx.fillRect(12 + walkOffset, 14, 2, 2);
        ctx.fillRect(18 + walkOffset, 14, 2, 2);
      }
      
      // Pelo
      ctx.fillStyle = '#000000';
      ctx.fillRect(8 + walkOffset, 6, 16, 4);
      
      // Brazos
      ctx.fillStyle = baseColor;
      if (direction === 'right') {
        // Brazo derecho extendido
        ctx.fillRect(24 + walkOffset, 22, 8, 4);
        // Brazo izquierdo atrás
        ctx.fillRect(0 + walkOffset, 24, 8, 4);
      } else if (direction === 'left') {
        // Brazo izquierdo extendido
        ctx.fillRect(0 + walkOffset, 22, 8, 4);
        // Brazo derecho atrás
        ctx.fillRect(24 + walkOffset, 24, 8, 4);
      } else {
        // Brazos normales
        ctx.fillRect(0 + walkOffset, 22, 8, 4);
        ctx.fillRect(24 + walkOffset, 22, 8, 4);
      }
      
      // Piernas
      ctx.fillStyle = '#285898';
      ctx.fillRect(10 + walkOffset, 40 + legOffset, 4, 8);
      ctx.fillRect(18 + walkOffset, 40 - legOffset, 4, 8);
      
      // Zapatos
      ctx.fillStyle = '#000000';
      ctx.fillRect(8 + walkOffset, 46, 6, 2);
      ctx.fillRect(18 + walkOffset, 46, 6, 2);
    };

    // Animación
    if (isMoving) {
      animationRef.current = requestAnimationFrame(() => {
        frameRef.current += 0.1;
        drawPlayer(frameRef.current);
      });
    } else {
      drawPlayer(0);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [direction, isMoving]);

  return (
    <canvas
      ref={canvasRef}
      width={32}
      height={48}
      className="pixel-art absolute"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}