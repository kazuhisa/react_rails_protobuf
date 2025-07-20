// 認証関連の型定義
export interface User {
    id: number;
    email: string;
    created_at: string;
    updated_at: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupCredentials {
    email: string;
    password: string;
    password_confirmation: string;
}

export interface AuthResponse {
    user: User;
    message?: string;
}

export interface AuthError {
    error: string;
    details?: string[];
}
