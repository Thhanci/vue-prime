<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/logo.png">
    <h3>home</h3>
    <p>count={{ $store.getters.getCounter }}</p>
    <p>{{ getCounter }}</p>
    <button @click="addClickHandle">增加</button>
    <button @click="addAsyncClickHandle">异步增加</button>
  </div>
</template>

<script>
import { mapGetters ,mapMutations,mapActions } from 'vuex';



export default {
  name: 'HomeView',
  components: {
    
  },
  computed:{  //快捷读取方式
    ...mapGetters(["getCounter"])
  },
  methods:{
    ...mapMutations(["addCounter"]),
    ...mapActions(["asyncAddCounter"]),
    addClickHandle(){
      //固定调用方式
      // this.$store.commit("addCounter",15)
      this.addCounter(20)
    },
    addAsyncClickHandle(){
      // this.$store.dispatch("asyncAddCounter");
      this.asyncAddCounter();
    }
  }
}
</script>


<!-- 
 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、Vuex 状态管理
 *    四大核心概念：
 *    State    → 存数据
 *    Getter   → 过滤/计算 State（类似 computed）
 *    Mutation → 修改 State（同步）
 *    Action   → 异步操作（发请求），通过 commit 触发 Mutation
 * 
 *    使用流程：
 *    组件 dispatch → Action（异步）→ commit → Mutation（改 state）→ 页面更新
 * 
 * 二、安装 Vuex
 *    Vue 3：npm install --save vuex@next
 *    Vue 2：npm install --save vuex
 * 
 *    在 main.js 中注册：
 *    import store from './store'
 *    createApp(App).use(store).mount('#app')
 * 
 * 三、Getter 用法
 *    getters: {
 *      getCount(state) {
 *        return state.counter > 0 ? state.counter : "数据异常"
 *      }
 *    }
 * 
 *    组件中使用：
 *    $store.getters.getCount
 *    或 ...mapGetters(["getCount"])
 * 
 * 四、Action 用法
 *    actions: {
 *      asyncAdd({ commit }) {
 *        axios.get('url').then(res => {
 *          commit('mutation名', res.data)
 *        })
 *      }
 *    }
 * 
 *    组件中调用：this.$store.dispatch('asyncAdd')
 *    或 ...mapActions(["asyncAdd"])
 * 
 * 五、$store 类型报错（TS）
 *    报错：$store 不存在于 ComponentPublicInstance
 *    解决：在 main.ts 或 shims-vue.d.ts 中声明类型
 * 
 *    declare module '@vue/runtime-core' {
 *      interface ComponentCustomProperties {
 *        $store: any
 *      }
 *    }
 * 
 * 六、res.data 取值
 *    看接口返回的是数组还是对象：
 *    数组：res.data[0]
 *    对象：res.data.id
 * 
 * 七、dispatch vs commit
 *    dispatch → 触发 Action（异步）
 *    commit   → 触发 Mutation（同步改 state）
 * 
 * ============================================================
 * 常用英文
 *    State = 状态（数据）
 *    Getter = 获取器（计算过滤）
 *    Mutation = 变更（同步修改）
 *    Action = 动作（异步操作）
 *    dispatch = 派发（触发 Action）
 *    commit = 提交（触发 Mutation）
 * ============================================================
  -->
