import { useState, useEffect, useCallback } from "react";

export const MAX_LOGIN_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function readState(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return { attempts: 0, blockedUntil: 0 };
    const parsed = JSON.parse(raw);
    const attempts = Number(parsed?.attempts) || 0;
    const blockedUntil = Number(parsed?.blockedUntil) || 0;
    if (blockedUntil > 0 && Date.now() >= blockedUntil) {
      localStorage.removeItem(storageKey);
      return { attempts: 0, blockedUntil: 0 };
    }
    return { attempts, blockedUntil };
  } catch {
    return { attempts: 0, blockedUntil: 0 };
  }
}

function writeState(storageKey, state) {
  try {
    if (state.attempts === 0 && state.blockedUntil === 0) {
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function formatRemainingTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

/**
 * Tracks failed login attempts in localStorage and enforces a temporary block
 * after MAX_LOGIN_ATTEMPTS consecutive failures.
 */
export function useLoginLimiter(storageKey) {
  const [state, setState] = useState(() => readState(storageKey));
  const [now, setNow] = useState(() => Date.now());

  const remainingMs = state.blockedUntil > now ? state.blockedUntil - now : 0;
  const isBlocked = remainingMs > 0;
  const attemptsLeft = Math.max(0, MAX_LOGIN_ATTEMPTS - state.attempts);

  useEffect(() => {
    setState(readState(storageKey));
  }, [storageKey]);

  useEffect(() => {
    if (state.blockedUntil <= 0) return undefined;
    const id = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= state.blockedUntil) {
        const reset = { attempts: 0, blockedUntil: 0 };
        writeState(storageKey, reset);
        setState(reset);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [state.blockedUntil, storageKey]);

  const recordFailure = useCallback(() => {
    const current = readState(storageKey);
    const currentNow = Date.now();
    if (current.blockedUntil > currentNow) {
      setNow(currentNow);
      setState(current);
      return {
        blocked: true,
        attempts: current.attempts,
        attemptsLeft: 0,
        remainingMs: current.blockedUntil - currentNow,
      };
    }

    const nextAttempts = current.attempts + 1;
    const blocked = nextAttempts >= MAX_LOGIN_ATTEMPTS;
    const nextState = {
      attempts: nextAttempts,
      blockedUntil: blocked ? currentNow + LOCKOUT_DURATION_MS : 0,
    };
    writeState(storageKey, nextState);
    setNow(currentNow);
    setState(nextState);
    return {
      blocked,
      attempts: nextAttempts,
      attemptsLeft: Math.max(0, MAX_LOGIN_ATTEMPTS - nextAttempts),
      remainingMs: blocked ? LOCKOUT_DURATION_MS : 0,
    };
  }, [storageKey]);

  const resetAttempts = useCallback(() => {
    const reset = { attempts: 0, blockedUntil: 0 };
    writeState(storageKey, reset);
    setState(reset);
  }, [storageKey]);

  return {
    isBlocked,
    attempts: state.attempts,
    attemptsLeft,
    remainingMs,
    formattedRemaining: formatRemainingTime(remainingMs),
    recordFailure,
    resetAttempts,
  };
}
