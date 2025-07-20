import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { AuthService } from '../services/authService';
import type { User, LoginCredentials, SignupCredentials } from '../types';
import { AuthContext, type AuthContextType } from './AuthContext';

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // 初期認証状態の確認
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const currentUser = await AuthService.getCurrentUser();
                setUser(currentUser);
            } catch {
                // ユーザーが認証されていない場合
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (credentials: LoginCredentials) => {
        setLoading(true);
        try {
            const response = await AuthService.login(credentials);
            setUser(response.user);
        } finally {
            setLoading(false);
        }
    };

    const signup = async (credentials: SignupCredentials) => {
        setLoading(true);
        try {
            const response = await AuthService.signup(credentials);
            setUser(response.user);
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await AuthService.logout();
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const value: AuthContextType = {
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
