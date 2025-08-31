import React, { useState, useCallback } from "react";
import { Button } from "./Button";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

interface TTSProps {
  text: string;
  speed?: number;
  voice?: string;
  className?: string;
}

export function TTS({ text, speed = 1, voice, className = "" }: TTSProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [synthesis, setSynthesis] = useState<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback(() => {
    if (!text.trim()) return;

    if (synthesis && isPaused) {
      // Resume paused speech
      speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    // Stop any current speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speed;
    
    if (voice) {
      const voices = speechSynthesis.getVoices();
      const selectedVoice = voices.find(v => v.name === voice);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
    }

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setSynthesis(null);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setSynthesis(null);
    };

    setSynthesis(utterance);
    speechSynthesis.speak(utterance);
  }, [text, speed, voice, synthesis, isPaused]);

  const pause = useCallback(() => {
    speechSynthesis.pause();
    setIsPaused(true);
    setIsPlaying(false);
  }, []);

  const stop = useCallback(() => {
    speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setSynthesis(null);
  }, []);

  if (!text.trim()) {
    return (
      <Button variant="outline" disabled className={className}>
        <VolumeX size={16} />
        No text
      </Button>
    );
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      {!isPlaying && !isPaused && (
        <Button onClick={speak} variant="outline">
          <Volume2 size={16} />
          Read aloud
        </Button>
      )}
      
      {isPlaying && (
        <Button onClick={pause} variant="outline">
          <Pause size={16} />
          Pause
        </Button>
      )}
      
      {isPaused && (
        <Button onClick={speak} variant="outline">
          <Play size={16} />
          Resume
        </Button>
      )}
      
      {(isPlaying || isPaused) && (
        <Button onClick={stop} variant="outline">
          <VolumeX size={16} />
          Stop
        </Button>
      )}
    </div>
  );
}