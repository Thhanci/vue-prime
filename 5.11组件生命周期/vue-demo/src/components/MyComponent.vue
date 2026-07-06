<template>
    <h3>生命周期函数</h3>
    <p>{{ message1 }}</p>
     <button @click="message1 = '数据' ">点击</button>
</template>

<script>
export default {
    name: 'MyComponent',
    data() {
        return {
            message: "",
            message1:""
        }
    },
    beforeCreate() {
        console.log("beforeCreate: 组件创建之前");
        this.message = "beforeCreate: 组件实例被创建之前调用";
    },
    created() {
        console.log("created: 组件创建完成");
        this.message = "created: 组件实例被创建之后调用";
    },
    beforeMount() {
        console.log("beforeMount: 渲染之前");
        this.message = "beforeMount: 组件挂载之前调用";
    },
    mounted() {
        console.log("mounted: 组件渲染完成");
        this.message = "mounted: 组件挂载之后调用";
        //把网络请求放到这里
    },
    beforeUpdate() {
        console.log("beforeUpdate: 组件更新之前");
        this.message = "beforeUpdate: 组件更新之前调用";
    },
    updated() {
        console.log("updated: 组件更新之后");
        //this.message = "updated: 组件更新之后调用";
    },
    beforeUnmount() {
        console.log("beforeUnmount: 组件卸载之前");
        this.message = "beforeUnmount: 组件卸载之前调用";
        //卸载之前，把消耗性能的处理都干掉
        //定时器
    },
    unmounted() {
        console.log("unmounted: 组件卸载之后");
        this.message = "unmounted: 组件卸载之后调用";
    }
}
</script>