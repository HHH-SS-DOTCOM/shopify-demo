jQuery_T4NT(document).ready(function($) {

     /**
     *  Variant selection changed
     *  data-variant-toggle="{{ variant.id }}"
     */
	   $( document ).on( "variant:changed", function( evt ) {
	     // console.log( evt.currentVariant );
	     // $('[data-variant-toggle]').hide(0);
	     // $('[data-variant-toggle="'+evt.currentVariant.id+'"]').show(0);
	   });
});

// 搜索预设产品轮播初始化 - 在搜索弹窗打开时执行
function initSearchPresetSwiper() {
  setTimeout(function() {
    const swiperElement = document.querySelector('.search-preset-swiper');
    if (swiperElement && typeof Swiper !== 'undefined') {
      // 销毁之前的实例（如果存在）
      if (window.searchPresetSwiperInstance) {
        window.searchPresetSwiperInstance.destroy(true, true);
      }
      
      window.searchPresetSwiperInstance = new Swiper('.search-preset-swiper', {
        slidesPerView: 4,
        spaceBetween: 24,
        loop: false,
        navigation: {
          nextEl: '.search-preset-swiper-next',
          prevEl: '.search-preset-swiper-prev',
        },
        breakpoints: {
          0: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 24,
          }
        }
      });
      console.log('Search preset swiper initialized');
    }
  }, 300); // 延迟300ms确保DOM渲染完成
}

// 监听搜索弹窗打开事件
document.addEventListener('DOMContentLoaded', function() {
  // 监听搜索按钮点击
  document.addEventListener('click', function(e) {
    if (e.target.closest('[data-drawer="search"]') || 
        e.target.closest('[data-search-open]')) {
      initSearchPresetSwiper();
    }
  });
  
  // 监听drawer状态变化
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.type === 'attributes' && mutation.attributeName === 'aria-hidden') {
        const searchDrawer = document.querySelector('#t4s-search-hidden');
        if (searchDrawer && searchDrawer.getAttribute('aria-hidden') === 'false') {
          initSearchPresetSwiper();
        }
      }
    });
  });
  
  const searchDrawer = document.querySelector('#t4s-search-hidden');
  if (searchDrawer) {
    observer.observe(searchDrawer, { attributes: true });
  }
});


