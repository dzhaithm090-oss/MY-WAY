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
 * Editable user profile. Both the name and the role/title are real, user-owned
 * values (no fictional placeholder), editable in Settings and persisted to
 * localStorage — the same client-side profile store the app already uses, so no
 * Supabase schema or sync change is involved. An empty `role` means "fall back
 * to the localized default from the dictionaries", so fresh users still see a
 * translated title until they set their own.
 */
const NAME_STORAGE_KEY = "mavie.profile.name";
const ROLE_STORAGE_KEY = "mavie.profile.role";
const DEFAULT_NAME = "Haythem";

interface UserProfileValue {
  name: string;
  setName: (name: string) => void;
  /** Custom role/title; "" means use the localized default. */
  role: string;
  setRole: (role: string) => void;
}

const UserProfileContext = createContext<UserProfileValue | null>(null);

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const [name, setNameState] = useState(DEFAULT_NAME);
  const [role, setRoleState] = useState("");

  // Load any saved values after mount (keeps SSR and first client render stable).
  useEffect(() => {
    const storedName = window.localStorage.getItem(NAME_STORAGE_KEY);
    if (storedName && storedName !== name) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNameState(storedName);
    }
    const storedRole = window.localStorage.getItem(ROLE_STORAGE_KEY);
    if (storedRole) {
      setRoleState(storedRole);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setName = useCallback((next: string) => {
    const value = next.trim() || DEFAULT_NAME;
    setNameState(value);
    window.localStorage.setItem(NAME_STORAGE_KEY, value);
  }, []);

  const setRole = useCallback((next: string) => {
    const value = next.trim();
    setRoleState(value);
    if (value) window.localStorage.setItem(ROLE_STORAGE_KEY, value);
    else window.localStorage.removeItem(ROLE_STORAGE_KEY);
  }, []);

  const value = useMemo<UserProfileValue>(
    () => ({ name, setName, role, setRole }),
    [name, setName, role, setRole],
  );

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
