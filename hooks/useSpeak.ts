"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Reads text aloud with the browser's built-in voice.

export function useSpeak(text?: string) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const runId = useRef(0);
  const [speaking,setSpeaking] = useState(false);

  const speak = useCallback((message?: string) => {
    if (!message || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    const id = ++runId.current;

    clearTimeout(timer.current);

    // stop anything that is still being said
    synth.cancel(); 
    setSpeaking(true);

    // wait a moment after cancel(): some browsers ignore a speak() that comes right after it

    timer.current = setTimeout(() => {
      const voice = new SpeechSynthesisUtterance(message);
      voice.lang = "en-IN";
      voice.rate = 1.2; 
      const done = () =>{if(id===runId.current) setSpeaking(false)};
      voice.onend = done;
      voice.onerror = done;
      synth.speak(voice);
    }, 80);
  }, []);

  useEffect(() => {
    speak(text);
    return () => {
        runId.current++;
      clearTimeout(timer.current); 
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, [text, speak]);

  return {speak, speaking};
}