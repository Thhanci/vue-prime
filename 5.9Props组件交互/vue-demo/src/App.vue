<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <!-- <HelloWorld msg="Welcome to Your Vue.js App"/> -->
  <MyComponentVue :title="title" :age="age" :names="names"/> 
  <!-- :把属性变成动态的 -->
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
import MyComponentVue from './components/MyComponent.vue'
export default {
  name: 'App',
  data() {
    return {
      title: '我是一个标题',
      age: 20,
      names:["iwen","ime","frank"]
    }
  },
  components: {
    // HelloWorld
    MyComponentVue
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
