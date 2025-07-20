import { apiClient } from './apiClient';
import { MockAuthService } from './mockAuthService';
import { AUTH_CONFIG } from '../utils/config';
import type { User, LoginCredentials, SignupCredentials, AuthResponse } from '../types';

export class AuthService {
    // ログイン
    static async login(credentials: LoginCredentials): Promise<AuthResponse> {
        if (AUTH_CONFIG.useRealAPI) {
            const response = await apiClient.post<AuthResponse>('/api/v1/auth/login', { user: credentials });
            return response.data;
        } else {
            return MockAuthService.login(credentials);
        }
    }

    // サインアップ
    static async signup(credentials: SignupCredentials): Promise<AuthResponse> {
        if (AUTH_CONFIG.useRealAPI) {
            const response = await apiClient.post<AuthResponse>('/api/v1/auth/signup', { user: credentials });
            return response.data;
        } else {
            return MockAuthService.signup(credentials);
        }
    }

    // ログアウト
    static async logout(): Promise<void> {
        if (AUTH_CONFIG.useRealAPI) {
            await apiClient.delete('/api/v1/auth/logout');
        } else {
            await MockAuthService.logout();
        }
    }

    // 現在のユーザー情報取得
    static async getCurrentUser(): Promise<User> {
        if (AUTH_CONFIG.useRealAPI) {
            const response = await apiClient.get<User>('/api/v1/auth/me');
            return response.data;
        } else {
            return MockAuthService.getCurrentUser();
        }
    }

    // CSRFトークン取得
    static async getCSRFToken(): Promise<string> {
        if (AUTH_CONFIG.useRealAPI) {
            const response = await apiClient.get<{ csrf_token: string }>('/api/v1/auth/csrf');
            return response.data.csrf_token;
        } else {
            return MockAuthService.getCSRFToken();
        }
    }
}
