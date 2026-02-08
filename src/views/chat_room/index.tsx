import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Input } from "antd";
import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
} from "@chatscope/chat-ui-kit-react";
import useChat from "@/hooks/useChat";

const ChatRoom = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(true);
  const [roomSlug, setRoomSlug] = useState("");
  const [nickname, setNickname] = useState("");
  const [inputRoomId, setInputRoomId] = useState("");
  const [inputNickname, setInputNickname] = useState("");

  const { messages, sendMessage, status } = useChat(roomSlug, nickname);

  const handleOk = () => {
    const trimmedRoomId = inputRoomId.trim();
    const trimmedNickname = inputNickname.trim();
    if (trimmedRoomId && trimmedNickname) {
      setRoomSlug(trimmedRoomId);
      setNickname(trimmedNickname);
    } else {
      console.warn("房间ID和昵称不能为空");
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (status === "connected") {
      setShowModal(false);
    } else if (status === "error") {
      console.error("加入房间失败，请检查房间ID");
      setRoomSlug("");
      setNickname("");
      setInputRoomId("");
      setInputNickname("");
    }
  }, [status]);

  const onChatSend = (content: string) => {
    sendMessage(content);
  };

  const modalTitle = status === "connecting" ? "连接中..." : "加入聊天室";

  return (
    <div>
      <h1>聊天室</h1>
      <Modal
        title={modalTitle}
        open={showModal}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
        okButtonProps={{ disabled: status === "connecting" }}
        confirmLoading={status === "connecting"}
      >
        <Input
          placeholder="请输入房间 ID (例如: room1)"
          value={inputRoomId}
          onChange={(e) => setInputRoomId(e.target.value)}
          style={{ marginBottom: 16 }}
        />
        <Input
          placeholder="请输入昵称"
          value={inputNickname}
          onChange={(e) => setInputNickname(e.target.value)}
        />
      </Modal>
      <div style={{ position: "relative", height: "500px", width: '400px' }}>
        <MainContainer>
          <ChatContainer>
            <MessageList>
              {messages.map((msg, index) => {
                const isOwnMessage = msg.nickname === nickname;
                return (
                  <Message
                    key={msg.inserted_at || index}
                    model={{
                      message: msg.content,
                      sentTime: new Date(msg.inserted_at).toLocaleString("zh-CN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      }),
                      sender: isOwnMessage ? "我" : msg.nickname,
                      direction: isOwnMessage ? "outgoing" : "incoming",
                      position: "single",
                    }}
                  />
                );
              })}
            </MessageList>
            <MessageInput
              placeholder="输入消息..."
              onSend={onChatSend}
            />
          </ChatContainer>
        </MainContainer>
      </div>
    </div>
  );
};

export default ChatRoom;
