import axios from 'axios'
import { createStore } from 'vuex'

export default createStore({
  state: {
    counter:0.000001
  },
  getters:{
    getCounter(state){
      return state.counter>0 ? state.counter :"counter数据异常"
    }
  },
  mutations:{
    addCounter(state,num){
      // state.counter++
      state.counter  += num
    },
  },
  actions:{
    asyncAddCounter({commit}){
      axios.get("https://jsonplaceholder.typicode.com/posts/1")
      .then(res=>{
        //以下是使用方式
        commit("addCounter",res.data.id)
        console.log('res.data:', res.data)        // 看返回了什么
        console.log('res.data.id:', res.data.id)  // 看 id 是多少
      })
      .catch(err => {
      console.log('请求失败：', err)
      // 可以 commit 一个错误状态，或者提示用户
      })
    }
  }
})


// ,
//   getters: {
//   },
//   mutations: {
//   },
//   actions: {
//   },
//   modules: {
//   }


// {commit}
// asyncAddCounter(context) {
//     const commit = context.commit   // 手动取出来
//     // ...
//   }


// Vuex 的 action 接收一个 context 对象，里面包含：
// context = {
//   commit,    // 触发 mutation
//   state,     // 当前 state
//   getters,   // 所有 getter
//   dispatch,  // 触发其他 action
//   rootState, // 根 state（模块化时用）
//   // ...
// }