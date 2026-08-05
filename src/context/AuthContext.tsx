import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { AuthState, User, AuthTokens } from '../types/auth';
import { authService } from '../services/authService';
import { getTokenRemainingSeconds, isTokenExpired } from '../utils/jwt';

interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  manualRefreshToken: () => Promise<void>;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  secondsRemaining: number;
  isRefreshing: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const isSilentRefreshingRef = useRef<boolean>(false);

  // Initialize session from storage
  useEffect(() => {
    const saved = authService.getSavedSession();
    if (saved) {
      if (saved.tokens.refreshToken && !isTokenExpired(saved.tokens.refreshToken)) {
        setUser(saved.user);
        setTokens(saved.tokens);
        setSecondsRemaining(getTokenRemainingSeconds(saved.tokens.accessToken));
      } else {
        authService.logout();
      }
    }
    setIsLoading(false);
  }, []);

  // Silent refresh background timer loop
  useEffect(() => {
    if (!tokens?.accessToken || !tokens?.refreshToken) {
      setSecondsRemaining(0);
      return;
    }

    const timer = setInterval(async () => {
      const remaining = getTokenRemainingSeconds(tokens.accessToken);
      setSecondsRemaining(remaining);

      // Trigger silent refresh when 10 seconds or less remain on access token
      if (remaining <= 10 && !isSilentRefreshingRef.current) {
        isSilentRefreshingRef.current = true;
        setIsRefreshing(true);
        try {
          console.info('🔄 [JWT Silent Refresh] Access token near expiration. Silently renewing token...');
          const newTokens = await authService.silentRefreshToken(tokens.refreshToken);
          setTokens(newTokens);
          setSecondsRemaining(getTokenRemainingSeconds(newTokens.accessToken));
          console.info('✅ [JWT Silent Refresh] Successfully renewed access token!');
        } catch (err: any) {
          console.warn('⚠️ [JWT Silent Refresh Failed]:', err);
          authService.logout();
          setUser(null);
          setTokens(null);
        } finally {
          setIsRefreshing(false);
          isSilentRefreshingRef.current = false;
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [tokens]);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const session = await authService.login(username, password);
      setUser(session.user);
      setTokens(session.tokens);
      setSecondsRemaining(getTokenRemainingSeconds(session.tokens.accessToken));
      setIsAuthModalOpen(false);

      // Trigger celebratory Jedi confetti
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#38bdf8', '#818cf8', '#f59e0b', '#10b981'],
        });
      } catch {
        // ignore confetti errors
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const manualRefreshToken = useCallback(async () => {
    if (!tokens?.refreshToken) return;
    setIsRefreshing(true);
    try {
      const newTokens = await authService.silentRefreshToken(tokens.refreshToken);
      setTokens(newTokens);
      setSecondsRemaining(getTokenRemainingSeconds(newTokens.accessToken));
    } catch (err: any) {
      setError(err.message);
      logout();
    } finally {
      setIsRefreshing(false);
    }
  }, [tokens]);

  const logout = () => {
    authService.logout();
    setUser(null);
    setTokens(null);
    setSecondsRemaining(0);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        tokens,
        isAuthenticated: !!user && !!tokens,
        isLoading,
        error,
        login,
        logout,
        manualRefreshToken,
        isAuthModalOpen,
        setIsAuthModalOpen,
        secondsRemaining,
        isRefreshing,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
