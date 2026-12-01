
'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, type DocumentData, type Query } from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useCollection(query: Query | string | null) {
  const db = useFirestore();
  const [data, setData] = useState<DocumentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db || !query) {
      setLoading(false);
      return;
    }

    const q = typeof query === 'string' ? collection(db, query) : query;
    return onSnapshot(q, (snap) => {
      setData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
  }, [db, query]);

  return { data, loading };
}
