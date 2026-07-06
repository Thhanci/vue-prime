const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer:{
    proxy:{
      '/api':{
        target:'http://iwenwiki.com:80',//端口默认80,可以不用写:80
        changeOrigin:true
      }
    }
  }
})


// devServer development server

/*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、跨域问题
 *    同源策略：浏览器只允许 JS 请求同源数据
 *    同源 = 协议 + 域名 + 端口 完全相同
 * 
 *    跨域 = 协议/域名/端口 任意一个不同
 *    例：localhost:8080 请求 iwenwiki.com → 跨域 ❌
 * 
 * 二、跨域错误提示
 *    Access to XMLHttpRequest at 'http://xxx' 
 *    from origin 'http://localhost:8080' 
 *    has been blocked by CORS policy
 *    → 浏览器拦截了跨域请求
 * 
 * 三、解决方案
 * 
 *    1. CORS（后台解决）
 *       全称：Cross-Origin Resource Sharing
 *       后端在响应头加：Access-Control-Allow-Origin: *
 *       适用：生产环境
 * 
 *    2. Proxy（前台解决）
 *       中文：代理
 *       通过 devServer 转发请求
 *       适用：开发环境
 * 
 *    配置 vue.config.js：
 *    module.exports = {
 *      devServer: {
 *        proxy: {
 *          '/api': {
 *            target: 'http://目标服务器.com',
 *            changeOrigin: true
 *          }
 *        }
 *      }
 *    }
 * 
 *    配置后：前端请求 /api/xxx → 转发到 target/api/xxx
 *    注意：配置后要重启服务（npm run serve）
 * 
 * 四、axios 网络请求
 *    基于 Promise 的 HTTP 请求库
 *    封装后统一管理：utils/request.js + api/index.js
 * 
 *    拦截器作用：
 *    请求拦截器 → 发送前统一处理（加 token、转数据格式）
 *    响应拦截器 → 收到后统一处理（错误码、登录过期跳转）
 * 
 * 五、常用英文缩写
 *    CORS = Cross-Origin Resource Sharing（跨域资源共享）
 *    Proxy = 代理
 *    dev = development（开发环境）
 *    prod = production（生产环境）
 *    CLI = Command Line Interface（命令行界面）
 * 
 * ============================================================
 */ 