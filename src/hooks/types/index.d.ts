export interface ChatMessage {
  nickname: string;
  content: string;
  inserted_at: string; // 后端返回的是 ISO 字符串
}

export interface JoinResponse {
  history: ChatMessage[];
}
