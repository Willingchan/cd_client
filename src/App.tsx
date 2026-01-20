/*
 * @Author: cwl cweile@163.com
 * @Date: 2026-01-18 10:54:57
 * @LastEditors: cwl cweile@163.com
 * @LastEditTime: 2026-01-19 23:07:32
 * @FilePath: \collaborative_document\client\src\App.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const navigate = useNavigate();

  const handleChatClick = () => {
    navigate('/chat');
  };

  const handleDocClick = () => {
    navigate('/doc');
  };

  return (
    <>
      <div className="flex">
        <Button
          className="mr-[10px]"
          type="primary"
          onClick={handleChatClick}
        >
          聊天室
        </Button>
        <Button
          type="primary"
          onClick={handleDocClick}
        >
          协作文档
        </Button>
      </div>
    </>
  );
}

export default App;
