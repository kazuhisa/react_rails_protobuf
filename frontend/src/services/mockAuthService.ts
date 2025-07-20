import type { User, LoginCredentials, SignupCredentials, AuthResponse } from '../types';

// 開発用のモックサービス（Rails API未実装時のテスト用）
export class MockAuthService {
    private static mockUser: User = {
        id: 1,
        email: 'test@example.com',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    };

    private static isLoggedIn = false;

    // 遅延をシミュレート
    private static delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // モックログイン
    static async login(credentials: LoginCredentials): Promise<AuthResponse> {
        await this.delay(1000); // 1秒の遅延をシミュレート

        if (credentials.email === 'test@example.com' && credentials.password === 'password') {
            this.isLoggedIn = true;
            return {
                user: { ...this.mockUser, email: credentials.email },
                message: 'ログインに成功しました',
            };
        } else {
            throw new Error('メールアドレスまたはパスワードが正しくありません');
        }
    }

    // モックサインアップ
    static async signup(credentials: SignupCredentials): Promise<AuthResponse> {
        await this.delay(1000);

        this.isLoggedIn = true;
        return {
            user: { ...this.mockUser, email: credentials.email },
            message: 'アカウントが作成されました',
        };
    }

    // モックログアウト
    static async logout(): Promise<void> {
        await this.delay(500);
        this.isLoggedIn = false;
    }

    // モック現在のユーザー取得
    static async getCurrentUser(): Promise<User> {
        await this.delay(500);

        if (this.isLoggedIn) {
            return this.mockUser;
        } else {
            throw new Error('認証されていません');
        }
    }

    // モックCSRFトークン取得
    static async getCSRFToken(): Promise<string> {
        await this.delay(100);
        return 'mock-csrf-token';
    }
}
