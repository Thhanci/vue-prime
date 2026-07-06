<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <HelloWorld msg="Welcome to Your Vue.js App"/>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

export default {
  name: 'App',
  components: {
    HelloWorld
  }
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


<!-- 
 * ============================================================
 * Vue 项目 npm 安装命令汇总
 * ============================================================
 * 
 * 一、全局安装（一次安装，到处可用）
 *    npm install -g @vue/cli        # Vue 项目创建工具
 *    npm install -g pnpm            # 包管理器（备选）
 * 
 * 二、项目核心依赖
 *    npm install                     # 安装所有依赖（项目创建后自动执行）
 *    npm install --save vue-router@4  # 路由
 *    npm install --save vuex@next     # 状态管理（Vuex 4）
 *    npm install --save axios         # HTTP 请求库
 *    npm install --save querystring   # POST 数据处理（对象→字符串）
 *    npm install --save swiper@8.1.6  # 轮播图库
 * 
 * 三、UI 组件库
 *    npm install element-plus --save       # Element Plus 主库
 *    npm install @element-plus/icons-vue   # Element Plus 图标库
 * 
 * 四、开发工具（按需引入）
 *    npm install -D unplugin-vue-components unplugin-auto-import
 *    # Element Plus 按需引入插件（注意版本兼容）
 * 
 * 五、当前项目依赖清单
 *    {
 *      "dependencies": {
 *        "axios": "^1.x.x",
 *        "element-plus": "^2.x.x",
 *        "querystring": "^0.2.x",
 *        "swiper": "^8.1.6",
 *        "vue": "^3.x.x",
 *        "vue-router": "^4.x.x",
 *        "vuex": "^4.x.x"
 *      }
 *    }
 * 
 * 六、参数说明
 *    -g   ：全局安装
 *    --save：记录到 dependencies（生产依赖）
 *    -D   ：记录到 devDependencies（开发依赖）
 *    @版本号：指定安装版本
 * 
 * 七、注意事项
 *    Vue 3 用 vue-router@4 和 vuex@next
 *    Element Plus 按需引入需注意版本兼容
 *    图标库版本问题可改用完整引入
 * 
 * ============================================================
 -->