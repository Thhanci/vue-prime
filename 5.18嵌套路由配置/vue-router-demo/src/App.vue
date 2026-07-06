<template>
  <nav>
    <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link>
  </nav>
  <router-view/>
</template>

<style>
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
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、可拖拽窗口
 *    轻量拖拽浮窗：
 *    库：@advisr/vue-draggable-resizable 或 vue-draggable-resizable
 *    安装：npm install @advisr/vue-draggable-resizable
 *    <vue-draggable-resizable :w="200" :h="150" :parent="true">
 *      拖拽内容
 *    </vue-draggable-resizable>
 * 
 *    复杂布局（IDE风格）：
 *    库：split-window
 *    支持面板分割、标签页、拖拽调整大小
 * 
 * 二、TS（TypeScript）
 *    = JS + 类型系统
 *    文件后缀：.ts 或 .vue 加 lang="ts"
 *    优点：写代码时就能发现类型错误，大项目推荐
 * 
 * 三、flex 布局
 *    弹性布局，让子元素听话排列
 *    常用属性：
 *    display: flex       开启弹性布局
 *    flex-direction: row / column  横/竖
 *    justify-content: center / space-between 水平对齐
 *    align-items: center  垂直对齐
 *    gap: 10px            间距
 * 
 *    flex-direction: column → 横向变竖向
 * 
 * 四、CSS 选择器
 *    nav a → <nav> 里所有 <a>
 *    nav a.router-link-exact-active → 当前激活的链接（自动加类）
 * 
 * 五、Proxy（代理）
 *    解决前端开发跨域问题
 *    vue.config.js 中配置 devServer.proxy
 *    原理：请求 → 代理转发 → 目标服务器
 * 
 * 六、嵌套路由
 *    children 配置子路由
 *    父组件放 <router-view /> 显示子组件
 *    子路由 path 不加 /
 *    redirect 设置默认显示
 * 
 * 七、target="_blank" rel="noopener"
 *    target="_blank" → 新标签页打开
 *    rel="noopener" → 安全锁，防止新页面控制原页面
 * 
 * ============================================================
 * 常用英文
 *    proxy = 代理
 *    flex = Flexible Box（弹性盒子）
 *    grid = 网格布局
 *    target = 目标
 *    rel = Relation（关系）
 * ============================================================
  -->