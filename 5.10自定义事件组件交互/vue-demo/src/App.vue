<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <!-- <HelloWorld msg="Welcome to Your Vue.js App"/> -->
  <p>{{ message }}</p>
  <MyComponent @onEvent="getDataHandle"/>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
import MyComponent from './components/HelloWorld.vue'
export default {
  name: 'App',
  data() {
    return {
      message: ''
    }
  },
  components: {
    // HelloWorld,
    // MyComponent: () => import('./components/HelloWorld.vue')  //路由懒加载
    MyComponent
  },
  methods: {
    // 监听自定义事件
    getDataHandle(data) {
      console.log('App组件监听到自定义事件传递的数据：', data);
      this.message = data;
    }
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
