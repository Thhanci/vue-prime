<!-- 
东西在E:\front-end\vue-prime\vue-demo\src\components
【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】https://www.bilibili.com/video/BV1PVju6VEBq?p=11&vd_source=3424baa0ba17a6687e097f58c68731c5 
【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】https://www.bilibili.com/video/BV1fCj968EsY?p=12&vd_source=3424baa0ba17a6687e097f58c68731c5
【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】https://www.bilibili.com/video/BV1PVju6VEBq?p=18&vd_source=3424baa0ba17a6687e097f58c68731c5
-->


<template>
  <div class="hello">
    <h3>学习Vue：模板语法</h3>
    <p>{{ message }}</p>
    <div>{{ rawHtml }}</div>
    <div v-html="rawHtml"></div>
    <div :id="dynamicId"></div>
    <p>{{ num+10 }}</p>
    <p>{{ flag ? "孙猴子" : "傻猴子" }}</p>
  </div>
</template>

<script>
export default {
  // innerHTML innerText
  name: 'HelloWorld',
  data() {
    return {
    message: "学习Vue",
    rawHtml: `<a href='http://www.itbaizhan.com'>百战</a>`,
    dynamicId: 10001,
    num: 10,
    flag: false
    }
  }
}
</script>

<!-- 
【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】
https://www.bilibili.com/video/BV1fCj968EsY?p=3&vd_source=3424baa0ba17a6687e097f58c68731c5 
-->