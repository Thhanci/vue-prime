<template>
  <div class="hello">
    <input type="text" v-model.lazy="username">
    <!-- <input :value="username" @input="username = $event.target.value"> -->
    <input type="password" v-model.trim="password">
    <p>{{ username }},{{ password }}</p>
    <br>
    <br>
    <br>
    <textarea v-model="content" rows="5" cols="30" maxlength="150"style="width: 300px; height: 36px;"
    placeholder="标题（最多20字）"wrap="hard" word-break: break-all; ></textarea>
    <p>你输入了：{{ content }}</p>
    <button @click="clickGetUserName">获取用户名</button>

    <div>
      <!-- 下拉选择 -->
      <select v-model="selectedCity">
        <option value="北京">北京</option>
        <option value="上海">上海</option>
        <option value="广州">广州</option>
        <option value="深圳">深圳</option>
      </select>
      <p>你选择了：{{ selectedCity }}</p>
    </div>

  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data() {
    return {
      username: "",
      password: "",
      content: "",
      selectedCity: '北京'  // 默认选中北京
    }
  },
  methods: {
    clickGetUserName() {
      console.log(this.username);
    }
  }
}
</script>

<!-- 
Tip:
  data()	存数据（状态）	页面需要显示的数据
  methods	存方法（行为）	处理事件、执行逻辑
  computed	计算属性（依赖数据自动计算）	根据已有数据算出新数据
  watch	监听器（监听数据变化）	数据变化时执行操作
  生命周期钩子	在特定阶段执行代码	组件创建、挂载、更新、销毁时

  生命周期函数：  以及加上before  8个
  创建	created()	组件数据准备好了，但还没显示在页面上
  挂载	mounted()	组件已经显示在页面上了
  更新	updated()	数据变了，页面重新渲染了
  销毁	destroyed()	组件被移除了  卸载时：ummounted()
 -->



/*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、v-model 双向绑定
 *    v-model="变量名"  让输入框和 data 数据双向同步
 *    - 输入框变化 → 数据自动更新
 *    - 数据变化 → 输入框自动更新
 * 
 *    常用在：
 *    <input type="text">    文本输入
 *    <input type="password"> 密码
 *    <input type="number">  数字
 *    <input type="checkbox"> 复选框
 *    <input type="radio">   单选框
 *    <textarea>             多行文本
 *    <select>               下拉选择
 * 
 * 二、v-model 修饰符
 *    .lazy   → 失去焦点时才更新（默认是每次打字都更新）
 *    .trim   → 自动去掉首尾空格
 *    .number → 自动转成数字类型
 * 
 *    组合使用：<input v-model.lazy.trim="username">
 * 
 * 三、控制输入框
 *    大小：用 CSS（width、height）
 *    输入长度：maxlength="20"
 *    数字范围：min="1" max="100"
 * 
 * 四、<textarea> 属性
 *    rows="5"       显示5行高度
 *    cols="30"      显示30列宽度（约30个英文字符）
 *    maxlength="150" 最多输入150个字符
 *    wrap="hard"    自动换行且保存换行符
 *    wrap="soft"    自动换行但不保存换行符（默认）
 * 
 *    注意：cols 和 rows 只控制显示大小，不限制输入长度
 * 
 * 五、表单元素常用写法
 *    <input v-model="username" placeholder="请输入用户名">
 *    <textarea v-model="content" rows="5" cols="30"></textarea>
 *    <select v-model="city">
 *      <option value="北京">北京</option>
 *    </select>
 * 
 * 六、事件相关
 *    $event          原生 DOM 事件对象
 *    $event.target   触发事件的元素
 *    $event.target.value  输入框的值
 *    @click="方法名"  绑定点击事件
 * 
 *    注：v-model 是 :value + @input 的语法糖
 * 
 * 七、同步 vs 异步
 *    同步：按顺序执行，必须等完成（会阻塞）
 *    异步：不等结果，先干别的（不阻塞）
 * 
 *    Vue 中常见的异步：axios请求、setTimeout、Promise
 * 
 * 八、组件生命周期（核心）
 *    created()   → 组件创建，数据已准备好（适合发请求）
 *    mounted()   → 组件挂载到 DOM（适合操作 DOM）
 *    updated()   → 数据更新，页面重新渲染
 *    destroyed() → 组件销毁（清理工作）
 * 
 * ============================================================
 * 常用英文缩写
 *    DOM = Document Object Model（文档对象模型）
 *    ES6 = ECMAScript 6（2015 年 JS 标准）
 *    vue = Vue.js（前端框架）
 * ============================================================
 */ 
