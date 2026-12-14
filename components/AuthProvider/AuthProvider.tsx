'use client'

import { createContext, useContext, useEffect, useState } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/api/firebase";
import { getFavoriteIndexes, toggleFavoriteIndex } from "@/lib/api/api";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  favoriteIds: string[];
  toggleFavorite: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  favoriteIds: [],
  toggleFavorite: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        const ids = await getFavoriteIndexes(firebaseUser.uid);
        setFavoriteIds(ids);
      } else {
        setFavoriteIds([]);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const toggleFavorite = async (id: string) => {
    if (!user) return;

    const previousIds = favoriteIds;
    const optimisticIds = previousIds.includes(id)
      ? previousIds.filter((item) => item !== id)
      : [...previousIds, id];

    setFavoriteIds(optimisticIds);

    try {
      const updated = await toggleFavoriteIndex(user.uid, id);
      setFavoriteIds(updated);
    } catch {
      setFavoriteIds(previousIds);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, favoriteIds, toggleFavorite }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);