import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { usersApi } from '../api/client';

interface User {
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [showIdlePrompt, setShowIdlePrompt] = useState(false);

  const refreshUser = async () => {
    try {
      const res = await usersApi.getMe();
      const updatedUser = {
        name: res.name || res.email,
        email: res.email,
        avatar: res.picture || res.profile?.avatar,
        role: res.profile?.role || 'User'
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (e: any) {
      console.error("Failed to refresh user", e);
      // Auto logout if the token is genuinely invalid/expired on the server
      if (e?.response?.status === 401) {
        logout();
        window.location.href = '/auth';
      }
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      // Immediately hydrate accurate data
      refreshUser().then(() => {}).catch(() => {
         const savedUser = localStorage.getItem('user');
         if (savedUser) {
           try { setUser(JSON.parse(savedUser)); } catch (e) {}
         }
      });
    }
  }, []);

  // Idle timeout (14 mins to prompt, 1 min to logout)
  useEffect(() => {
    let warnTimeoutId: ReturnType<typeof setTimeout>;
    let logoutTimeoutId: ReturnType<typeof setTimeout>;

    const resetTimeout = () => {
      if (warnTimeoutId) clearTimeout(warnTimeoutId);
      if (logoutTimeoutId) clearTimeout(logoutTimeoutId);
      
      // If we are showing the prompt, we wait until user clicks "Continue"
      // But resetting the timer normally means any background mouse movement stops it.
      // We only reset if the prompt is NOT showing.
      if (!showIdlePrompt && token) {
        // 14 minutes of inactivity shows the prompt
        warnTimeoutId = setTimeout(() => {
          setShowIdlePrompt(true);
          
          // 1 minute after warning to log out automatically
          logoutTimeoutId = setTimeout(() => {
            logout();
            window.location.href = '/auth';
          }, 60 * 1000);
        }, 14 * 60 * 1000);
      }
    };

    if (token) {
      resetTimeout();
      const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
      
      // Listeners that reset the prompt
      const handleActivity = () => {
         if (!showIdlePrompt) resetTimeout();
      };
      
      events.forEach(event => window.addEventListener(event, handleActivity));

      return () => {
        if (warnTimeoutId) clearTimeout(warnTimeoutId);
        if (logoutTimeoutId) clearTimeout(logoutTimeoutId);
        events.forEach(event => window.removeEventListener(event, handleActivity));
      };
    }
  }, [token, showIdlePrompt]);

  const login = (newToken: string, defaultUser: User) => {
    setToken(newToken);
    setUser(defaultUser);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(defaultUser));
    
    // Asynchronously update to full user
    setTimeout(() => {
      refreshUser();
    }, 500);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setShowIdlePrompt(false);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const handleContinueSession = () => {
    setShowIdlePrompt(false);
    // Ping the backend to keep token alive if necessary, or just rely on the frontend timer reset.
    refreshUser();
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, refreshUser }}>
      {children}
      {showIdlePrompt && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl max-w-sm w-full text-center border border-gray-200 dark:border-gray-700">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Are you still there?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Your session is about to expire due to inactivity. Click "Continue" to stay logged in.
            </p>
            <button 
              onClick={handleContinueSession}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Continue Session
            </button>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
