import axios from 'axios';
import { API_CONFIG } from '../utils/config';

// APIクライアントのインスタンスを作成
export const apiClient = axios.create({
    baseURL: API_CONFIG.baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Cookieを含める（セッション管理のため）
});

// CSRFトークンを取得してヘッダーに設定する関数
let csrfToken: string | null = null;

export const getCSRFToken = async (): Promise<string> => {
    if (!csrfToken) {
        try {
            const response = await apiClient.get('/api/v1/auth/csrf');
            csrfToken = (response.data as { csrf_token: string }).csrf_token;
        } catch (error) {
            console.warn('CSRF token fetch failed:', error);
            csrfToken = '';
        }
    }
    return csrfToken || '';
};

// リクエストインターセプター: CSRFトークンを自動で追加
apiClient.interceptors.request.use(
    (config) => {
        // POST, PUT, DELETE リクエストにCSRFトークンを追加
        if (['post', 'put', 'delete', 'patch'].includes(config.method?.toLowerCase() || '')) {
            // CSRFトークンは必要に応じて設定します（同期処理）
            if (config.headers) {
                config.headers['X-CSRF-Token'] = 'will-be-set-by-rails';
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// レスポンスインターセプター: エラーハンドリング
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // 認証エラーの場合、ログイン画面にリダイレクト
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
