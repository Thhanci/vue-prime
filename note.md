> 【给傻子的Git教程】https://www.bilibili.com/video/BV1Hkr7YYEh8?vd_source=3424baa0ba17a6687e097f58c68731c5
>
> 【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】https://www.bilibili.com/video/BV1PVju6VEBq?p=23&vd_source=3424baa0ba17a6687e097f58c68731c5
>
> 【【2026年Vue速成版】大学生一天学会Vue3，Vue从入门到精通，全程干货无废话，学web前端看这套就够了！】https://www.bilibili.com/video/BV1fCj968EsY?p=12&vd_source=3424baa0ba17a6687e097f58c68731c5
>
> 【[编程] 我是如何制作我的个人网站的】https://www.bilibili.com/video/BV1JATz6FEXe?vd_source=3424baa0ba17a6687e097f58c68731c5
>
> https://www.youtube.com/watch?v=_tWh4cYCTv0



> Vue 开发常用命令笔记
> ====================
>
> 一、全局安装（一次就好）
> npm install -g @vue/cli        # Vue 脚手架
>
> 二、项目相关命令
> vue create 项目名               # 创建 Vue 项目
> cd 项目名                       # 进入项目目录
> npm run serve                  # 启动项目
> npm run build                  # 打包上线
>
> 三、安装依赖
> npm install                    # 安装所有依赖
> npm install --save vue-router@4       # 路由
> npm install --save vuex@next          # 状态管理
> npm install --save axios              # 网络请求
> npm install element-plus --save       # Element Plus 组件库
> npm install @element-plus/icons-vue   # Element Plus 图标
>
> 四、参数说明
> -g          全局安装
> --save      保存到 dependencies
> -D          保存到 devDependencies
> @版本       指定版本
>
> 五、常用命令速查
> npm install          # 安装依赖
> npm run serve        # 启动项目
> npm run build        # 打包项目
> npm uninstall 包名    # 卸载包
> vue add 插件名        # 添加功能（router/vuex/typescript）







> Git 操作笔记
> ================================================================
>
> 一、查看 Git 版本
> git --version        # 完整写法
> git -v               # 简写
>
> 二、查看当前分支
> git branch           # 显示所有本地分支
>
> 三、重置提交
> git reset --hard HEAD~1    # 回退到上一个提交（丢弃改动）
>
> 四、配置用户信息
> git config --global user.name "用户名"
> git config --global user.email "邮箱"
>
> 五、代理设置
> git config --global http.proxy http://127.0.0.1:7897      # 设置 HTTP 代理
> git config --global --unset http.proxy                    # 取消 HTTP 代理
>
> 六、查看提交历史
> git log              # 查看所有提交记录
> git log --oneline    # 简洁版
>
> 七、查看远程地址
> git remote -v        # 查看当前远程仓库地址
>
> 八、修改远程地址
> git remote set-url origin 新地址    # 修改远程仓库地址
>
> 九、SSH 连接测试
> ssh -T git@github.com    # 测试 GitHub SSH 连接









 #.md 学习

 #一级标题

 ##二级标题

**粗体 ctrl+b**

*斜体 ctrl+i*

链接

[百度](www.baidu.com)



###无序列表

-苹果
-香蕉
-橙子

 ###有序列表

1.第一步

2.第二步

3.第三步



> 这是一段引用的话  （加>开头）



这是‘单行代码’



这是

'''

这是多行代码

'''



！[图片描述](图片地址)



分隔线  ---或***





| 姓名 | 年龄 | 城市 |
| ---- | ---- | ---- |
| 张三 | 25   | 北京 |
| 李四 | 30   | 上海 |







> Vue 学习笔记
> ================================================================
>
> 一、创建项目
> vue create 项目名
> vue create 项目名 -m npm
>
> 二、项目目录结构
> src/
>   assets/          静态资源
>   components/      组件
>   views/           页面
>   App.vue          根组件
>   main.js          入口文件
>   router/index.js  路由配置
>
> 三、组件三部分
> <template>模板</template>
> <script>逻辑</script>
> <style>样式</style>
>
> 四、父传子 props
> 父组件：<Child :msg="data" />
> 子组件：props: { msg: String }
>
> 五、子传父 $emit
> 子组件：this.$emit('事件名', 数据)
> 父组件：<Child @事件名="方法" />
>
> 六、插槽 slot
> 父组件：<Child><h1>内容</h1></Child>
> 子组件：<slot></slot>
>
> 七、Vuex 状态管理
> state        数据
> getters      计算属性
> mutations    同步修改
> actions      异步操作
>
> 组件中使用：
> import { mapState, mapGetters, mapMutations, mapActions } from 'vuex'
>
> 八、路由
> const routes = [
>   { path: '/', component: HomeView },
>   { path: '/user/:id', component: UserView }
> ]
> <router-link to="/">首页</router-link>
> <router-view />
>
> 九、Element Plus
> main.js 中引入：
> import ElementPlus from 'element-plus'
> import 'element-plus/dist/index.css'
> app.use(ElementPlus)
>
> 模板中使用：
> <el-button type="primary">按钮</el-button>
> <el-icon><Edit /></el-icon>
>
> 十、常见报错
> Property xxx not defined        模板用了没定义的变量 → 在 data/setup 中定义
> Package path ./dist/types...    图标库版本不兼容 → 改用完整引入
> Cannot read properties of null  组件未正确注册 → 检查 main.js 中 app.use()
