<template>
    <br>
    <br>
    <br>
    <h3>我是单文件组件</h3>
    <slot></slot>
    <br>
    <br>
    <br>
</template>

<script>
    
    export default {  //导出一个对象
        name: 'AnotherComponent',
    
    }
</script>
<!-- scoped：如果在style中添加此属性，就代表着，当前样式，只在当前组件中生效 -->
<style scoped>
h3 {
    color: red;
}
</style>