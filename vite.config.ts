/*
 * @Author: cwl cweile@163.com
 * @Date: 2026-01-18 10:54:57
 * @LastEditors: cwl cweile@163.com
 * @LastEditTime: 2026-01-19 22:23:47
 * @FilePath: \\collaborative_document\\client\\vite.config.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "./src"),
    },
  },
});
