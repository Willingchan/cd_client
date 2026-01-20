/*
 * @Author: cwl cweile@163.com
 * @Date: 2026-01-18 10:54:57
 * @LastEditors: cwl cweile@163.com
 * @LastEditTime: 2026-01-19 23:06:18
 * @FilePath: \collaborative_document\client\src\main.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { router } from './routes.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
