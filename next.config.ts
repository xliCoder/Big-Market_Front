// 1. 导入 Next.js 官方的 TS 类型（替代 JS 的 JSDoc 类型注解）
import type { NextConfig } from "next";

// 2. 定义配置对象，并添加 TS 类型注解（等价于原 JS 的 @type 注解）
const nextConfig: NextConfig = {
  // 保留原有的 env 配置，功能完全不变
  env: {
    API_HOST_URL: process.env.API_HOST_URL,
  },
};

// 3. 用 ES Module 导出（替代 CommonJS 的 module.exports）
export default nextConfig;
