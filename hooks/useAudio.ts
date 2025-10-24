
import { useState, useEffect } from 'react';

interface AudioControls {
  play: () => void;
}

const useAudio = (url: string): AudioControls => {
  const [audio] = useState(() => new Audio(url));

  useEffect(() => {
    // Optional: Preload audio
    audio.load();
    
    // Cleanup
    return () => {
      audio.pause();
    };
  }, [audio]);

  const play = () => {
    audio.currentTime = 0;
    audio.play().catch(e => console.error("Error playing audio:", e));
  };

  return { play };
};

export default useAudio;
