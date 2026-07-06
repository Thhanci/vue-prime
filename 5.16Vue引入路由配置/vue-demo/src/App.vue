<!-- npm install --save vue-router -->
<template>
  <!-- 路由的显示入口 -->
   <router-link to="/">首页</router-link> | 
   <router-link to="/about">关于</router-link>
   <router-view></router-view>
  
</template>

<script>


export default {
  name: 'App'

}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>

<!--  Tip:
 * ============================================================
 * Vue 项目 npm 指令与依赖笔记（精简版）
 * ============================================================
 * 
 * 一、已用 npm 指令
 *    npm install -g @vue/cli        # 全局安装 Vue CLI
 *    npm install -g pnpm            # 全局安装 pnpm
 *    npm install --save swiper@8.1.6   # 轮播图
 *    npm install --save axios       # HTTP 请求
 *    npm install --save querystring # POST 数据转换
 *    npm install --save vue-router@4  # 路由
 *    npm install                    # 安装所有依赖
 * 
 * 二、参数说明
 *    -g       : 全局安装（任意目录可用）
 *    --save   : 记录到 package.json 的 dependencies
 *    @版本号   : 指定安装版本
 * 
 * 三、常用 npm 命令
 *    npm run serve    # 启动开发服务器
 *    npm run build    # 打包生产版本
 *    npm run lint     # 代码格式检查
 *    npm list         # 查看已安装的包
 *    npm uninstall 包名 # 卸载包
 *    npm -v           # 查看 npm 版本
 * 
 * 四、当前项目依赖
 *    axios        → HTTP 请求
 *    querystring  → POST 数据转字符串
 *    swiper       → 轮播图
 *    vue-router   → 路由
 *    vue          → Vue 3
 * 
 * ============================================================
 -->



<!-- 

 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、Vue CLI 创建选项对应的文件夹
 *    Babel          → babel.config.js（根目录）
 *    TypeScript     → tsconfig.json + .ts 文件
 *    PWA            → src/registerServiceWorker.js
 *    Router         → src/router/
 *    Vuex           → src/store/
 *    CSS Pre-proc.  → src/ 下 .scss/.less 文件
 *    Linter         → .eslintrc.js
 *    Unit Test      → tests/unit/
 *    E2E Test       → tests/e2e/
 * 
 * 二、路由相关
 *    router-link    → 导航链接组件（点击跳转）
 *    router-view    → 页面显示区域（渲染当前路由组件）
 *    routes         → 路由规则数组（变量名，可改）
 *    router         → 路由实例对象（变量名，可改）
 * 
 *    路由模式：
 *    createWebHashHistory  → URL 带 #，不用配服务器
 *    createWebHistory     → URL 不带 #，需要服务器配置
 * 
 * 三、嵌套路由
 *    在父组件的 router-view 里再放一个 router-view
 *    让子页面在父页面的框架内显示
 *    配置：routes 的 children 字段
 *    适用场景：后台管理、用户中心（布局相同）
 * 
 * 四、HTML 标签
 *    <div>      = Division（块级元素，独占一行）
 *    <span>     = Span（行内元素，不换行）
 *    <aside>    = 侧边栏/附属内容（语义标签）
 *    inline-block = 行内块元素（不换行，但能设宽高）
 * 
 * 五、网络概念
 *    <router-link> 和 <router-view> 是 Vue 内置组件，不是关键字
 * 
 * 六、History 模式原理
 *    # 锚点模式：a 标签锚点跳转（hashchange 事件）
 *    pushState 模式：HTML5 History API（需要服务器配合）
 * 
 * ============================================================
 * 常用英文
 *    Division   = 分割/分区
 *    Span       = 跨度/范围
 *    Aside      = 附属
 *    inline-block = 行内块
 *    Hash       = 锚点（#）
 *    pushState  = HTML5 历史 API
 * ============================================================ 
 -->
