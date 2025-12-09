import { useState, useEffect, useRef } from 'react';

export const useAudio = (url: string, volume = 0.5, loop = false) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(url);
    audioRef.current.volume = volume;
    audioRef.current.loop = loop;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [url, volume, loop]);

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return { play, pause, stop, isPlaying };
};

// URLs de música (puedes usar estas o agregar tus propias)
export const audioTracks = {
  battle: '/audio/battle.mp3',
  overworld: '/audio/overworld.mp3',
  victory: '/audio/victory.mp3',
  capture: '/audio/capture.mp3',
};