"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";

interface ThemeAndAudioContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  isMusicPlaying: boolean;
  toggleMusic: () => void;
}

const ThemeAndAudioContext = createContext<ThemeAndAudioContextValue>({
  theme: "light",
  toggleTheme: () => {},
  isMusicPlaying: false,
  toggleMusic: () => {},
});

export function ThemeAndAudioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  // Load saved theme
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mmi_theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.classList.toggle("dark", saved === "dark");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("mmi_theme", next);
        document.documentElement.classList.toggle("dark", next === "dark");
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Gentle slow ambient study music synthesizer (Web Audio API, ~55 BPM lo-fi/ambient chords)
  const startAmbientMusic = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.06, ctx.currentTime);
      master.connect(ctx.destination);
      masterGainRef.current = master;

      // Soft warm chords: Cmaj7, Am7, Fmaj7, G6
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 329.63],
      ];
      const melody = [523.25, 493.88, 440.0, 392.0, 329.63, 392.0, 440.0, 523.25];
      let step = 0;

      const playStep = () => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const now = audioCtxRef.current.currentTime;

        // Play warm chord every 2 steps (slow 3.2s per chord)
        if (step % 2 === 0) {
          const chord = chords[(step / 2) % chords.length];
          chord.forEach((freq) => {
            const osc = audioCtxRef.current!.createOscillator();
            const gain = audioCtxRef.current!.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.18, now + 0.8);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 3.1);
            osc.connect(gain);
            gain.connect(masterGainRef.current!);
            osc.start(now);
            osc.stop(now + 3.2);
          });
        }

        // Play soft slow bell/piano-like note
        const noteFreq = melody[step % melody.length];
        const mOsc = audioCtxRef.current.createOscillator();
        const mGain = audioCtxRef.current.createGain();
        mOsc.type = "triangle";
        mOsc.frequency.setValueAtTime(noteFreq, now);
        mGain.gain.setValueAtTime(0.001, now);
        mGain.gain.linearRampToValueAtTime(0.14, now + 0.15);
        mGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
        mOsc.connect(mGain);
        mGain.connect(masterGainRef.current);
        mOsc.start(now);
        mOsc.stop(now + 1.6);

        step++;
      };

      playStep();
      timerRef.current = setInterval(playStep, 1600);
    } catch {
      // ignore if audio blocked
    }
  };

  const stopAmbientMusic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      try {
        masterGainRef.current.gain.linearRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.3);
      } catch {
        // ignore
      }
    }
  };

  const toggleMusic = () => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      if (next) {
        startAmbientMusic();
      } else {
        stopAmbientMusic();
      }
      return next;
    });
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <ThemeAndAudioContext.Provider value={{ theme, toggleTheme, isMusicPlaying, toggleMusic }}>
      {children}
    </ThemeAndAudioContext.Provider>
  );
}

export function useThemeAndAudio() {
  return useContext(ThemeAndAudioContext);
}
