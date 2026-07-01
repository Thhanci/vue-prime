<template>
  <div class="hello">
      <p v-if="flag">我是孙猴子</p>
      <p v-else>我是傻猴子</p>
      <p v-show="flag">你真的是那只孙猴子么</p>

      <!-- 
      v-if有更高的切换开销，而v-show有更高的初始渲染开销。
      v-if是条件渲染，v-show是切换显示隐藏。
      if是如果为假就根本没有，show是为假则不显示而已，东西还在那 
      v-if 是“有没有”，v-show 是“看不看得到”
      -->

      <div v-if="flag">
        <p>1</p>
        <p>2</p>
        <p>3</p>
        <p v-show="flag">我是孙猴子</p>
        <p v-show="!flag">我是傻猴子</p>
      </div>

  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data(){
    return{
      flag:true
    }
  }
}
</script>


/*
 * ============================================================
 * Vue 基础笔记（精简版）
 * ============================================================
 * 
 * 一、启动项目
 *    cd 项目文件夹         切换到这个项目目录
 *    npm run serve         启动开发服务器
 *    浏览器访问 localhost:8080 查看页面
 * 
 * 二、目录结构
 *    src/              源码目录（主要在这里写代码）
 *    public/           静态资源
 *    node_modules/     依赖包（不上传 Git）
 * 
 * 三、核心文件
 *    package.json      项目配置、依赖列表、启动命令
 *    vue.config.js     Vue 自定义配置
 *    babel.config.js   JS 语法翻译配置
 * 
 * 四、Babel
 *    把新版 JS（ES6+）转成旧浏览器能懂的版本
 * 
 * 五、ES6（ES2015）
 *    箭头函数 () => {}
 *    let / const
 *    模板字符串 `Hello ${name}`
 *    解构赋值 const { name } = obj
 *    import / export
 * 
 * 六、组件导出
 *    export default { ... }   默认导出（给别的文件用）
 * 
 * 七、组件基本结构
 *    export default {
 *      name: '组件名',
 *      data() { return { ... } },
 *      methods: { ... },
 *      props: { ... }
 *    }
 * 
 * 八、模板 {{ }}
 *    只能放表达式，不能放语句
 *    ✅ 表达式：1+2、message、isShow ? 'A' : 'B'
 *    ❌ 语句：if、for、let
 * 
 * 九、常用指令
 *    v-if         条件渲染（添加/删除 DOM）
 *    v-show       切换显示（display:none）
 *    v-bind 或 :  绑定属性
 *    v-on 或 @    绑定事件
 *    v-for        循环列表
 *    v-model      双向数据绑定
 * 
 * 十、v-if vs v-show
 *    v-if   = 真条件渲染（有就创建，没有就销毁）
 *    v-show = 始终存在，只切换 display:none
 * 
 *    v-if 适合很少切换的场景（开销大）
 *    v-show 适合频繁切换的场景（开销小）
 * 
 * 十一、props
 *    父组件给子组件传数据
 *    props: { msg: String }
 * 
 *    子组件不能修改 props（只读）
 * 
 * 十二、Node.js 与 npm
 *    Node.js = JavaScript 运行环境
 *    npm = 包管理器（下载依赖）
 *    Vue 项目需要 Node.js + npm 才能运行
 * 
 * 十三、Vue CLI 常用命令
 *    vue create 项目名      创建项目
 *    vue create 项目名 -m npm   强制用 npm
 *    npm run serve          启动开发服务器
 *    npm run build          打包上线文件
 *    npm run lint           检查代码格式
 * 
 * ============================================================
 * 常用缩写
 *    src = source（源码）
 *    href = hypertext reference（超文本引用）
 *    ES6 = ECMAScript 6（2015 年 JS 标准）
 * ============================================================
 */ 
