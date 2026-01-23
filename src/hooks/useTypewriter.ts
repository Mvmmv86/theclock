"use client";

import { useState, useEffect, useCallback } from "react";

interface UseTypewriterOptions {
  text: string;
  speed?: number; // ms per character
  delay?: number; // initial delay before starting
  onComplete?: () => void;
}

interface UseTypewriterReturn {
  displayText: string;
  isComplete: boolean;
  isTyping: boolean;
  reset: () => void;
}

/**
 * Hook para efeito de máquina de escrever
 *
 * Comentário Figma: "Esse texto vai aparecendo da esquerda pra direita
 * em camera lenta letra por letra."
 *
 * @param text - Texto completo a ser digitado
 * @param speed - Velocidade em ms por caractere (default: 80ms para "câmera lenta")
 * @param delay - Delay inicial antes de começar (default: 500ms)
 * @param onComplete - Callback quando terminar de digitar
 */
export function useTypewriter({
  text,
  speed = 80,
  delay = 500,
  onComplete,
}: UseTypewriterOptions): UseTypewriterReturn {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const reset = useCallback(() => {
    setDisplayText("");
    setCurrentIndex(0);
    setIsComplete(false);
    setIsTyping(false);
  }, []);

  useEffect(() => {
    // Reset when text changes
    reset();

    // Initial delay
    const initialTimer = setTimeout(() => {
      setIsTyping(true);
    }, delay);

    return () => clearTimeout(initialTimer);
  }, [text, delay, reset]);

  useEffect(() => {
    if (!isTyping || currentIndex >= text.length) {
      if (currentIndex >= text.length && !isComplete) {
        setIsComplete(true);
        setIsTyping(false);
        onComplete?.();
      }
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText((prev) => prev + text[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isTyping, currentIndex, text, speed, isComplete, onComplete]);

  return {
    displayText,
    isComplete,
    isTyping,
    reset,
  };
}

/**
 * Hook para múltiplas linhas com typewriter sequencial
 */
interface UseMultiTypewriterOptions {
  lines: string[];
  speed?: number;
  lineDelay?: number; // delay between lines
  initialDelay?: number;
  onComplete?: () => void;
}

interface UseMultiTypewriterReturn {
  displayLines: string[];
  currentLineIndex: number;
  isComplete: boolean;
  reset: () => void;
}

export function useMultiTypewriter({
  lines,
  speed = 80,
  lineDelay = 300,
  initialDelay = 500,
  onComplete,
}: UseMultiTypewriterOptions): UseMultiTypewriterReturn {
  const [displayLines, setDisplayLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const reset = useCallback(() => {
    setDisplayLines([]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsComplete(false);
    setHasStarted(false);
  }, []);

  // Initial delay
  useEffect(() => {
    reset();
    const timer = setTimeout(() => {
      setHasStarted(true);
    }, initialDelay);
    return () => clearTimeout(timer);
  }, [lines, initialDelay, reset]);

  // Typing effect
  useEffect(() => {
    if (!hasStarted || isComplete) return;

    const currentLine = lines[currentLineIndex];

    // All lines complete
    if (currentLineIndex >= lines.length) {
      setIsComplete(true);
      onComplete?.();
      return;
    }

    // Current line complete - move to next
    if (currentCharIndex >= currentLine.length) {
      const timer = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, lineDelay);
      return () => clearTimeout(timer);
    }

    // Type next character
    const timer = setTimeout(() => {
      setDisplayLines((prev) => {
        const newLines = [...prev];
        if (newLines.length <= currentLineIndex) {
          newLines.push("");
        }
        newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
        return newLines;
      });
      setCurrentCharIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [
    hasStarted,
    isComplete,
    currentLineIndex,
    currentCharIndex,
    lines,
    speed,
    lineDelay,
    onComplete,
  ]);

  return {
    displayLines,
    currentLineIndex,
    isComplete,
    reset,
  };
}
