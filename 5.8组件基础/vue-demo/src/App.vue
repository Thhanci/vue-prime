<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <!-- <HelloWorld msg="Welcome to Your Vue.js App"/> -->
  <!-- <MyComponent></MyComponent> -->
   <MyComponent/>
   <!-- <My-Component/> -->

    <MyComponent>
    <h1>插槽内容</h1>
    <p>只能放在双标签里</p>
    </MyComponent>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
  import MyComponent from './components/MyComponent.vue'
 
export default {
  name: 'App',
  components: {
    // HelloWorld
    MyComponent
    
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
