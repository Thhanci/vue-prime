<template>
    <h3>我是单文件组件</h3>
    <slot></slot>
    <VariableComponent/>
</template>

<script>
    import AnotherComponent from './AnotherComponent.vue'
    export default {  //导出一个对象
        name: 'MyComponent',
        components: {
           VariableComponent:AnotherComponent
        }
    }
</script>
<!-- scoped：如果在style中添加此属性，就代表着，当前样式，只在当前组件中生效 -->
<style scoped>
h3 {
    color: red;
}
</style>


<!-- 
    CTRL+C退出
    clear 清屏 cls 清屏
    npm run serve 运行项目
    
    * ============================================================
    * Vue 基础笔记（精简版）—— 续
    * ============================================================
    * 
    * 一、创建项目时的预设选项
    *    Default (Vue 3)     → 快速创建，默认配置（推荐新手）
    *    Default (Vue 2)     → Vue 2 版本（不再推荐）
    *    Manually select features → 手动选择功能（适合老手/正式项目）
    * 
    *    新手建议：选 Default (Vue 3)，先跑起来再说
    * 
    * 二、组件使用
    *    1. 导入：import MyComp from './components/MyComp.vue'
    *    2. 注册：components: { MyComp }
    *    3. 使用：<MyComp /> 或 <MyComp></MyComp>
    * 
    *    自闭合 vs 双标签：
    *    无内容时：<MyComp /> 和 <MyComp></MyComp> 完全等价
    *    有插槽内容时：必须用双标签
    * 
    * 三、插槽 slot
    *    父组件向子组件传递内容
    *    子组件中用 <slot></slot> 占位
    * 
    *    父组件：
    *    <MyComp>
    *      <h1>这里会显示在 slot 位置</h1>
    *    </MyComp>
    * 
    * 四、路径规则
    *    './'       → 当前目录
    *    '../'      → 上级目录
    *    '@/components' → src/components（用 @ 指代 src）
    * 
    *    同目录引用：import Other from './Other.vue'
    * 
    * 五、组件注册
    *    导入时变量名 = 注册名 = 模板中使用的名
    * 
    *    保持一致（推荐）：
    *    import MyComp from './MyComp.vue'
    *    components: { MyComp }
    *    <MyComp />
    * 
    *    改别名：
    *    import MyComp from './MyComp.vue'
    *    components: { AnotherName: MyComp }
    *    <AnotherName />
    * 
    * 六、常见报错
    *    1. Component is not registered → 没注册
    *    2. Module not found → 路径写错了
    *    3. 自己调用自己 → 死循环，检查组件内部是否用了同名组件
    * 
    * ============================================================
 
 -->
