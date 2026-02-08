import { useEffect, useState, useRef } from "react";
import { Socket, Channel } from "phoenix";
import type { ChatMessage, JoinResponse } from "./types";

type ChatStatus = "idle" | "connecting" | "connected" | "error";

const useChat = (roomSlug: string, nickname: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const channelRef = useRef<Channel | null>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    setStatus("idle");
    if (!roomSlug.trim() || !nickname.trim()) {
      return;
    }

    setStatus("connecting");

    // 1. 初始化 Socket
    const socket = new Socket("ws://localhost:4000/socket", {
      params: { token: (window as any).userToken },
    });
    socket.connect();
    socketRef.current = socket;

    // 2. 创建 Channel 实例
    const channel: Channel = socket.channel(`room:${roomSlug}`, { nickname });
    channelRef.current = channel;

    // 3. 加入频道并处理响应
    channel
      .join()
      .receive("ok", (resp: JoinResponse) => {
        console.log("Joined successfully", resp);
        if (resp.history) setMessages(resp.history);
        setStatus("connected");
      })
      .receive("error", (resp: any) => {
        console.error("Unable to join", resp);
        setStatus("error");
      });

    // 4. 监听新消息事件 (类型安全)
    channel.on("new_msg", (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    // 5. 状态清理
    return () => {
      if (channelRef.current) {
        channelRef.current.leave();
        channelRef.current = null;
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      setStatus("idle");
    };
  }, [roomSlug, nickname]);

  // 发送消息方法
  const sendMessage = (content: string) => {
    if (channelRef.current && content.trim()) {
      channelRef.current.push("shout", { content, nickname });
    }
  };

  return { messages, sendMessage, status };
};

export default useChat;
