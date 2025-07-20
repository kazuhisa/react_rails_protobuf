// 開発環境設定
export const isDevelopment = import.meta.env.DEV;
export const useRealAPI = true; // Rails APIを使用

// API設定
export const API_CONFIG = {
  baseURL: process.env.NODE_ENV === 'production'
    ? 'https://your-production-domain.com'
    : 'http://localhost:3000', // Railsサーバーのポート
};

// 認証設定
export const AUTH_CONFIG = {
  useRealAPI: true, // trueでRails API、falseでモックサービスを使用
};