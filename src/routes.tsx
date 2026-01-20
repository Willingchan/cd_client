/*
 * @Author: cwl cweile@163.com
 * @Date: 2026-01-19 23:05:32
 * @LastEditors: cwl cweile@163.com
 * @LastEditTime: 2026-01-19 23:05:42
 * @FilePath: \collaborative_document\client\src\routes.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { createBrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import ChatRoom from './views/chat_room/index.tsx';
import CollaborativeDoc from './views/collaborative_doc/index.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/chat',
    element: <ChatRoom />,
  },
  {
    path: '/doc',
    element: <CollaborativeDoc />,
  },
]);