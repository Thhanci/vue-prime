import { createRouter,createWebHashHistory } from "vue-router"
import HomeView from "@/views/HomeView.vue"
import AboutView from "../views/AboutView.vue"
import { patchProp } from "vue"
// @ 是 Vue 项目中 src 目录的别名（简写），让你不用写长长的相对路径 ../../../。

const routes =[
    {
        path:"/",
        component:HomeView
    },
    {
        path:"/about",
        component:AboutView
    }
]

const router = createRouter({
    //createWebHashHistory
    //createWebHistory
    history:createWebHashHistory(),
    routes
})

export default router;

/**
 * createWebHashHistory
 *    home:http://localhost:8080/#/
 *    about:http://localhost:8080/#/about
 *
 * 原理：a标签锚点连接
 */

/**
 * createWebHistory
 *    home:http://localhost:8080/
 *    about:http://localhost:8080/about
 * 此种方式，需要后台配合做重定向，否则会出现404问题
 *
 * 原理：H5 pushState()
 */