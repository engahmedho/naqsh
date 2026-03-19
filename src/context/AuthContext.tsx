import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { User, AuthState, LoginFormData, RegisterFormData } from '@/types';
import db from '@/store/db';
import { hashPassword, verifyPassword } from '@/data/mockData';

// Token utilities
const TOKEN_KEY = 'nash_auth_token';

interface TokenPayload {
  userId: string;
  role: 'user' | 'admin';
  email: string;
  exp: number;
}

const generateToken = (user: User): string => {
  const payload: TokenPayload = {
    userId: user.id,
    role: user.role,
    email: user.email,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

const parseToken = (token: string): TokenPayload | null => {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
};

const getStoredToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

const setStoredToken = (token: string | null): void => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

// Auth Actions
 type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: User }
  | { type: 'AUTH_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: User };

// Auth Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_START':
      return { ...state, isLoading: true };
    case 'AUTH_SUCCESS':
      return { user: action.payload, isAuthenticated: true, isLoading: false };
    case 'AUTH_FAILURE':
      return { user: null, isAuthenticated: false, isLoading: false };
    case 'LOGOUT':
      return { user: null, isAuthenticated: false, isLoading: false };
    case 'UPDATE_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
};

// Auth Context
interface AuthContextType {
  state: AuthState;
  login: (data: LoginFormData) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterFormData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (user: User) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  // Check auth on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getStoredToken();
      if (!token) {
        dispatch({ type: 'AUTH_FAILURE' });
        return;
      }

      const payload = parseToken(token);
      if (!payload || payload.exp < Date.now()) {
        setStoredToken(null);
        dispatch({ type: 'AUTH_FAILURE' });
        return;
      }

      const user = await db.users.getById(payload.userId);
      if (user) {
        dispatch({ type: 'AUTH_SUCCESS', payload: user });
      } else {
        setStoredToken(null);
        dispatch({ type: 'AUTH_FAILURE' });
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (data: LoginFormData): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: 'AUTH_START' });

    try {
      const user = await db.users.getByEmail(data.email);
      if (!user) {
        dispatch({ type: 'AUTH_FAILURE' });
        return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
      }

      if (!verifyPassword(data.password, user.password)) {
        dispatch({ type: 'AUTH_FAILURE' });
        return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
      }

      const token = generateToken(user);
      setStoredToken(token);
      dispatch({ type: 'AUTH_SUCCESS', payload: user });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE' });
      return { success: false, error: 'حدث خطأ أثناء تسجيل الدخول' };
    }
  }, []);

  const register = useCallback(async (data: RegisterFormData): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: 'AUTH_START' });

    try {
      // Check if email already exists
      const existingUser = await db.users.getByEmail(data.email);
      if (existingUser) {
        dispatch({ type: 'AUTH_FAILURE' });
        return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
      }

      // Validate password match
      if (data.password !== data.confirmPassword) {
        dispatch({ type: 'AUTH_FAILURE' });
        return { success: false, error: 'كلمات المرور غير متطابقة' };
      }

      // Create new user
      const newUser: User = {
        id: `user_${Date.now()}`,
        email: data.email,
        password: hashPassword(data.password),
        name: data.name,
        role: 'user',
        createdAt: new Date().toISOString(),
        phone: data.phone || '',
        address: ''
      };

      await db.users.set(newUser);

      const token = generateToken(newUser);
      setStoredToken(token);
      dispatch({ type: 'AUTH_SUCCESS', payload: newUser });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'AUTH_FAILURE' });
      return { success: false, error: 'حدث خطأ أثناء إنشاء الحساب' };
    }
  }, []);

  const logout = useCallback(() => {
    setStoredToken(null);
    dispatch({ type: 'LOGOUT' });
  }, []);

  const updateUser = useCallback(async (user: User) => {
    await db.users.set(user);
    dispatch({ type: 'UPDATE_USER', payload: user });
  }, []);

  return (
    <AuthContext.Provider value={{ state, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// Auth Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
