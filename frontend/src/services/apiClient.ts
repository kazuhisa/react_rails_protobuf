import axios from 'axios';
import type { ApiResponse, ApiError } from '../types';

interface AxiosErrorResponse {
    response?: {
        data?: {
            error?: string;
            message?: string;
        };
        status?: number;
    };
    message?: string;
}

class ApiClient {
    private client: ReturnType<typeof axios.create>;

    constructor() {
        this.client = axios.create({
            baseURL: 'http://localhost:3000/api', // Rails APIのベースURL
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            withCredentials: true, // Cookie認証用
        });

        // レスポンスインターセプター
        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosErrorResponse) => {
                const apiError: ApiError = {
                    error: error.response?.data?.error || 'Unknown error',
                    message: error.response?.data?.message || error.message || 'An error occurred',
                    status: error.response?.status || 500,
                };
                return Promise.reject(apiError);
            }
        );
    }

    // GET リクエスト
    async get<T>(url: string): Promise<ApiResponse<T>> {
        const response = await this.client.get<ApiResponse<T>>(url);
        return response.data;
    }

    // POST リクエスト
    async post<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
        const response = await this.client.post<ApiResponse<T>>(url, data);
        return response.data;
    }

    // PUT リクエスト
    async put<T>(url: string, data?: unknown): Promise<ApiResponse<T>> {
        const response = await this.client.put<ApiResponse<T>>(url, data);
        return response.data;
    }

    // DELETE リクエスト
    async delete<T>(url: string): Promise<ApiResponse<T>> {
        const response = await this.client.delete<ApiResponse<T>>(url);
        return response.data;
    }

    // CSRFトークン設定（Rails用）
    setCSRFToken(token: string) {
        this.client.defaults.headers.common['X-CSRF-Token'] = token;
    }
}

export const apiClient = new ApiClient();
