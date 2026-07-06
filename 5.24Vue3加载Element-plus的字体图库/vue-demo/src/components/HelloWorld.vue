<!-- npm install @element-plus/icons-vue -->
<!-- # 卸载当前版本
npm uninstall @element-plus/icons-vue

# 安装 Vue 3 兼容的版本
npm install @element-plus/icons-vue@2.3.1 --save -->


<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <el-icon :size="50" color="lightblue"><AddLocation /></el-icon>
    <el-icon :size="50" color="black"><CameraFilled/></el-icon>
  </div>
</template>

<script>
import { CameraFilled, AddLocation } from '@element-plus/icons-vue'

export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>


<!-- /*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、Volar（Vue - Official）
 *    VS Code 的 Vue 官方插件
 *    提供 Vue 文件的语法高亮、类型检查、代码补全
 *    Vue 3 项目必装，需要禁用旧版 Vetur
 * 
 * 二、Element Plus 图标库
 *    安装：npm install @element-plus/icons-vue
 * 
 *    全局注册（plugins/icons.js）：
 *    import * as components from "@element-plus/icons-vue"
 *    export default {
 *      install: (app) => {
 *        for (const key in components) {
 *          app.component(components[key].name, components[key])
 *        }
 *      }
 *    }
 * 
 *    main.js 中引入：app.use(elementIcon)
 *    模板中使用：<el-icon><Edit /></el-icon>
 * 
 * 三、按需引入 vs 完整引入
 *    完整引入：简单但体积大
 *    按需引入：体积小但配置复杂，易出现版本兼容问题
 * 
 *    新手推荐：先用完整引入，跑通后再研究按需引入
 * 
 * 四、Element Plus 常见报错
 *    Package path ./dist/types is exported ... no valid target file
 *    → 图标库版本不兼容或按需引入插件冲突
 * 
 *    解决：
 *    1. 删除 vue.config.js 中的按需引入配置
 *    2. 卸载 @element-plus/icons-vue
 *    3. 改用完整引入
 * 
 * ============================================================
 * 常用英文
 *    Volar = Vue 的 VSCode 插件名
 *    Element Plus = Vue 3 组件库
 *    Icons = 图标
 *    Plugins = 插件目录
 * ============================================================
 */  -->