<template>
  <div class="hello">
      <button v-on:click="counter+=1">点击：counter={{counter}}</button>
      <button @click="counter+=1">点击：counter={{counter}}</button>
      <button @click="clickHandle">按钮</button>
      <p>{{message}}</p>
      <button @click="say('hi')">say hi</button>
      <button @click="say('what')">say what</button>
      <ul>
        <li @click="clickItemHandle(item)"   v-for= "(item,index) in names"  :key="index">{{ item }}</li>
      </ul>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',

  data(){ //这是函数，存数据	所有需要显示或使用的数据都放在这里     响应式	数据变了，页面自动更新         修改 data	通过 this.xxx 修改数据，页面自动更新
    return{
      counter:1,
      message:"消息通知",
      names:["iwen","ime","frank"]
    }
  },

  methods:{    // ← 这是一个对象，存放函数   ,类比class
    clickHandle(event){
      //console.log("相信武魂真身");
      //在事件中，读取data中的数据，是需要通过this.属性
      this.message = "消息被撤回了";
      //`event`是原生DOM event
      console.log(event);
      event.target.innerHTML = "点击之后";
    },
    say(data){
      console.log("触发了");
      console.log(data);
    },
    clickItemHandle(item){
      //console.log("点击了列表项");
      console.log(item);
    }
  }
}
</script>

