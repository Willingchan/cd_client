import "@chatscope/chat-ui-kit-styles/dist/default/styles.min.css";
import {
  MainContainer,
  ChatContainer,
  MessageList,
  Message,
  MessageInput,
} from "@chatscope/chat-ui-kit-react";

const chat_room = () => {
  const onSend = (message: string) => {
    console.log(message);
  };

  const messageList = [
    {
      message: "Hello my friend",
      sentTime: "just now",
      sender: "Joe",
      key: "1",
    },
    {
      message: "How are you?",
      sentTime: "1 min ago",
      sender: "Jane",
      key: "2",
    },
  ];

  return (
    <div>
      <h1>聊天室</h1>
      <p>这是聊天室页面</p>
      <div style={{ position: "relative", height: "500px" }}>
        <MainContainer>
          <ChatContainer>
            <MessageList>
              {messageList.map((msg, index) => (
                <Message model={msg} key={msg.key} />
              ))}
            </MessageList>
            <MessageInput placeholder="Type message here" onSend={onSend} />
          </ChatContainer>
        </MainContainer>
      </div>
    </div>
  );
};
export default chat_room;
