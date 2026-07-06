<template>
    <h3>自定义事件传递数据</h3>
    <button @click="sendClickHandle">点击传递</button>
</template>

<script>
    
    export default {  //导出一个对象
        name: 'MyComponent',
        data() {
            return {
                message: '我是MyComponent数据'
            }
        },
        methods: {
            // 触发自定义事件
            //参数1：自定义事件名称  字符串：理论上是随便的，但需要具有意义
            //参数2：传递的数据
            sendClickHandle() {
                this.$emit('onEvent', this.message)
                
            }
        }
      
    }
</script>

<style scoped>
</style>


<!-- 
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、$emit 自定义事件
 *    emit 是英文单词，意为"发出、发射"，不是缩写
 *    用于子组件向父组件传递数据/事件（反向传递）
 * 
 *    子组件：this.$emit('事件名', 数据)
 *    父组件：<Child @事件名="handle" />
 * 
 * 二、Props vs $emit
 *    Props：父组件 → 子组件（正向传数据）
 *    $emit：子组件 → 父组件（反向发事件）
 * 
 * 三、懒加载
 *    用到时再加载，优化首屏速度
 *    写法：() => import('./组件.vue')
 *    场景：路由懒加载、组件懒加载、图片懒加载
 * 
 * 四、防抖 debounce
 *    等用户停下来了再执行，防止频繁触发
 *    场景：搜索框输入、窗口resize、防止重复提交
 * 
 * 五、alt 属性
 *    全称 alternative（替代的）
 *    图片加载失败时显示的文字
 *    对 SEO 和可访问性（盲人）很重要
 * 
 * 六、OA 和 ERP
 *    OA = Office Automation（办公自动化）
 *    管人和流程：审批、考勤、公告、会议
 * 
 *    ERP = Enterprise Resource Planning（企业资源计划）
 *    管钱和物：财务、采购、库存、销售
 * 
 * 七、CLS 命令
 *    cls = Clear Screen（清屏）
 *    仅在 Windows CMD/PowerShell 中有效
 *    Linux/macOS 用 clear
 * 
 * 八、Props 传递总结
 *    父传子用 props，子传父用 $emit
 *    单向数据流：数据从父流向子，子不能直接修改 props
 * 
 * ============================================================
 * 常用英文缩写
 *    emit = 发出（英文单词，非缩写）
 *    alt = alternative（替代）
 *    OA = Office Automation（办公自动化）
 *    ERP = Enterprise Resource Planning（企业资源计划）
 *    cls = Clear Screen（清屏）
 * ============================================================
  -->