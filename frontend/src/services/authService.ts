import { apiClient } from './apiClient';
import type { User, LoginCredentials, SignupCredentials, AuthResponse } from '../types';

export class AuthService {
    // ログイン
    static async login(credentials: LoginCredentials): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/login', { user: credentials });
        return response.data;
    }

    // サインアップ
    static async signup(credentials: SignupCredentials): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/signup', { user: credentials });
        return response.data;
    }

    // ログアウト
    static async logout(): Promise<void> {
        await apiClient.delete('/auth/logout');
    }

    // 現在のユーザー情報取得
    static async getCurrentUser(): Promise<User> {
        const response = await apiClient.get<User>('/auth/me');
        return response.data;
    }

    // CSRFトークン取得
    static async getCSRFToken(): Promise<string> {
        const response = await apiClient.get<{ csrf_token: string }>('/auth/csrf');
        return response.data.csrf_token;
    }
}
