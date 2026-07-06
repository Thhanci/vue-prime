<template>
  <div class="hello">
    <p>{{ _message }}</p>
    <p>{{ message }}</p>
    <ul>
      <li v-for="(item,index) in names.list" :key="index">{{ item }}</li>
    </ul>
    <button @click="clickHandle">按钮</button>
    <p>{{ msg }}</p>
  </div>
</template>

<script>

import {reactive, ref} from "vue"

export default {
  name: 'HelloWorld',
  props:{
    msg:String
  },
  data(){
    return{
      _message:"消息"
    }
  },
  //组合式API
  setup(props,ctx){ //context
    //setup中没有this关键字,取而代之的是ctx(context)
    console.log(this)
    console.log(ctx)
    console.log(props.msg);
    console.log(props);

    //ref
    const message=ref("我是消息")
    //reactive
    const names=reactive({
      list:["iwen","ime","frank"]
    })

     function clickHandle(){
      console.log("点击了")
      //通过message的value去修改数据
      message.value="我是新的消息"
    }

    const msg=props.msg

    return{
      message,
      names,
      clickHandle,
      msg
    }

   
  },
  methods:{
    // clickHandle(){
    //   console.log("点击")
    // }
  }

}
</script>
