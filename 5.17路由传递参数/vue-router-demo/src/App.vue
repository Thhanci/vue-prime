
<!-- Tip:【[编程] 我是如何制作我的个人网站的】https://www.bilibili.com/video/BV1JATz6FEXe?vd_source=3424baa0ba17a6687e097f58c68731c5 -->

<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> |
    <router-link to="/news">新闻</router-link>
  </nav>
  <router-view/>

<!-- 需要一个相对定位的父容器 -->
<div style="height: 30rem; width: 30rem; border: 0.1rem solid lightblue; position: relative; padding: 0; box-sizing: border-box; overflow: hidden;">
  <vue-draggable-resizable  :parent="true" :grid="[1, 1]"   :w="160"   :h="128"  style="padding: 0; margin: 0;" @touchmove.prevent>
    <div style="width: 100%; height: 100%; background: #42b983; display: flex; align-items: center; justify-content: center; margin: 0; padding: 0;">
      <p style="margin: 0; padding: 0; user-select: none;">拖拽我！</p>
    </div>
  </vue-draggable-resizable>
</div>

</template>

<script setup>
import VueDraggableResizable from '@advisr/vue-draggable-resizable';
</script>

<style>

/* 别忘了引入样式 */
/* @import '@advisr/vue-draggable-resizable/style.css'; */

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>

<!-- 
/*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、路由模式选择
 *    history 模式（选 Yes）：
 *      URL 不带 #：localhost:8080/about
 *      优点：美观、SEO 友好
 *      缺点：需要服务器配置（否则刷新 404）
 * 
 *    hash 模式（选 No）：
 *      URL 带 #：localhost:8080/#/about
 *      优点：开箱即用，不需要服务器配置
 *      缺点：URL 不美观，SEO 不友好
 * 
 *    新手建议：选 No（hash 模式，省事）
 * 
 * 二、路由传递参数
 * 
 *    1. 路径参数（动态路由）：
 *       配置：path: "/user/:id"
 *       访问：/user/123
 *       获取：$route.params.id → 123
 *       适合：唯一标识（如详情页）
 * 
 *    2. 查询参数（query）：
 *       配置：path: "/user"
 *       访问：/user?id=123
 *       获取：$route.query.id → 123
 *       适合：筛选、搜索条件
 * 
 *    三步走：
 *    ① 路由配置 params 占位符
 *    ② 跳转时 to="/list/北京"
 *    ③ 页面用 $route.params.xxx 读取
 * 
 * 三、<a href> vs <router-link>
 *    <a href> ：
 *      刷新页面，重新加载
 *      适合：外部链接
 * 
 *    <router-link>：
 *      不刷新页面，SPA 跳转
 *      适合：应用内部导航
 * 
 * 四、href 全称
 *    Hypertext Reference（超文本引用）
 * 
 * 五、自闭合标签
 *    没有内容时可用：<MyComponent />
 *    有内容时必须双标签：<a href="/">首页</a>
 *    <a /> 不行（必须有文字内容）
 * 
 * ============================================================
 * 常用英文
 *    params = parameters（路径参数）
 *    query = 查询参数
 *    hypertext = 超文本
 *    reference = 引用
 * ============================================================
 */ 
  -->


<!-- 

 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、<router-view /> 显示什么？
 *    显示当前 URL 匹配到的路由组件
 *    由 routes 配置中的 component 决定
 * 
 *    例：访问 /about → 显示 AboutView 组件
 * 
 * 二、router-view 的作用
 *    是页面内容的"显示出口/占位符"
 *    点击导航 → URL 变化 → router-view 内容跟着变
 *    导航本身（router-link）不变
 * 
 * 三、嵌套路由
 *    <router-view /> 里再放一个 <router-view />
 *    父路由的组件显示外层，子路由显示在内层
 * 
 *    配置：在 routes 中用 children 字段
 * 
 *    例：/news/百度 → 显示 NewsView（外层）+ NewsDetailsView（内层）
 * 
 * 四、路由传递参数
 *    1. 路径参数（动态路由）：
 *       path: "/user/:id"
 *       访问 /user/123 → $route.params.id = 123
 * 
 *    2. 查询参数（query）：
 *       访问 /user?id=123 → $route.query.id = 123
 * 
 * 五、常用标签
 *    <a href="https://xxx.com" target="_blank" rel="noopener noreferrer">
 *      外部链接，新标签打开
 * 
 *    <router-link to="/路径">
 *      内部导航，不刷新页面
 * 
 * 六、URL 协议
 *    HTTP  → 明文传输（不安全）
 *    HTTPS → 加密传输（安全）

 * 
 * 七、常见属性全称
 *    href = Hypertext Reference（超文本引用）
 *    rel  = Relation（关系）
 *    src  = Source（源）
 * 
 * ============================================================
 -->