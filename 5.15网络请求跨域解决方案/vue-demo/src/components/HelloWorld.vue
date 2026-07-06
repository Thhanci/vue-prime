<!-- 解决完跨域配置之后，要记得重启服务器才行哦！ -->
<template>
  <div class="hello">
    <h3>跨域解决方案</h3>
  </div>
</template>

<script>

import axios from "axios"

export default {
  name: 'HelloWorld',
  mounted(){
    axios.get("/api/FingerUnion/list.php")
    .then(res=>{
      console.log(res.data); 
    })
  }
}
</script>
