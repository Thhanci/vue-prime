<template>
    <h3>prop传递数据</h3>
    <p>{{title}}</p>
    <p>age={{age}}</p>
    <ul>
        <li v-for="(item,index) in names" :key="index" @click="clickEvent(item)">{{item}}</li>    
    </ul>
</template>

<script>
    
    export default {  //导出一个对象
        name: 'MyComponent',
        data() {
            return {
                msg: '我是一个组件'
            }
        },
        props: {
            title: {
                type: String,
                default: ''
            },
            age: {
                type: Number,
                default: 0
            },
            names: {
                type: Array,
                default: function() {
                    return []
                }
            }
        },
        methods: {
            clickEvent(item) {
                console.log('点击了', item)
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
    * 一、Props 父传子
    *    父组件传数据给子组件，子组件用 props 接收
    * 
    *    父组件：
    *    <MyComponent title="标题" :age="18" :list="names" />
    * 
    *    子组件：
    *    props: {
    *      title: String,
    *      age: Number,
    *      list: Array
    *    }
    * 
    *    : 是动态绑定，不加 : 传的是字符串字面量
    * 
    * 二、Props 完整写法
    *    props: {
    *      title: {
    *        type: String,
    *        default: ''
    *      },
    *      age: {
    *        type: Number,
    *        default: 0
    *      }
    *    }
    * 
    * 三、数组/对象默认值（必须用函数返回）
    *    names: {
    *      type: Array,
    *      default: function() {
    *        return []
    *      }
    *    }
    * 
    *    原因：避免多个组件共享同一个引用
    * 
    * 四、Props 类型列表
    *    String, Number, Boolean, Array, Object, Function
    * 
    *    注意：都是首字母大写（Array 不是 ARRAY）
    * 
    * 五、Props 规则
    *    子组件不能修改 props（只读）
    *    数据从父组件流向子组件（单向）
    * 
    * 六、组件三步
    *    1. 导入：import MyComp from './components/MyComp.vue'
    *    2. 注册：components: { MyComp }
    *    3. 使用：<MyComp />
    * 
    *    组件名推荐大写开头（PascalCase）
    * 
    * 七、插槽 slot
    *    父组件向子组件传 HTML 内容
    *    子组件用 <slot></slot> 占位
    * 
    * 八、cls 命令
    *    Windows 终端的清屏指令
    *    全称：Clear Screen
    *    Linux/macOS 用 clear
    * 
    * 九、停止服务器
    *    Ctrl + C 停止当前运行的 Vue 项目
    *    然后可以 cd 切换到其他项目
    * 
    * ============================================================
    * 常用英文缩写
    *    cls = Clear Screen（清屏）
    *    SFC = Single File Component（单文件组件）
    *    Props = Properties（属性）
    * ============================================================ 
    
 -->
