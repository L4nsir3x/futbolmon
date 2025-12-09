'use client';

import React, { useState, useEffect, useRef } from 'react';
import { players } from '../lib/playersData';

export default function PokemonBattle() {
  const [playerHp, setPlayerHp] = useState(100);
  const [enemyHp, setEnemyHp] = useState(100);
  const [battleState, setBattleState] = useState('start');
  const [message, setMessage] = useState('');
  const [showMoveMenu, setShowMoveMenu] = useState(false);
  const [lastEnemyHp, setLastEnemyHp] = useState(100);
  const [lastPlayerHp, setLastPlayerHp] = useState(100);

  const player = players[0];
  const enemy = players[1];

  const enemyRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (battleState === 'start') {
      setMessage(`¡Un ${enemy.name} salvaje apareció!`);
      setTimeout(() => {
        setBattleState('select');
        setMessage('¿Qué debería hacer?');
      }, 1800);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battleState]);

  const attack = (moveIndex: number) => {
    const move = player.moves[moveIndex];
    setShowMoveMenu(false);
    setBattleState('attack');
    setMessage(`${player.name} usó ${move}!`);

    if (playerRef.current) {
      playerRef.current.classList.add('attack-advance');
      setTimeout(() => playerRef.current && playerRef.current.classList.remove('attack-advance'), 300);
    }

    setTimeout(() => {
      const damage = Math.floor(Math.random() * 30) + 20;
      const newEnemyHp = Math.max(0, enemyHp - damage);
      setLastEnemyHp(enemyHp);
      setEnemyHp(newEnemyHp);

      if (enemyRef.current) {
        enemyRef.current.classList.add('animate-shake');
        setTimeout(() => enemyRef.current && enemyRef.current.classList.remove('animate-shake'), 300);
      }

      setMessage(`¡Le quitó ${damage}PS al rival!`);

      if (newEnemyHp <= 0) {
        setTimeout(() => {
          setMessage(`¡${enemy.name} se debilitó!`);
          setBattleState('end');
        }, 900);
      } else {
        setTimeout(() => enemyTurn(), 1400);
      }
    }, 900);
  };

  const enemyTurn = () => {
    setBattleState('enemy');
    const moveIndex = Math.floor(Math.random() * enemy.moves.length);
    const move = enemy.moves[moveIndex];
    setMessage(`¡${enemy.name} usó ${move}!`);

    if (enemyRef.current) {
      enemyRef.current.classList.add('attack-advance-enemy');
      setTimeout(() => enemyRef.current && enemyRef.current.classList.remove('attack-advance-enemy'), 300);
    }

    setTimeout(() => {
      const damage = Math.floor(Math.random() * 25) + 15;
      const newPlayerHp = Math.max(0, playerHp - damage);
      setLastPlayerHp(playerHp);
      setPlayerHp(newPlayerHp);

      if (playerRef.current) {
        playerRef.current.classList.add('animate-shake');
        setTimeout(() => playerRef.current && playerRef.current.classList.remove('animate-shake'), 300);
      }

      setMessage(`¡Perdiste ${damage}PS!`);

      if (newPlayerHp <= 0) {
        setTimeout(() => {
          setMessage(`¡${player.name} se debilitó!`);
          setBattleState('end');
        }, 900);
      } else {
        setTimeout(() => {
          setBattleState('select');
          setMessage('¿Qué debería hacer?');
        }, 1200);
      }
    }, 900);
  };

  /** ---------------------------------------------------
   *  BARRA DE VIDA FIRE-RED — ARREGLADA
   * --------------------------------------------------*/
  const renderHealthBar = (
    hp: number,
    maxHp: number,
    name: string,
    level: number,
    isEnemy: boolean = false
  ) => {
    const hpPercentage = Math.round((hp / maxHp) * 100);
    let barColor = 'bg-green-500';
    if (hpPercentage <= 20) barColor = 'bg-red-500';
    else if (hpPercentage <= 50) barColor = 'bg-yellow-500';

    return (
      <div
        className={`absolute z-20 
          ${isEnemy ? 'top-4 right-4' : 'bottom-24 left-4'}
          bg-[#f8f8f8] border-4 border-[#2a2a2a] 
          p-2 w-52 shadow-[4px_4px_0px_#000] rounded-sm`}
      >
        <div className="flex justify-between mb-1">
          <span className="font-press-start text-sm text-black">{name}</span>
          <span className="font-press-start text-sm text-black">Nv {level}</span>
        </div>

        <div className="w-full bg-gray-300 h-4 border-2 border-black">
          <div className={`${barColor} h-full`} style={{ width: `${hpPercentage}%` }}></div>
        </div>

        <div className="text-right text-xs font-vt323 text-black mt-1">
          {hp}/{maxHp}
        </div>
      </div>
    );
  };

  /** -----------------------------------------------------
   *  SPRITES
   * ----------------------------------------------------*/
  const renderSprites = () => (
    <>
      <div className="absolute top-8 right-16 z-10">
        <div ref={enemyRef} className="relative w-32 h-32">
          <img src="/sprites/ronaldo-front.png" alt="enemy" className="w-full h-full pixelated select-none" />
        </div>
      </div>

      <div className="absolute bottom-28 left-12 z-10">
        <div ref={playerRef} className="relative w-44 h-44">
          <img src="/sprites/messi-back.png" alt="player" className="w-full h-full pixelated select-none" />
        </div>
      </div>
    </>
  );

  /** -----------------------------------------------------
   *  CAJA DE DIÁLOGO
   * ----------------------------------------------------*/
  const renderDialogBox = () => (
    <div className="absolute bottom-0 left-0 right-0 z-30">
      <div className="bg-[#f8f8f8] border-4 border-[#2a2a2a] shadow-[4px_4px_0px_#000]">
        <div className="p-4 min-h-[90px] flex items-center">
          <div className="text-black text-lg font-vt323">{message}</div>
        </div>

        {battleState === 'select' && !showMoveMenu && (
          <div className="grid grid-cols-2 border-t-2 border-black">
            <button
              onClick={() => setShowMoveMenu(true)}
              className="p-4 text-left border-r-2 border-b-2 border-black hover:bg-gray-200 active:bg-gray-300 bg-[#f8f8f8]"
            >
              <div className="text-black font-press-start text-sm">LUCHAR</div>
            </button>

            <button
              onClick={() => setMessage('¡No tienes otros FutbolMon!')}
              className="p-4 text-left border-b-2 border-black hover:bg-gray-200 active:bg-gray-300 bg-[#f8f8f8]"
            >
              <div className="text-black font-press-start text-sm">FUTBOLMON</div>
            </button>

            <button
              onClick={() => setMessage('¡La mochila está vacía!')}
              className="p-4 text-left border-r-2 border-black hover:bg-gray-200 active:bg-gray-300 bg-[#f8f8f8]"
            >
              <div className="text-black font-press-start text-sm">MOCHILA</div>
            </button>

            <button
              onClick={() => {
                setMessage('¡Has huido de la batalla!');
                setTimeout(() => (window.location.href = '/'), 900);
              }}
              className="p-4 text-left hover:bg-gray-200 active:bg-gray-300 bg-[#f8f8f8]"
            >
              <div className="text-black font-press-start text-sm">HUIR</div>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  /** -----------------------------------------------------
   *  MENÚ DE MOVIMIENTOS
   * ----------------------------------------------------*/
  const renderMoveMenu = () => {
    if (!showMoveMenu) return null;

    return (
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-40">
        <div className="bg-[#f8f8f8] border-4 border-[#2a2a2a] shadow-[4px_4px_0px_#000] w-80 mx-4">
          <div className="p-4">
            <div className="text-black font-press-start text-sm mb-4">Elige un movimiento:</div>

            <div className="grid grid-cols-2 gap-2">
              {player.moves.slice(0, 4).map((move, index) => (
                <button
                  key={index}
                  onClick={() => attack(index)}
                  className="p-3 text-left border-2 border-black bg-[#f8f8f8] hover:bg-gray-200 active:bg-gray-300"
                >
                  <div className="text-black font-bold text-sm">{move}</div>
                  <div className="text-gray-600 text-xs">PP 15/15</div>
                </button>
              ))}
            </div>

            <div className="mt-4 text-center">
              <button
                onClick={() => setShowMoveMenu(false)}
                className="px-6 py-2 bg-gray-400 border-2 border-black text-black font-press-start text-sm hover:bg-gray-300"
              >
                ATRÁS
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /** -----------------------------------------------------
   *  PANTALLA FINAL
   * ----------------------------------------------------*/
  const renderEndScreen = () => {
    if (battleState !== 'end') return null;
    const playerWon = playerHp > 0;

    return (
      <div className="absolute inset-0 bg-black/90 flex items-center justify-center z-50">
        <div className="bg-[#f8f8f8] border-4 border-[#2a2a2a] shadow-[4px_4px_0px_#000] w-80 mx-4">
          <div className="p-6 text-center">
            <div className="text-2xl font-press-start text-black mb-4">
              {playerWon ? '¡VICTORIA!' : '¡DERROTA!'}
            </div>

            <div className="text-black font-vt323 text-lg mb-6">
              {playerWon ? `Has derrotado a\n${enemy.name}` : `${player.name}\nse ha debilitado`}
            </div>

            {playerWon && (
              <div className="bg-gradient-to-b from-green-900 to-green-800 p-4 mb-4">
                <div className="text-green-300 text-sm font-press-start">GANASTE</div>
                <div className="text-white text-xl font-bold">¥500</div>
                <div className="text-green-300 text-sm font-press-start">DE DINERO</div>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full px-6 py-3 bg-[#f8f8f8] border-2 border-black text-black font-press-start text-sm hover:bg-gray-200"
              >
                NUEVA BATALLA
              </button>

              <button
                onClick={() => (window.location.href = '/')}
                className="w-full px-6 py-3 bg-gradient-to-b from-gray-600 to-gray-800 border-2 border-black text-white font-press-start text-sm hover:bg-gray-700"
              >
                MENÚ PRINCIPAL
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /** -----------------------------------------------------
   *  RENDER PRINCIPAL
   * ----------------------------------------------------*/
  return (
    <div className="relative w-full h-full min-h-[500px] bg-gradient-to-b from-[#9bd1a4] to-[#6cac7d] overflow-hidden rounded-xl border-4 border-black">

      {/* PLATAFORMAS */}
      <div className="absolute inset-0">
        <div className="absolute top-16 right-10 w-40 h-20 bg-[#f7f2d9] rounded-full shadow-inner border border-[#d1c8a5]"></div>
        <div className="absolute bottom-20 left-10 w-56 h-28 bg-[#e6d8b5] rounded-full shadow-inner border border-[#c8b894]"></div>
      </div>

      {/* BARRAS Y SPRITES */}
      {renderHealthBar(enemyHp, 100, enemy.name, enemy.overall, true)}
      {renderHealthBar(playerHp, 100, player.name, player.overall, false)}

      {renderSprites()}

      {renderDialogBox()}
      {renderMoveMenu()}
      {renderEndScreen()}
    </div>
  );
}
