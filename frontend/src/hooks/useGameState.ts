import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { GameState } from 'shared';

export function useGameState(sessionId: string | null) {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setGameState(null);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      doc(db, 'sessions', sessionId),
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          setGameState(docSnapshot.data() as GameState);
        } else {
          setError(new Error('Session not found'));
          setGameState(null);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Firestore subscription error:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [sessionId]);

  return { gameState, loading, error };
}
