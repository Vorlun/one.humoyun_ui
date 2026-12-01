"use client";

import { useState, useCallback } from "react";
import { sound } from "../lib/sound";

export function useSound() {
  const [isMuted, setIsMuted] = useState<boolean>(() => sound.getIsMuted());

  const toggleSound = useCallback(() => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  }, []);

  const playHover = useCallback(() => sound.playHover(), []);
  const playClick = useCallback(() => sound.playClick(), []);
  const playSuccess = useCallback(() => sound.playSuccess(), []);
  const playCommandPalette = useCallback(() => sound.playCommandPalette(), []);

  return {
    isMuted,
    toggleSound,
    playHover,
    playClick,
    playSuccess,
    playCommandPalette,
  };
}
