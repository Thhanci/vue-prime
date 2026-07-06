import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path:"/news",
    name:"news",
    //这是异步加载方式
    component:() => import("../views/NewsView.vue")
  },
  {
    path:"/newsdetails/:name",
    name:"newsdetails",
    component:() => import("../views/NewsDetailsView.vue")
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router


// 同步 = 等着做一件事，做完才能做下一件（排队办事）
// 异步 = 先派出去，不等结果，好了再回来处理（拿号逛街）

