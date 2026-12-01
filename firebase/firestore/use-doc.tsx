
'use client';

import { useState, useEffect } from 'react';
import { doc, onSnapshot, type DocumentData } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useDoc(path: string | null) {
  const db = useFirestore();
  const [data, setData] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db || !path) {
      setLoading(false);
      return;
    }
    const docRef = doc(db, path);
    return onSnapshot(docRef, (snap) => {
      setData(snap.exists() ? snap.data() : null);
      setLoading(false);
    });
  }, [db, path]);

  return { data, loading };
}
