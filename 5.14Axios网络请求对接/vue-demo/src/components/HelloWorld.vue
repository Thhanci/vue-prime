<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
  </div>
</template>

<script>
import api from '../api/index';

export default {
  name: 'HelloWorld',
  props: {
    msg: String
  },
  mounted(){
    api.getChengpin().then(
      res=>{
        console.log(res.data);
      }
    )
    api.postMessage().then(res =>{
        console.log(res.data);
      }
    )
  }

}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>

<!-- 

 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、CLI（Command Line Interface，命令行界面）
 *    通过输入命令来操作电脑的界面
 *    与 GUI（图形用户界面）相对
 * 
 * 二、Axios 网络请求封装
 *    1. 为什么要封装？
 *       项目请求多，统一管理更方便
 * 
 *    2. 目录结构
 *       utils/request.js   → 封装 axios 实例
 *       api/index.js       → 统一管理 API 接口
 * 
 *    3. 请求拦截器
 *       发送请求前统一处理（如 POST 数据转格式、加 token）
 * 
 *    4. 响应拦截器
 *       收到响应后统一处理（如错误码处理、登录过期跳转）
 * 
 *    5. errorHandle 错误处理函数
 *       根据 HTTP 状态码输出对应提示
 *       400：语义有误 | 401：认证失败 | 403：拒绝访问
 *       404：地址错误 | 500：服务器错误 | 502：无响应
 * 
 * 三、querystring.stringify()
 *    把对象转成字符串格式（application/x-www-form-urlencoded）
 *    可在请求拦截器中统一处理，不用每个请求都写
 * 
 *    如果后端接收 JSON，直接传对象即可，不需要转
 * 
 * 四、拦截器中的错误处理（重要）
 *    必须先判断 error.response 是否存在
 *    否则网络不通时会报错：Cannot read properties of undefined
 * 
 *    if (error.response) {
 *      // 服务器返回了错误响应
 *    } else if (error.request) {
 *      // 请求发出但没收到响应（网络问题）
 *    } else {
 *      // 请求配置错误
 *    }
 * 
 * ============================================================
 * 常用英文缩写
 *    CLI = Command Line Interface（命令行界面）
 *    GUI = Graphical User Interface（图形用户界面）
 *    API = Application Programming Interface（应用程序接口）
 *    HTTP = HyperText Transfer Protocol（超文本传输协议）
 * ============================================================
 -->