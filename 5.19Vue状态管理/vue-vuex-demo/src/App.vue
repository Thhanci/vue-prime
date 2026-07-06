<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <p>counter = {{ $store.state.counter }}</p>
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
 * Vuex 状态管理笔记
 * ============================================================
 * 
 * 一、Vuex 是什么？
 *    Vue.js 的状态管理模式 + 库
 *    集中式存储管理所有组件的状态（数据）
 *    任何组件都可以按照指定的方式读取和改变数据
 * 
 *    简单说：方便管理组件之间的数据交互
 * 
 * 二、引入 Vuex 步骤
 * 
 *    第1步：安装
 *    npm install --save vuex
 * 
 *    第2步：配置 Vuex 文件（src/store/index.js）
 *    import { createStore } from 'vuex'
 * 
 *    export default createStore({
 *      state: {
 *        counter: 0     // 所有状态（数据）放在这里
 *      }
 *    })
 * 
 *    第3步：在 main.js 中注册
 *    import store from './store'
 *    createApp(App).use(store).mount('#app')
 * 
 * 三、核心概念
 *    state      → 存储数据（状态）
 *    getters    → 计算属性（从 state 派生数据）
 *    mutations  → 修改 state（同步）
 *    actions    → 异步操作（提交 mutations）
 *    modules    → 模块化拆分（大项目用）
 * 
 * 四、使用流程
 *    组件读取数据：$store.state.xxx
 *    组件修改数据：$store.commit('mutation名', 参数)
 * 
 * ============================================================
 -->