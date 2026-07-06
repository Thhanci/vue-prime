<!--Tip: npm install --save swiper@8.1.6 -->

<template>
  <div class="hello">
    <Swiper :modules="modules" :pagination="{clickable:true}">
      <SwiperSlide>
        <img src="../assets/1.jpg" alt="">
      </SwiperSlide>
      <Swiper-Slide>
        <img src="../assets/logo.png" alt="">
      </Swiper-Slide>
      <Swiper-Slide>
        Slide 1
      </Swiper-Slide>
    </Swiper>
  </div>
</template>

<script>
  import {Pagination} from 'swiper';
  import {Swiper, SwiperSlide} from 'swiper/vue';
  import 'swiper/css';
  import 'swiper/css/pagination';
export default {
  name: 'HelloWorld',
  data() {
    return {
      modules: [Pagination]  // 这里是swiper的模块 指示器
    }
  },
  components: {
    Swiper,
    SwiperSlide
  }
}
</script>

<style scoped>
  img {
    width:250px;
    height:250px;

  }
  /* 1. 隐藏默认点 */
:deep(.swiper-pagination-bullet) {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: transparent;
  background-size: cover;
  background-position: center;
  opacity: 0.5;
  border: 2px solid transparent;
  transition: 0.3s;
}

/* 2. 用图片替换点 */
:deep(.swiper-pagination-bullet:nth-child(1)) {
  background-image: url('../assets/logo.png');
}

:deep(.swiper-pagination-bullet:nth-child(2)) {
  background-image: url('../assets/1.jpg');
}

:deep(.swiper-pagination-bullet:nth-child(3)) {
  background-image: url('../assets/1.jpg');
}

 

:deep(.swiper-pagination-bullet) {
  width: 10px;    /* 图片点的宽 */
  height: 10px;   /* 图片点的高 */
  background-size: cover;  /* 图片铺满 */
}





/* 3. 当前高亮 */
:deep(.swiper-pagination-bullet-active) {
  opacity: 1;
  border-color: #4a90d9;
  transform: scale(1.1);
}
</style>


<!-- 


 * ============================================================
 * Vue 基础笔记（精简版）—— 续
 * ============================================================
 * 
 * 一、轮播图（Carousel）
 *    自动/手动切换的多张图片展示区域
 *    功能：自动播放、左右箭头、底部小圆点、无限循环、悬停暂停
 *    常用库：Swiper、Element Plus(el-carousel)、Vant(van-swipe)
 * 
 * 二、Swiper 基本使用
 *    import { Swiper, SwiperSlide } from 'swiper/vue'
 *    import 'swiper/css'
 *    import 'swiper/css/pagination'
 * 
 *    <Swiper :modules="[Pagination]" :pagination="{ clickable: true }">
 *      <SwiperSlide>内容</SwiperSlide>
 *    </Swiper>
 * 
 * 三、修改 Swiper 分页器样式（用 :deep() 穿透）
 *    :deep(.swiper-pagination-bullet) {
 *      width: 10px;
 *      height: 10px;
 *      background: #ccc;
 *      border-radius: 50%;
 *    }
 * 
 *    :deep(.swiper-pagination-bullet-active) {
 *      background: #4a90d9;
 *    }
 * 
 * 四、分页器换成图片
 *    CSS 方法：
 *    :deep(.swiper-pagination-bullet:nth-child(1)) {
 *      background-image: url('图片路径');
 *      background-size: cover;
 *    }
 * 
 *    renderBullet 方法（推荐，动态匹配）：
 *    renderBullet(index, className) {
 *      return `<span class="${className}">
 *        <img src="${this.images[index]}" />
 *      </span>`
 *    }
 * 
 * 五、样式穿透 :deep()
 *    用于在 scoped 样式中修改子组件内部样式
 *    语法：:deep(.子组件类名) { ... }
 * 
 * 六、Swiper 常用配置
 *    pagination: { clickable: true }   // 可点击
 *    autoplay: { delay: 3000 }         // 自动播放
 *    loop: true                        // 无限循环
 *    slidesPerView: 3                  // 同时显示几张
 * 
 * 七、Swiper 特点
 *    纯 JavaScript 打造，面向移动端
 *    支持：滑动菜单、Tab切换、3D旋转、缩略图、焦点图
 *    开源免费：https://swiperjs.com/vue
 * 
 * ============================================================
 * 常用英文
 *    Swiper = 滑动者（轮播库名称）
 *    Pagination = 分页器（底部小圆点）
 *    renderBullet = 渲染小点
 *    thumbnail = 缩略图
 * ============================================================
  -->
