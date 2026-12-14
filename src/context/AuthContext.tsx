import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { loginRequest, logoutRequest } from '../services/api';
import { AuthSession } from '../types';

interface AuthContextValue {
  session: AuthSession | null;
  bootstrapping: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
        if (raw && active) {
          const parsed: AuthSession = JSON.parse(raw);
          if (parsed?.token && parsed?.user) {
            setSession(parsed);
          }
        }
      } catch {
        // Ignore corrupt stored session
      } finally {
        if (active) {
          setBootstrapping(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const authSession = await loginRequest(email, password);
    await AsyncStorage.setItem(
      STORAGE_KEYS.AUTH_SESSION,
      JSON.stringify(authSession),
    );
    setSession(authSession);
  }, []);

  const signOut = useCallback(async () => {
    await logoutRequest();
    await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    setSession(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ session, bootstrapping, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
