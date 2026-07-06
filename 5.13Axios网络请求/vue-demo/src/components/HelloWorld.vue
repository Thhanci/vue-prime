<!-- 
 Tip:
  npm install --save axios
  npm install -- save querystring
  axios 一个 HTTP 客户端库
  axios 是一个基于 Promise 的 HTTP 客户端，用于浏览器和 Node.js 中发送 HTTP 请求（获取数据、提交数据）。
 -->

<!-- 
基于 Promise 的意思是：axios 的所有请求方法都返回一个 Promise 对象，可以用 .then() 或 async/await 来处理异步结果。

什么是 Promise？
Promise 是 JavaScript 中处理异步操作的一种方式，用来表示一个"未来才会返回的结果"。

生活类比
text
点外卖：
  你下单 → 拿到小票（Promise）
  小票代表"未来会送到"的承诺
  饭做好了 → 送给你（成功）
  饭卖完了 → 告诉你订单失败（失败）

不用 Promise（回调地狱）：
  点外卖 → 等 → 拿到饭
  等的时候什么都干不了 ❌

用 Promise：
  点外卖 → 拿到小票 → 边玩游戏边等 → 饭到了通知你 ✅
 -->

<!-- 
 axios.get('/api/users')        // 1. 发请求
  .then(res => {               // 2. 请求成功 → 执行 then
    console.log(res.data)      //    打印返回的数据
  })
  .catch(err => {              // 3. 请求失败 → 执行 catch
    console.log(err)           //    打印错误信息
  })
 -->

<template>
  <div class="hello">
    <p>{{ chengpin.title }}</p>
    <br><br><br>
    <p>{{ chengpin}}</p>
    <br><br><br>
    
  </div>
</template>

<script>

// import axios from 'axios'
import querystring from 'querystring'

export default {
  name: 'HelloWorld',
  data() {
    return {
      chengpin:{}
    }
  },
  mounted(){
    //   //get 请求方式

    // axios(
    //   {
    //     method: 'get',
    //     url: 'http://iwenwiki.com/api/blueberrypai/getChengpinDetails.php'
    //   }
    // ).then(
    //   res => {
    //     console.log(res.data);
    //     this.chengpin = res.data.chengpinDetails[0]
    //   }
    // )

    // //post 请求方式(字符串类型)
    // axios(
    //   {
    //     method: 'post',
    //     url: "http://iwenwiki.com/api/blueberrypai/login.php",
    //     data: querystring.stringify({           //对象类型  使用querystring.stringify转字符串
    //       user_id: "iwen@qq.com",
    //       password: "iwen123",
    //       verification_code:"crfvw"
    //     })
    //   }
    // ).then(
    //   res => {
    //     console.log(res.data);
    //   }
    // )

    //快捷方式
    this.$axios.get("http://iwenwiki.com/api/blueberrypai/getChengpinDetails.php")
      .then(res=>{
          console.log(res.data);
          //this.chengpin = res.data.chengpinDetails[0]
      }
    )
    this.$axios.post("http://iwenwiki.com/api/blueberrypai/login.php",querystring.stringify({
          user_id: "iwen@qq.com",
          password: "iwen123",
          verification_code:"crfvw"
    })
    ).then(res =>{
        console.log(res.data);
      }
    )
      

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
 * 一、Axios（HTTP 请求库）
 *    基于 Promise，用于发请求获取/提交数据
 * 
 *    安装：npm install --save axios
 *    引入：import axios from 'axios'
 * 
 *    GET 请求（获取数据）：
 *    axios.get('url').then(res => { console.log(res.data) })
 * 
 *    POST 请求（提交数据）：
 *    axios.post('url', data).then(res => { console.log(res.data) })
 * 
 *    res.data → axios 固定返回的属性，存服务器数据
 *    res,data → ❌ 错误写法（逗号）
 * 
 * 二、querystring（处理 POST 数据）
 *    安装：npm install --save querystring
 *    作用：把对象转成字符串格式
 * 
 *    querystring.stringify({ user_id: 'xxx', password: 'xxx' })
 * 
 * 三、npm install --save 参数
 *    把包记录到 package.json 的 dependencies 中
 * 
 *    有 --save：记录到 package.json ✅
 *    没有 --save：只安装，不记录 ❌
 * 
 *    好处：别人拿到项目，npm install 自动安装所有依赖
 * 
 * 四、保留字/关键字
 *    编程语言内部专用的词，不能当变量名
 * 
 *    常见：if, for, let, const, class, return, true, false, null, undefined, try, catch
 * 
 *    错误：let if = 10  ❌
 *    正确：let myIf = 10 ✅
 * 
 * 五、res / err 参数名
 *    可以改，但不推荐
 *    res = response（响应数据）
 *    err = error（错误信息）
 * 
 *    行业惯例，保持统一好读
 * 
 * 六、axios 全局引用
 *    app.config.globalProperties.$axios = axios
 *    组件中：this.$axios
 * 
 * ============================================================
 * 常用英文
 *    axios = HTTP 请求库
 *    querystring = 查询字符串处理库
 *    dependencies = 项目依赖（package.json 中）
 *    Promise = 异步处理对象
 *    GET = 获取数据
 *    POST = 提交数据
 * ============================================================ 
 
 -->
