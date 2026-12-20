"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Editable user profile. The name is a real, user-owned value (no fictional
 * placeholder): it defaults to the signed-in student's name and is editable
 * in Settings, persisted to localStorage. The role/title is localized and
 * lives in the dictionaries.
 */
const STORAGE_KEY = "mavie.profile.name";
const DEFAULT_NAME = "Haythem";

interface UserProfileValue {
  name: string;
  setName: (name: string) => void;
}

const UserProfileContext = createContext<UserProfileValue | null>(null);

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const [name, setNameState] = useState(DEFAULT_NAME);

  // Load any saved name after mount (keeps SSR and first client render stable).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && stored !== name) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNameState(stored);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setName = useCallback((next: string) => {
    const value = next.trim() || DEFAULT_NAME;
    setNameState(value);
    window.localStorage.setItem(STORAGE_KEY, value);
  }, []);

  const value = useMemo<UserProfileValue>(() => ({ name, setName }), [name, setName]);

  return (
    <UserProfileContext.Provider value={value}>
      {children}
    </UserProfileContext.Provider>
  );
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) {
    throw new Error("useUserProfile must be used within a UserProfileProvider");
  }
  return ctx;
}
