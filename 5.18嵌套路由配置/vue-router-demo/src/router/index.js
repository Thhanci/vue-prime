import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { compile } from 'vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    //重定向
    redirect:"/about/us", //默认进入到关于我们路径
    component: () => import('../views/AboutView.vue'),
    children:[
      {
        //  二级导航的路径不要加 /
        path:"us",
        component:() => import("../views/AboutSub/AboutUS.vue")
      },
      {
        path:"info",
        component:() => import("../views/AboutSub/AboutInfo.vue")
        // children:[

        // ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
