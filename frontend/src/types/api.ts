// API関連の型定義
export interface ApiResponse<T = unknown> {
    data: T;
    message?: string;
    success: boolean;
}

export interface ApiError {
    error: string;
    message: string;
    status: number;
}

// Protocol Buffers用の型定義（将来追加予定）
export interface ProtobufMessage {
    type: string;
    data: Uint8Array;
    timestamp: number;
}
