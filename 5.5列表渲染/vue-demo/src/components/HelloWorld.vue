<template>
  <div class="hello">
      <h3>列表渲染</h3>
      <ul>
        <li v-for="item in newList" >
          {{ item }}
        </li>
            
        <li v-for="item in newList" >
          {{ item.title }}
        </li>

        <li v-for="item in newList" :key="item.id">
          {{ item.title }}
        </li>

        <li v-for="news in newList" :key="news.id">
          {{ news.title }}
        </li>

        <li v-for="(item,index) in newList" :key="index">   <!-- 不推荐用index，因为传给后台的数据最好有个ID  -->
          {{ item.title }}
        </li>
      </ul>
              
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data() {
    return {
      newList: [
        { id: 1001, title: "今日新闻1" },
        { id: 1002, title: "今日新闻2" },
        { id: 1003, title: "今日新闻3" }
      ]
    }
  }

}
</script>



/*
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、项目路径
 *    cd vue-demo 的完整路径 = 当前目录 + vue-demo
 *    例：E:\front-end\vue-prime\5.5列表渲染\vue-demo
 * 
 * 二、列表渲染 v-for
 *    <li v-for="item in items" :key="item.id">
 *      {{ item.name }}
 *    </li>
 * 
 *    v-for 可以遍历：
 *    - 数组：v-for="item in list"
 *    - 对象：v-for="(value, key) in obj"
 *    - 数字：v-for="n in 10"（1 到 10）
 * 
 * 三、:key 的作用
 *    给每个列表项一个唯一标识（身份证号）
 *    帮助 Vue 高效更新列表
 * 
 *    ✅ 推荐用：item.id（唯一 ID）
 *    ⚠️ 可以用：item.index（但可能出问题）
 *    ❌ 不要用：Math.random()（每次不同）
 * 
 * 四、Vue 的"就地更新"策略
 *    默认：数据顺序变了，DOM 元素不会移动
 *    而是：每个位置直接更新内容
 * 
 *    加 :key 后：Vue 能正确移动/复用 DOM 元素
 * 
 * 五、DOM 元素
 *    DOM = Document Object Model
 *    DOM 元素 = 页面上的 HTML 标签
 * 
 *    v-if：添加/删除 DOM 元素
 *    v-show：用 display:none 隐藏（元素还在）
 * 
 * 六、npm 全称
 *    Node Package Manager（Node 包管理器）
 * 
 * ============================================================
 * 常用命令
 *    cd 文件夹名         进入子文件夹
 *    pwd                 查看当前完整路径
 *    npm run serve       启动 Vue 项目
 *    Ctrl + C            停止服务器
 * ============================================================
 */ 