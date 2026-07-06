<!-- # 卸载当前版本
npm uninstall @element-plus/icons-vue

# 安装 Vue 3 兼容的版本
npm install @element-plus/icons-vue@2.3.1 --save 
-->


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



<!-- ```javascript
/*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、Element Plus
 *    Vue 3 的桌面端组件库（Element UI 的 Vue 3 升级版）
 *    安装：npm install element-plus --save
 * 
 *    引入方式：
 *    1. 完整引入（main.js）：
 *       import ElementPlus from 'element-plus'
 *       import 'element-plus/dist/index.css'
 *       app.use(ElementPlus)
 * 
 *    2. 按需引入（推荐）：
 *       安装插件：npm install -D unplugin-vue-components unplugin-auto-import
 *       配置 vue.config.js 的 plugins
 *       组件直接用，无需手动导入
 * 
 * 二、TS vs JS
 *    TS = JS + 类型系统
 *    TS 是 JS 的超集（包含 JS 所有功能 + 额外功能）
 *    文件后缀：.ts（需要编译成 .js 运行）
 *    优点：写代码时就能发现类型错误，大项目更安全
 * 
 * 三、集合概念
 *    子集（⊆）：A 的所有元素都在 B 里（允许相等）
 *    真子集（⊂）：A 是 B 的子集，且 A ≠ B
 *    超集（⊇）：B 包含 A（反过来看）
 * 
 *    编程中的超集：TypeScript 是 JavaScript 的超集
 * 
 * 四、v-model 报错
 *    报错：Property "xxx" was accessed ... not defined
 *    原因：模板里用了变量，但 JS 没定义
 *    解决：在 data() 或 setup() 中定义并返回
 * 
 * 五、vue.config.js 配置
 *    plugins 配置注意语法
 *    推荐用函数形式：configureWebpack: (config) => { ... }
 * 
 * ============================================================
 * 常用英文
 *    Subset = 子集
 *    Proper Subset = 真子集
 *    Superset = 超集
 *    TypeScript = JS + 类型
 *    Element Plus = Vue 3 组件库
 * ============================================================
 */ 
``` -->