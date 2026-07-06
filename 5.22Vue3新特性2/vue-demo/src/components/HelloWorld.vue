<template>
  <!-- 以前只允许一个外层根节点 -->
  <div class="hello">
      <p>{{ message }}</p>
  </div>
</template>

<script>

import { onMounted ,inject} from 'vue';

export default {
  name: 'HelloWorld',
  // mounted(){

  // },
  setup(){
      //比以前有优势，以前同一个生命周期函数只能存在一个，现在可以存在多个
      onMounted(() =>{
        console.log("生命周期函数:onMounted1");
      })
      onMounted(()=>{
        console.log("生命周期函数:onMounted2");
      })

      const message=inject("message");
      return{
        message
      }
  }

}
</script>


<!-- 

 * ============================================================
 * Vue 3 新特性笔记（续）
 * ============================================================
 * 
 * 一、Vue 3 三大特点
 *    易用：会 HTML/CSS/JS 即可上手
 *    灵活：生态丰富，可伸缩
 *    高效：20kB 大小，超快虚拟 DOM
 * 
 * 二、setup 中使用生命周期钩子
 *    Options API → setup 中对应写法
 *    beforeCreate / created → 不需要（setup 本身就在这个阶段执行）
 *    beforeMount → onBeforeMount
 *    mounted → onMounted
 *    beforeUpdate → onBeforeUpdate
 *    updated → onUpdated
 *    beforeUnmount → onBeforeUnmount
 *    unmounted → onUnmounted
 * 
 *    使用前要导入：
 *    import { onMounted, onUpdated } from 'vue'
 * 
 *    示例：
 *    setup() {
 *      onMounted(() => {
 *        console.log('组件挂载了')
 *      })
 *    }
 * 
 * 三、Provide / Inject（跨层级传数据）
 *    父组件用 provide 提供数据，子组件用 inject 接收
 *    不限层级，不需要逐层传递 props
 * 
 *    父组件：
 *    import { provide } from 'vue'
 *    setup() {
 *      provide('customVal', '数据')
 *    }
 * 
 *    子组件：
 *    import { inject } from 'vue'
 *    setup() {
 *      const customVal = inject('customVal')
 *    }
 * 
 * 四、Fragment（碎片）
 *    Vue 3 模板不再限制单个根节点
 *    可以直接写多个并列元素
 * 
 *    <template>
 *      <img src="..." />
 *      <HelloWorld />
 *    </template>
 * 
 * ============================================================
  -->

<!-- 
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、vue-draggable-resizable 组件
 *    :w="200" 和 :h="150" 是 像素（px）
 *    控制可拖拽元素的宽度和高度
 *    组件本身默认有内边距，需清除才能贴边
 * 
 *    解决贴边问题：
 *    1. 给组件设置明确 :w 和 :h
 *    2. 父容器设置 padding: 0; box-sizing: border-box
 *    3. 组件加 style="padding: 0; margin: 0"
 *    4. 内部元素用 width: 100%; height: 100%; padding: 0; margin: 0
 * 
 *    :grid="[1, 1]" → 每次移动 1 像素（自由移动）
 *    :grid="[10, 10]" → 吸附到 10 的倍数位置
 * 
 *    移动端页面滚动问题：加 @touchmove.prevent
 * 
 * 二、Vue 3 新特性
 *    1. 生命周期在 setup 中需加 on 前缀
 *       mounted → onMounted
 * 
 *    2. Provide / Inject（跨层级传数据）
 *       父 provide('key', 值) → 子 inject('key')
 * 
 *    3. Fragment（碎片）
 *       模板不再限制单个根节点，可多个并列
 * 
 * 三、=> 箭头函数
 *    函数简写，没有自己的 this
 *    (参数) => { 代码 }
 * 
 * 四、.map()
 *    数组方法：对每个元素做操作，返回新数组
 *    [1,2,3].map(x => x*2) → [2,4,6]
 * 
 * 五、width: 100%; height: 100%
 *    占满父元素的宽度和高度
 * 
 * 六、rem 转 px
 *    :w 和 :h 只支持 px，不能直接写 rem
 *    可用 JS 函数转换后传入
 * 
 * ============================================================
 * 常用英文
 *    map = 映射
 *    rem = root em（根元素字体大小）
 *    Fragment = 碎片
 *    Provide = 提供
 *    Inject = 注入
 * ============================================================
  -->