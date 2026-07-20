
 

// 全局的筛选函数
let globalFilterOrders = null;

const activateAccountTab = (target, filter = null) => {
  $(".account-cell-box").removeClass("active-box");
  $(`.account-content-${target}`).addClass("active-box");
  $(".account-nav-item").removeClass("is-active");
  $(`.account-nav-item[data-target='${target}']`).addClass("is-active");
  
  // 如果切换到订单页面，同时激活对应的筛选 tab
  if (target === 'orders') {
    const $tabs = $('.account-filter-tab');
    const targetFilter = filter || 'all';
    const $targetTab = $tabs.filter(`[data-filter="${targetFilter}"]`);
    
    if ($targetTab.length) {
      $tabs.removeClass('is-active');
      $targetTab.addClass('is-active');
      
      // 应用筛选S
      if (globalFilterOrders) {
        globalFilterOrders(targetFilter);
      }
    } else {
      // 如果没有指定 filter，使用当前激活的 tab
        const $activeTab = $tabs.filter('.is-active');
      if (!$activeTab.length) {
          // 如果没有激活的 tab，默认激活 all
          const $allTab = $tabs.filter('[data-filter="all"]');
          if ($allTab.length) {
            $tabs.removeClass('is-active');
            $allTab.addClass('is-active');
            if (globalFilterOrders) {
              globalFilterOrders('all');
            }
          }
        }
    }
  }
};

// 页面加载时根据 URL 查询参数切换 tab
$(function() {
  // 解析 URL 查询参数
  function getQueryParam(name) {
    const search = window.location.search;
    if (!search) return null;
    const params = new URLSearchParams(search);
    return params.get(name);
  }

  // 检查是否为订单详情页
  function isOrderDetailPage() {
    const path = window.location.pathname;
    // 匹配 /account/orders/{order_id} 格式
    const orderDetailPattern = /^\/account\/orders\/[^\/]+$/;
    return orderDetailPattern.test(path);
  }

  // 检查是否为地址页面
  function isAddressesPage() {
    const path = window.location.pathname;
    // 匹配 /account/addresses 格式
    return path === '/account/addresses' || path === '/account/addresses/';
  }

  // 检查屏幕宽度并控制 sidebar 显示/隐藏
  // account-sidebar 默认是隐藏的，需要判断是否显示
  function toggleSidebarBasedOnView() {
    const view = getQueryParam('view');
    const $sidebar = $('.account-sidebar');
    const windowWidth = $(window).width();
    
    // 如果是订单详情页，只在移动端隐藏 sidebar，PC 端显示
    if (isOrderDetailPage()) {
      if (windowWidth <= 1024) {
        $sidebar.hide();
      } else {
        $sidebar.show();
      }
      return;
    }
    
    // 如果屏幕宽度 <= 1024px 且有 view 参数，保持隐藏（不显示）
    // 其他情况显示 sidebar
    if (windowWidth <= 1024 && view) {
      $sidebar.hide();
    } else {
      // 屏幕宽度 > 1024px 或没有 view 参数时，显示 sidebar
      $sidebar.show();
    }
  }

  // 为 template-customers-account 添加基于 view 参数的类名
  function addViewClassToTemplate() {
    const view = getQueryParam('view');
    // 只查找已经有 template-customers-account 类的元素
    const $template = $('.template-customers-account');
    
    if ($template.length) {
      // 移除所有可能的 view 类名（匹配 template-customers-account-xxx 格式）
      $template.each(function() {
        const $el = $(this);
        const className = $el.attr('class') || '';
        const classes = className.split(/\s+/);
        const filteredClasses = classes.filter(function(cls) {
          return !cls.match(/^template-customers-account-/);
        });
        $el.attr('class', filteredClasses.join(' '));
      });
      
      // 如果是订单详情页，添加 order-detail 类名
      if (isOrderDetailPage()) {
        $template.addClass('template-customers-account-order-detail');
      } else if (isAddressesPage()) {
        // 如果是地址页面，不添加任何类名（取消 template-customers-account-index）
        // 不添加任何类名
      } else if (view) {
        // 如果有 view 参数，添加对应的 view 类名
        $template.addClass('template-customers-account-' + view);
      } else {
        // 如果没有 view 参数，添加 index 类名
        $template.addClass('template-customers-account-index');
      }
    }
  }

  const view = getQueryParam('view');
  const $indexBox = $('.account-content-index');
  const $ordersBox = $('.account-content-orders');
  const $profileBox = $('.account-content-profile');
  const $contactUsBox = $('.account-content-contact-us');
  
  // 初始检查 sidebar 显示状态
  toggleSidebarBasedOnView();
  
  // 初始添加 view 类名
  addViewClassToTemplate();
  
  if (view) {
    // 针对 view 存在时处理导航选中态
    // 先移除所有 .account-nav-url 的 is-active
    $('.account-nav-url').removeClass('is-active');
    // 先隐藏所有内容区
    $indexBox.removeClass('active-box');
    $ordersBox.removeClass('active-box');
    $profileBox.removeClass('active-box');
    $contactUsBox.removeClass('active-box');
    
    if (view === 'orders') {
      // 对于 orders，给 my orders 那个加 is-active
      $('.account-nav-url.account-nav-url-orders, .account-nav-url[href$="view=orders"]').addClass('is-active');
      // 切换内容区
      $ordersBox.addClass('active-box');
    } else if (view === 'formbuilder_edit') {
      // 对于 profile，给 my profile 那个加 is-active
      $('.account-nav-url.account-nav-url-profile, .account-nav-url[href$="view=formbuilder_edit"]').addClass('is-active');
      // 切换内容区
      $profileBox.addClass('active-box');
    } else if (view === 'contact_us') {
      // 对于 contact_us，给 contact us 那个加 is-active
      $('.account-nav-url.account-nav-url-contact-us, .account-nav-url[href$="view=contact_us"]').addClass('is-active');
      // 切换内容区
      $contactUsBox.addClass('active-box');
    }
    // 可以根据需要扩展其它 view 的选中逻辑
  }else{
    $indexBox.addClass('active-box');
    $ordersBox.removeClass('active-box');
    $profileBox.removeClass('active-box');
    $contactUsBox.removeClass('active-box');
  }
  
  // 监听窗口大小变化
  $(window).on('resize', function() {
    toggleSidebarBasedOnView();
  });
  
  // 监听 URL 变化（当页面通过链接跳转时）
  // 由于现在是正常跳转，页面会刷新，所以这个监听主要用于 popstate（浏览器前进/后退）
  window.addEventListener('popstate', function() {
    toggleSidebarBasedOnView();
    addViewClassToTemplate();
  });
  
  // 页面加载完成后再次检查（确保 DOM 完全加载）
  $(document).ready(function() {
    addViewClassToTemplate();
  });
});

$(".account-nav-item").on('click', function(e) {
  // 如果是链接，不阻止默认行为，让链接正常跳转
  const $link = $(this).find('a[href]');
  if ($link.length && $link.attr('href') !== 'javascript:void(0);' && !$link.attr('href').startsWith('#')) {
    return; // 让链接正常跳转
  }
  
  e.preventDefault();
  const target = $(this).data("target");
  const filter = $(this).data("filter"); // 支持从导航项传递 filter
  if (target) {
    activateAccountTab(target, filter);
  }
});

// 动态加载订单筛选功能
$(() => {
  const $tabs = $('.account-filter-tab');
  const $ordersContainer = $('.account-orders-list-container');
  let isLoading = false;

  // 初始化 tab 状态 - 确保默认选中 "All Orders"
  const initTabs = () => {
    // 确保订单页面是可见的
    const $ordersBox = $('.account-content-orders');
    if (!$ordersBox.length || !$ordersBox.hasClass('active-box')) {
      return; // 如果订单页面不可见，不初始化
    }

    // 检查 URL 参数
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    
    let $targetTab;
    
    // 如果没有 URL 参数或参数为 'all'，确保 "All Orders" 是激活的
    if (!filterParam || filterParam === 'all') {
      $tabs.removeClass('is-active');
      $targetTab = $tabs.filter('[data-filter="all"]');
      $targetTab.addClass('is-active');
    } else {
      // 根据 URL 参数激活对应的标签
      $targetTab = $tabs.filter(`[data-filter="${filterParam}"]`);
      if ($targetTab.length) {
        $tabs.removeClass('is-active');
        $targetTab.addClass('is-active');
      } else {
        // 如果找不到对应的标签，默认激活 "All Orders"
        $tabs.removeClass('is-active');
        $targetTab = $tabs.filter('[data-filter="all"]');
        $targetTab.addClass('is-active');
      }
    }
  };
  
  // 监听订单页面显示事件
  const checkAndInitTabs = () => {
    const $ordersBox = $('.account-content-orders');
    if ($ordersBox.length && $ordersBox.hasClass('active-box')) {
      // 确保标签存在
      if ($tabs.length) {
        initTabs();
      }
    }
  };
  
  // 使用 MutationObserver 监听页面切换
  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        const $target = $(mutation.target);
        if ($target.hasClass('account-content-orders') && $target.hasClass('active-box')) {
          setTimeout(checkAndInitTabs, 100);
        }
      }
    });
  });
  
  // 观察所有 account-cell-box 元素
  $('.account-cell-box').each(function() {
    observer.observe(this, {
      attributes: true,
      attributeFilter: ['class']
    });
  });
  
  // 页面加载完成后初始化
  $(document).ready(() => {
    // 延迟初始化，确保所有元素都已渲染
    setTimeout(() => {
      checkAndInitTabs();
    }, 100);
  });
  
  // 当订单页面显示时初始化（通过修改 activateAccountTab 函数）
  const originalActivateAccountTab = window.activateAccountTab || activateAccountTab;
  window.activateAccountTab = target => {
    originalActivateAccountTab(target);
    if (target === 'orders') {
      setTimeout(() => {
        checkAndInitTabs();
      }, 300);
    }
  };

  // 分页相关变量
  let currentPage = 1;
  const ordersPerPage = parseInt($('.account-orders-list').data('orders-per-page')) || 3;
  
  // 生成分页 HTML
  const generatePagination = (totalItems, currentPageNum, itemsPerPage) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) return '';
    
    let paginationHTML = '<div class="t4s-pagination-wrapper t4s-w-100"><nav class="t4s-pagination" role="navigation"><ul class="t4s-pagination__list list-unstyled" role="list">';
    
    // 箭头图标 SVG
    const arrowIcon = '<svg width="9" height="15" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 1L7.5 7L1.5 13" stroke="currentColor" stroke-width="2"/></svg>';
    
    // 上一页按钮
    if (currentPageNum > 1) {
      paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item pagination__item--prev pagination__item-arrow" data-page="${currentPageNum - 1}" aria-label="Previous page">${arrowIcon}</a></li>`;
    }
    
    // 页码按钮
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPageNum - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
    
    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }
    
    if (startPage > 1) {
      paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="1">1</a></li>`;
      if (startPage > 2) {
        paginationHTML += `<li><span class="t4s-pagination__item">...</span></li>`;
      }
    }
    
    for (let i = startPage; i <= endPage; i++) {
      if (i === currentPageNum) {
        paginationHTML += `<li><span class="t4s-pagination__item pagination__item--current" aria-current="page">${i}</span></li>`;
      } else {
        paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="${i}">${i}</a></li>`;
      }
    }
    
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        paginationHTML += `<li><span class="t4s-pagination__item">...</span></li>`;
      }
      paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="${totalPages}">${totalPages}</a></li>`;
    }
    
    // 下一页按钮
    if (currentPageNum < totalPages) {
      paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item pagination__item--next pagination__item-arrow" data-page="${currentPageNum + 1}" aria-label="Next page">${arrowIcon}</a></li>`;
    }
    
    paginationHTML += '</ul></nav></div>';
    return paginationHTML;
  };
  
  // 显示指定页的订单
  const showPage = (pageNum, filter = 'all') => {
    const $orderCards = $('#account-orders-list-container .account-order-card');
    let $visibleCards;
    
    if (filter === 'all') {
      // all 显示所有订单
      $visibleCards = $orderCards;
    } else {
      // 筛选：订单的 data-status 属性可能包含多个状态（用空格分隔）
      // 只要订单的状态中包含目标筛选状态，就显示
      $visibleCards = $orderCards.filter(function() {
        const statuses = $(this).attr('data-status') || '';
        const statusArray = statuses.split(/\s+/);
        return statusArray.indexOf(filter) !== -1;
      });
    }
    
    const totalItems = $visibleCards.length;
    
    // 先隐藏所有订单
    $orderCards.hide();
    
    // 判断是否需要分页：如果订单数超过每页数量，则分页
    if (totalItems > ordersPerPage) {
      // 需要分页
      const totalPages = Math.ceil(totalItems / ordersPerPage);
      currentPage = Math.min(Math.max(1, pageNum), totalPages || 1);
      
      // 显示当前页的订单
      const startIndex = (currentPage - 1) * ordersPerPage;
      const endIndex = startIndex + ordersPerPage;
      
      // 将 jQuery 对象转换为数组，然后使用 slice
      const visibleCardsArray = $visibleCards.toArray();
      const cardsToShow = visibleCardsArray.slice(startIndex, endIndex);
      
      // 显示当前页的订单
      if (cardsToShow.length > 0) {
        $(cardsToShow).show();
      }
      
      // 显示分页
      const $pagination = $('.account-orders-pagination');
      $pagination.html(generatePagination(totalItems, currentPage, ordersPerPage)).show();
    } else {
      // 不需要分页，显示所有订单
      if (totalItems > 0 && $visibleCards.length > 0) {
        $visibleCards.show();
      }
      
      // 隐藏分页
      const $pagination = $('.account-orders-pagination');
      $pagination.hide();
    }
    
    return totalItems;
  };
  
  // 筛选订单显示/隐藏
  const filterOrders = filter => {
    const $orderCards = $('#account-orders-list-container .account-order-card');
    const $ordersListContainer = $('.account-orders-content .account-orders-list-container');
    const $emptyState = $('.account-orders-content .account-empty-state');
    
    // 先判断该状态下的订单数量（只判断容器内的订单）
    let $visibleCards;
    if (filter === 'all') {
      $visibleCards = $orderCards;
    } else {
      $visibleCards = $orderCards.filter(function() {
        const statuses = $(this).attr('data-status') || '';
        const statusArray = statuses.split(/\s+/);
        return statusArray.indexOf(filter) !== -1;
      });
    }
    
    const orderCount = $visibleCards.length;
    console.log(orderCount,"orderCount");
    // 重置到第一页
    currentPage = 1;
    
    // 显示指定筛选条件的订单并分页（如果超过3个则分页，否则显示全部）
    const visibleCount = showPage(1, filter);
    
    // 根据订单数量显示/隐藏容器和空状态
    if (visibleCount === 0) {
      // 没有订单：隐藏订单列表容器，显示空状态
      $ordersListContainer.addClass('hidden hide');
      $emptyState.removeClass('hidden hide');
      $('.account-orders-pagination').hide();
    } else {
      // 有订单：显示订单列表容器，隐藏空状态
      $ordersListContainer.removeClass('hidden hide');
      $emptyState.addClass('hidden hide');
    }
  };
  
  // 保存到全局变量，供 activateAccountTab 使用
  globalFilterOrders = filterOrders;
  
  // 分页点击事件
  $(document).on('click', '.account-orders-pagination a[data-page]', function(e) {
    e.preventDefault();
    const pageNum = parseInt($(this).data('page'));
    const activeFilter = $('.account-filter-tab.is-active').data('filter') || 'all';
    showPage(pageNum, activeFilter);
    // 滚动到订单列表顶部
    $('html, body').animate({
      scrollTop: $('.account-orders-list').offset().top - 100
    }, 300);
  });

  // 添加加载动画样式
  if (!$('#account-loading-style').length) {
    $('head').append('<style id="account-loading-style">@keyframes spin { to { transform: rotate(360deg); } }</style>');
  }

  // 点击筛选标签 - 显示/隐藏订单
  $tabs.on('click', function(e) {
    e.preventDefault();
    const $tab = $(this);
    const filter = $tab.data('filter');
    if ($tab.hasClass('is-active')) return;
    
    // 更新 tab 状态
    $tabs.removeClass('is-active');
    $tab.addClass('is-active');
    
    // 确保订单页面是激活的
    const $ordersBox = $('.account-content-orders');
    if (!$ordersBox.hasClass('active-box')) {
      activateAccountTab('orders', filter);
    } else {
      // 如果订单页面已经激活，只应用筛选
      filterOrders(filter);
    }
  });
  
  // 初始化：根据 URL 参数或默认状态筛选订单
  const initFilter = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter') || 'all';
    const pageParam = parseInt(urlParams.get('page')) || 1;
    const $targetTab = $tabs.filter(`[data-filter="${filterParam}"]`);
    
    if ($targetTab.length) {
      $tabs.removeClass('is-active');
      $targetTab.addClass('is-active');
    }
    
    // 应用筛选和分页（包括 all 状态）
    filterOrders(filterParam);
    if (pageParam > 1) {
      showPage(pageParam, filterParam);
    }
  };
  
  // 页面加载完成后初始化筛选和分页
  initFilter();
});



$(document).on('click', '.account-order-add-to-cart-btn', function(e) {
  e.preventDefault();
  
  const $button = $(this);
  const variantListStr = $button.data('variant-list');
  
  if (!variantListStr) {
    console.error('No variant list found');
    return;
  }
  
  // 解析 variant ID 列表（用分号分隔）
  const variantList = variantListStr.split(';').filter(id => id.trim() !== '');
  
  if (variantList.length === 0) {
    console.error('Empty variant list');
    return;
  }
  
  // 如果只有一个 variant，直接使用 data-action-atc
  if (variantList.length === 1) {
    // 支持订单列表页面和订单详情页面
    const $container = $button.closest('.account-order-card, .account-order-detail-wrapper');
    const $atcButton = $container.find('.hidden [data-action-atc], .hide [data-action-atc]').first();
    if ($atcButton.length) {
      $atcButton.attr('data-variant-id', variantList[0]);
      $atcButton.trigger('click');
    } else {
      // 如果没找到隐藏的按钮，直接添加到购物车
      fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: [{
            id: parseInt(variantList[0]),
            quantity: 1
          }]
        })
      })
      .then(response => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error('Failed to add item to cart');
        }
      })
      .then(data => {
        // 设置加购成功标志，触发 mini-cart 打开
        if (typeof T4SThemeSP !== 'undefined') {
          T4SThemeSP.isATCSuccess = true;
        }
        // 触发加购成功事件
        $(document).trigger('add:cart:success');
        // 更新购物车内容（这会触发 mini-cart 打开）
        if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Cart && typeof T4SThemeSP.Cart.getToFetch === 'function') {
          T4SThemeSP.Cart.getToFetch();
        } else {
          // 如果 Cart.getToFetch 不可用，手动触发购物车更新
          $(document).trigger('cart:updated');
        }
      })
      .catch(error => {
        console.error('Error adding item to cart:', error);
        alert('Error adding item to cart. Please try again.');
      });
    }
    return;
  }
  
  // 获取第一个 variant（最后加购）
  const firstVariant = variantList[0];
  // 获取除了第一个之外的所有 variant
  const restVariants = variantList.slice(1);
  
  // 显示加载状态
  $button.addClass('is--loading').prop('disabled', true);
  const $spinner = $button.find('.t4s-loading__spinner');
  const $buttonText = $button.find('.new-button-text');
  if ($spinner.length) $spinner.removeAttr('hidden');
  if ($buttonText.length) $buttonText.hide();
  
  // 准备批量加购数据
  const formData = {
    items: restVariants.map(function(variantId) {
      return {
        id: parseInt(variantId),
        quantity: 1
      };
    })
  };
  
  // 先加购除了第一个之外的所有 variant
  fetch('/cart/add.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to add items to cart');
    }
    return response.json();
  })
  .then(data => {
    console.log('Items added to cart:', data);
    
    // 找到最近的 data-action-atc 按钮（支持订单列表和订单详情页面）
    const $container = $button.closest('.account-order-card, .account-order-detail-wrapper');
    let $atcButton = $container.find('.hidden [data-action-atc], .hide [data-action-atc]').first();
    
    // 如果没找到，尝试查找所有 data-action-atc 按钮
    if (!$atcButton.length) {
      $atcButton = $container.find('[data-action-atc]').first();
    }
    
    if ($atcButton.length) {
      // 设置第一个 variant ID
      $atcButton.attr('data-variant-id', firstVariant);
      
      // 确保按钮可用
      $atcButton.removeAttr('disabled').removeAttr('aria-disabled');
      
      // 触发点击事件
      setTimeout(() => {
        $atcButton.trigger('click');
      }, 100);
    } else {
      // 如果没找到按钮，直接添加到购物车
      fetch('/cart/add.js', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: [{
            id: parseInt(firstVariant),
            quantity: 1
          }]
        })
      })
      .then(response => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error('Failed to add last item to cart');
        }
      })
      .then(data => {
        // 设置加购成功标志，触发 mini-cart 打开
        if (typeof T4SThemeSP !== 'undefined') {
          T4SThemeSP.isATCSuccess = true;
        }
        // 触发加购成功事件
        $(document).trigger('add:cart:success');
        // 更新购物车内容（这会触发 mini-cart 打开）
        if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Cart && typeof T4SThemeSP.Cart.getToFetch === 'function') {
          T4SThemeSP.Cart.getToFetch();
        } else {
          // 如果 Cart.getToFetch 不可用，手动触发购物车更新
          $(document).trigger('cart:updated');
        }
      })
      .catch(error => {
        console.error('Error adding last item to cart:', error);
      // 恢复按钮状态
      $button.removeClass('is--loading').prop('disabled', false);
      if ($spinner.length) $spinner.attr('hidden', 'hidden');
      if ($buttonText.length) $buttonText.show();
      });
    }
  })
  .catch((error) => {
    console.error('Error adding items to cart:', error);
    alert('Error adding items to cart. Please try again.');
    // 恢复按钮状态
    $button.removeClass('is--loading').prop('disabled', false);
    if ($spinner.length) $spinner.attr('hidden', 'hidden');
    if ($buttonText.length) $buttonText.show();
  });
});

// Listen for cart update to remove loading state
$(document).on('cart:updated', function() {
  $('.account-order-add-to-cart-btn').removeClass('is--loading').prop('disabled', false);
  $('.account-order-add-to-cart-btn .t4s-loading__spinner').attr('hidden', 'hidden');
  $('.account-order-add-to-cart-btn .new-button-text').show();
});
 
// Address Management Functions
$(document).ready(function() {
  // Add New Address Button Click Handler - Open Drawer or Show Inline
  $(document).on('click', '.account-view-all-add-address', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const $drawer = $('#AddAddress');
    
    if (!$drawer.length) {
      console.error('Add address drawer not found');
      return;
    }

    const windowWidth = $(window).width();
    
    // 如果屏幕宽度 <= 1024px，显示为页面内容而不是弹窗
    if (windowWidth <= 1024) {
      // 先关闭所有其他 drawer
      $('[data-address-drawer]').removeClass('account-address-inline-form show').addClass('t4s-drawer').hide();
      
      // 隐藏整个 account-content，显示表单
      $('.account-content').hide();
      
      // 隐藏返回按钮，显示 return-address-btn
      $('.return-back-box').hide();
      const $returnBtn = $('.return-address-btn');
      $returnBtn.css('display', 'block').show();
      
      // 确保事件绑定（如果按钮是新显示的）
      $returnBtn.off('click.returnAddress').on('click.returnAddress', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('return-address-btn clicked from show');
        
        // 关闭所有地址 drawer 和 inline form
        $('[data-address-drawer]').each(function() {
          const $drawer = $(this);
          const drawerId = $drawer.attr('id');
          let addressId = '';
          
          if (drawerId && drawerId.startsWith('EditAddress_')) {
            addressId = drawerId.replace('EditAddress_', '');
            const $originalCard = $('.account-address-card[data-address-id="' + addressId + '"]');
            if ($originalCard.length) {
              if (!$drawer.closest('.account-address-card[data-address-id="' + addressId + '"]').length) {
                $drawer.detach().appendTo($originalCard);
              }
            }
          }
          
          // 确保完全隐藏表单
          $drawer.removeClass('account-address-inline-form show').addClass('t4s-drawer t4s-drawer__right');
          $drawer.css({
            'display': 'none',
            'position': '',
            'visibility': '',
            'opacity': '',
            'width': '',
            'max-width': '',
            'margin': '',
            'border-radius': '',
            'height': ''
          });
          $drawer.hide();
        });
        
        // 确保所有 inline form 都被隐藏
        $('.account-address-inline-form').removeClass('account-address-inline-form show').hide();
        
        // 显示列表
        $('.account-content').show();
        
        // 显示返回按钮，隐藏 return-address-btn
        $('.return-back-box').show();
        $('.return-address-btn').hide();
        
        const $addressesContainer = $('.account-content-addresses');
        if ($addressesContainer.length && $addressesContainer.offset()) {
          $('html, body').animate({
            scrollTop: $addressesContainer.offset().top - 20
          }, 300);
        }
      });
      
      // 移除 drawer 类，添加 inline form 类
      $drawer.removeClass('t4s-drawer t4s-drawer__right');
      $drawer.addClass('account-address-inline-form show');
      $drawer.css({
        'display': 'block',
        'position': 'static',
        'visibility': 'visible',
        'opacity': '1',
        'width': '100%',
        'max-width': '100%',
        'margin': '0',
        'border-radius': '0',
        'height': 'auto'
      });
      $drawer.attr('aria-hidden', 'false');
      
      // 滚动到表单位置
      setTimeout(function() {
        if ($drawer.length && $drawer.is(':visible')) {
          const offset = $drawer.offset();
          if (offset) {
            $('html, body').animate({
              scrollTop: offset.top - 20
            }, 300);
          }
        }
      }, 150);
    } else {
      // 屏幕宽度 > 1024px，使用弹窗
      // Close all other drawers first
      $('[data-address-drawer]').attr('aria-hidden', 'true');
      
      // Use T4SThemeSP.Drawer.opend to open drawer (handles overlay automatically)
      if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Drawer && T4SThemeSP.Drawer.opend) {
        T4SThemeSP.Drawer.opend($drawer);
      } else {
        // Fallback: manually open drawer
        $drawer.attr('aria-hidden', 'false');
        $('.t4s-close-overlay').addClass('is--visible');
        $('body').addClass('t4s-lock-scroll is--opend-drawer');
      }
    }
    
    // Setup country/province selectors for new address form
    setupAddressCountrySelectors('New');
  });

  // Edit Address Button Click Handler - Open Drawer or Show Inline
  $(document).on('click', '.account-address-edit-btn', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const $button = $(this);
    const addressId = $button.data('address-id');
    
    if (!addressId) {
      console.error('Address ID not found');
      return;
    }
    
    const drawerId = `EditAddress_${addressId}`;
    const $drawer = $('#' + drawerId);
    
    if (!$drawer.length) {
      console.error('Address drawer not found:', drawerId);
      return;
    }

    const windowWidth = $(window).width();
    
    // 如果屏幕宽度 <= 1024px，显示为页面内容而不是弹窗
    if (windowWidth <= 1024) {
      // 先关闭所有其他 drawer
      $('[data-address-drawer]').removeClass('account-address-inline-form show').addClass('t4s-drawer').hide();
      
      // 隐藏整个 account-content，显示表单
      $('.account-content').hide();
      
      // 隐藏返回按钮，显示 return-address-btn
      $('.return-back-box').hide();
      const $returnBtn = $('.return-address-btn');
      $returnBtn.css('display', 'block').show();
      
      // 确保事件绑定（如果按钮是新显示的）
      $returnBtn.off('click.returnAddress').on('click.returnAddress', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('return-address-btn clicked from show');
        
        // 关闭所有地址 drawer 和 inline form
        $('[data-address-drawer]').each(function() {
          const $drawer = $(this);
          const drawerId = $drawer.attr('id');
          let addressId = '';
          
          if (drawerId && drawerId.startsWith('EditAddress_')) {
            addressId = drawerId.replace('EditAddress_', '');
            const $originalCard = $('.account-address-card[data-address-id="' + addressId + '"]');
            if ($originalCard.length) {
              if (!$drawer.closest('.account-address-card[data-address-id="' + addressId + '"]').length) {
                $drawer.detach().appendTo($originalCard);
              }
            }
          }
          
          // 确保完全隐藏表单
          $drawer.removeClass('account-address-inline-form show').addClass('t4s-drawer t4s-drawer__right');
          $drawer.css({
            'display': 'none',
            'position': '',
            'visibility': '',
            'opacity': '',
            'width': '',
            'max-width': '',
            'margin': '',
            'border-radius': '',
            'height': ''
          });
          $drawer.hide();
        });
        
        // 确保所有 inline form 都被隐藏
        $('.account-address-inline-form').removeClass('account-address-inline-form show').hide();
        
        // 显示列表
        $('.account-content').show();
        
        // 显示返回按钮，隐藏 return-address-btn
        $('.return-back-box').show();
        $('.return-address-btn').hide();
        
        const $addressesContainer = $('.account-content-addresses');
        if ($addressesContainer.length && $addressesContainer.offset()) {
          $('html, body').animate({
            scrollTop: $addressesContainer.offset().top - 20
          }, 300);
        }
      });
      
      // 如果 drawer 在地址卡片内部，需要移动到 account-content-addresses 容器内（与新建地址一致）
      const $addressesContainer = $('.account-content-addresses');
      if ($addressesContainer.length && $drawer.closest('.account-address-card').length) {
        // 将 drawer 移动到地址容器内（在 account-content 之后，与 AddAddress 同级）
        $drawer.detach().appendTo($addressesContainer);
      }
      
      // 移除 drawer 类，添加 inline form 类（与新建地址完全一致）
      $drawer.removeClass('t4s-drawer t4s-drawer__right');
      $drawer.addClass('account-address-inline-form show');
      $drawer.css({
        'display': 'block',
        'position': 'static',
        'visibility': 'visible',
        'opacity': '1',
        'width': '100%',
        'max-width': '100%',
        'margin': '0',
        'border-radius': '0',
        'height': 'auto'
      });
      $drawer.attr('aria-hidden', 'false');
      
      // 滚动到表单位置
      setTimeout(function() {
        if ($drawer.length && $drawer.is(':visible')) {
          const offset = $drawer.offset();
          if (offset) {
            $('html, body').animate({
              scrollTop: offset.top - 20
            }, 300);
          }
        }
      }, 150);
    } else {
      // 屏幕宽度 > 1024px，使用弹窗
      // Close all other drawers first
      $('[data-address-drawer]').attr('aria-hidden', 'true');
      
      // Use T4SThemeSP.Drawer.opend to open drawer (handles overlay automatically)
      if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Drawer && T4SThemeSP.Drawer.opend) {
        T4SThemeSP.Drawer.opend($drawer);
      } else {
        // Fallback: manually open drawer
        $drawer.attr('aria-hidden', 'false');
        $('.t4s-close-overlay').addClass('is--visible');
        $('body').addClass('t4s-lock-scroll is--opend-drawer');
      }
    }
    
    $button.attr('aria-expanded', 'true');
    
    // Setup country/province selectors
    setupAddressCountrySelectors(addressId);
  });

  // Close Drawer Handler
  $(document).on('click', '[data-address-drawer] [data-drawer-close]', function(e) {
    e.preventDefault();
    const $drawer = $(this).closest('[data-address-drawer]');
    const drawerId = $drawer.attr('id');
    let addressId = '';
    let $button = null;
    
    const windowWidth = $(window).width();
    
    if (drawerId === 'AddAddress') {
      // For add address drawer, reset the form
      const $form = $drawer.find('form');
      if ($form.length) {
        $form[0].reset();
      }
    } else {
      // For edit address drawer
      addressId = drawerId.replace('EditAddress_', '');
      $button = $(`#EditFormButton_${addressId}`);
    }
    
    // 如果屏幕宽度 <= 1024px，恢复为页面内容显示
    if (windowWidth <= 1024) {
      // 恢复 drawer 的原始位置（如果在地址卡片内，需要移回去）
      const $originalCard = $('.account-address-card[data-address-id="' + addressId + '"]');
      if ($originalCard.length && drawerId.startsWith('EditAddress_')) {
        // 如果 drawer 不在原始卡片内，移回去
        if (!$drawer.closest('.account-address-card[data-address-id="' + addressId + '"]').length) {
          $drawer.detach().appendTo($originalCard);
        }
      }
      
      $drawer.hide().removeClass('account-address-inline-form show').addClass('t4s-drawer t4s-drawer__right');
      $drawer.css({
        'display': '',
        'position': '',
        'visibility': '',
        'opacity': '',
        'width': '',
        'max-width': '',
        'margin': '',
        'border-radius': '',
        'height': ''
      });
      $('.account-content').show();
      
      // 显示返回按钮，隐藏 return-address-btn
      $('.return-back-box').show();
      $('.return-address-btn').hide();
      
      // 滚动回顶部
      $('html, body').animate({
        scrollTop: $('.account-content-addresses').offset().top - 20
      }, 300);
    } else {
      // 屏幕宽度 > 1024px，关闭弹窗
      // Use T4SThemeSP.Drawer.close to close drawer (handles overlay automatically)
      if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Drawer && T4SThemeSP.Drawer.close) {
        T4SThemeSP.Drawer.close(null, $drawer);
      } else {
        // Fallback: manually close drawer
        $drawer.attr('aria-hidden', 'true');
        $('.t4s-close-overlay').removeClass('is--visible');
        $('body').removeClass('t4s-lock-scroll is--opend-drawer');
      }
    }
    
    if ($button && $button.length) {
      $button.attr('aria-expanded', 'false');
    }
  });

  // Close drawer when clicking outside (handled by overlay click)
  // The overlay click is handled by T4SThemeSP.Drawer automatically

  // Delete Address Button Click Handler
  $(document).on('click', '.account-address-delete-btn', function(e) {
    e.preventDefault();
    const $button = $(this);
    const targetUrl = $button.data('target');
    const confirmMessage = $button.data('confirm-message') || 'Are you sure you want to delete this address?';

    if (confirm(confirmMessage)) {
      // Create a form and submit it
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = targetUrl;
      
      const methodInput = document.createElement('input');
      methodInput.type = 'hidden';
      methodInput.name = '_method';
      methodInput.value = 'delete';
      form.appendChild(methodInput);
      
      document.body.appendChild(form);
      form.submit();
    }
  });

  // Set Default Address Button Click Handler
  $(document).on('click', '.account-address-set-default-btn', function(e) {
    e.preventDefault();
    const $button = $(this);
    const addressId = $button.data('address-id');
    
    if (!addressId) {
      console.error('Address ID not found');
      return;
    }

    // Find the hidden form for setting default address
    const $card = $button.closest('.account-address-card');
    const $form = $card.find('.account-address-set-default-form');
    
    if (!$form.length) {
      console.error('Set default form not found for address:', addressId);
      return;
    }

    // Ensure the default checkbox is checked
    const $defaultInput = $form.find('input[name="address[default]"]');
    if ($defaultInput.length) {
      $defaultInput.val('1');
    } else {
      // If checkbox doesn't exist, add it
      const defaultInput = $('<input>').attr({
        type: 'hidden',
        name: 'address[default]',
        value: '1'
      });
      $form.append(defaultInput);
    }

    // Show loading state
    $button.prop('disabled', true);
    const originalHTML = $button.html();
    $button.html('<span class="account-address-set-default-text">Setting...</span>');

    // Submit the form
    $form.submit();
  });

  // Setup Country/Province Selectors
  function setupAddressCountrySelectors(formId) {
    // Handle both edit address (formId is address ID) and new address (formId is 'New')
    const countryId = formId === 'New' ? 'AddressCountryNew' : `AddressCountry_${formId}`;
    const provinceId = formId === 'New' ? 'AddressProvinceNew' : `AddressProvince_${formId}`;
    const provinceContainerId = formId === 'New' ? 'AddressProvinceContainerNew' : `AddressProvinceContainer_${formId}`;
    
    const countrySelect = document.getElementById(countryId);
    const provinceSelect = document.getElementById(provinceId);
    const provinceContainer = document.getElementById(provinceContainerId);

    if (!countrySelect || !provinceSelect || !provinceContainer) return;

    // Initialize Shopify country/province selector
    if (typeof Shopify !== 'undefined' && Shopify.CountryProvinceSelector) {
      new Shopify.CountryProvinceSelector(countryId, provinceId, {
        hideElement: provinceContainer
      });
    }
  }

  // Initialize country/province selectors for all address forms on page load
  $('[data-address-drawer]').each(function() {
    const drawerId = $(this).attr('id');
    if (drawerId) {
      if (drawerId === 'AddAddress') {
        setupAddressCountrySelectors('New');
      } else {
        const formId = drawerId.replace('EditAddress_', '');
        setupAddressCountrySelectors(formId);
      }
    }
  });

  // Close drawer after form submission
  $(document).on('submit', '[data-address-drawer] form', function() {
    const $drawer = $(this).closest('[data-address-drawer]');
    const drawerId = $drawer.attr('id');
    let $button = null;
    let addressId = '';
    
    if (drawerId !== 'AddAddress') {
      // For edit address drawer
      addressId = drawerId.replace('EditAddress_', '');
      $button = $(`#EditFormButton_${addressId}`);
    }
    
    const windowWidth = $(window).width();
    
    // Drawer will close after page reload, but we can set aria-hidden for better UX
    setTimeout(function() {
      if (windowWidth <= 1024) {
        // 1024px 以下，恢复列表显示
        // 如果是编辑地址的 drawer，需要移回原始位置
        if (drawerId && drawerId.startsWith('EditAddress_') && addressId) {
          const $originalCard = $('.account-address-card[data-address-id="' + addressId + '"]');
          if ($originalCard.length) {
            // 如果 drawer 不在原始卡片内，移回去
            if (!$drawer.closest('.account-address-card[data-address-id="' + addressId + '"]').length) {
              $drawer.detach().appendTo($originalCard);
            }
          }
        }
        
        $drawer.hide().removeClass('account-address-inline-form show').addClass('t4s-drawer t4s-drawer__right');
        $drawer.css({
          'display': '',
          'position': '',
          'visibility': '',
          'opacity': '',
          'width': '',
          'max-width': '',
          'margin': '',
          'border-radius': '',
          'height': ''
        });
        $('.account-content').show();
        
        // 显示返回按钮，隐藏 return-address-btn
        $('.return-back-box').show();
        $('.return-address-btn').hide();
      } else {
        // 1024px 以上，关闭弹窗
        if (typeof T4SThemeSP !== 'undefined' && T4SThemeSP.Drawer && T4SThemeSP.Drawer.close) {
          T4SThemeSP.Drawer.close(null, $drawer);
        } else {
          $drawer.attr('aria-hidden', 'true');
          $('.t4s-close-overlay').removeClass('is--visible');
          $('body').removeClass('t4s-lock-scroll is--opend-drawer');
        }
      }
      if ($button && $button.length) {
        $button.attr('aria-expanded', 'false');
      }
    }, 100);
  });
  
  // Return Address Button Click Handler - Hide form and show list
  $(document).on('click', '.return-address-btn, .return-address-btn *', function(e) {
    e.preventDefault();
    e.stopPropagation();
    console.log('return-address-btn clicked', e.target);
    
    // 如果点击的是子元素，找到父按钮
    const $btn = $(this).closest('.return-address-btn');
    if (!$btn.length) return;
    
    const windowWidth = $(window).width();
    
    // 只在 1024px 以下处理
    if (windowWidth <= 1024) {
      // 关闭所有地址 drawer 和 inline form
      $('[data-address-drawer]').each(function() {
        const $drawer = $(this);
        const drawerId = $drawer.attr('id');
        let addressId = '';
        
        // 如果是编辑地址的 drawer，需要移回原始位置
        if (drawerId && drawerId.startsWith('EditAddress_')) {
          addressId = drawerId.replace('EditAddress_', '');
          const $originalCard = $('.account-address-card[data-address-id="' + addressId + '"]');
          if ($originalCard.length) {
            // 如果 drawer 不在原始卡片内，移回去
            if (!$drawer.closest('.account-address-card[data-address-id="' + addressId + '"]').length) {
              $drawer.detach().appendTo($originalCard);
            }
          }
        }
        
        // 确保完全隐藏表单
        $drawer.removeClass('account-address-inline-form show').addClass('t4s-drawer t4s-drawer__right');
        $drawer.css({
          'display': 'none',
          'position': '',
          'visibility': '',
          'opacity': '',
          'width': '',
          'max-width': '',
          'margin': '',
          'border-radius': '',
          'height': ''
        });
        $drawer.hide();
      });
      
      // 确保所有 inline form 都被隐藏
      $('.account-address-inline-form').removeClass('account-address-inline-form show').hide();
      
      // 显示列表，隐藏表单
      $('.account-content').show();
      
      // 显示返回按钮，隐藏 return-address-btn
      $('.return-back-box').show();
      $('.return-address-btn').hide();
      
      // 滚动回顶部
      const $addressesContainer = $('.account-content-addresses');
      if ($addressesContainer.length && $addressesContainer.offset()) {
        $('html, body').animate({
          scrollTop: $addressesContainer.offset().top - 20
        }, 300);
      }
    }
  });

  // 监听窗口大小变化，切换显示模式
  $(window).on('resize', function() {
    const windowWidth = $(window).width();
    const $inlineForms = $('.account-address-inline-form');
    
    if (windowWidth > 1024 && $inlineForms.length) {
      // 如果窗口变大，恢复为弹窗模式
      $inlineForms.each(function() {
        const $drawer = $(this);
        if ($drawer.is(':visible')) {
          $drawer.hide().removeClass('account-address-inline-form show').addClass('t4s-drawer');
          $('.account-content').show();
          
          // 显示返回按钮，隐藏 return-address-btn
          $('.return-back-box').show();
          $('.return-address-btn').hide();
        }
      });
    }
  });

  // Address Pagination Functionality
  $(document).ready(function() {
    const addressesPerPage = parseInt($('.account-addresses-list').data('addresses-per-page')) || 6;
    let currentAddressPage = 1;

    // Generate pagination HTML for addresses
    const generateAddressPagination = (totalItems, currentPageNum, itemsPerPage) => {
      const totalPages = Math.ceil(totalItems / itemsPerPage);
      if (totalPages <= 1) return '';
      
      let paginationHTML = '<div class="t4s-pagination-wrapper t4s-w-100"><nav class="t4s-pagination" role="navigation"><ul class="t4s-pagination__list list-unstyled" role="list">';
      
      // Arrow icon SVG
      const arrowIcon = '<svg width="9" height="15" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 1L7.5 7L1.5 13" stroke="currentColor" stroke-width="2"/></svg>';
      
      // Previous page button
      if (currentPageNum > 1) {
        paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item pagination__item--prev pagination__item-arrow" data-page="${currentPageNum - 1}" aria-label="Previous page">${arrowIcon}</a></li>`;
      }
      
      // Page number buttons
      const maxPagesToShow = 5;
      let startPage = Math.max(1, currentPageNum - Math.floor(maxPagesToShow / 2));
      let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
      
      if (endPage - startPage < maxPagesToShow - 1) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }
      
      if (startPage > 1) {
        paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="1">1</a></li>`;
        if (startPage > 2) {
          paginationHTML += `<li><span class="t4s-pagination__item">...</span></li>`;
        }
      }
      
      for (let i = startPage; i <= endPage; i++) {
        if (i === currentPageNum) {
          paginationHTML += `<li><span class="t4s-pagination__item pagination__item--current" aria-current="page">${i}</span></li>`;
        } else {
          paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="${i}">${i}</a></li>`;
        }
      }
      
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          paginationHTML += `<li><span class="t4s-pagination__item">...</span></li>`;
        }
        paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item link" data-page="${totalPages}">${totalPages}</a></li>`;
      }
      
      // Next page button
      if (currentPageNum < totalPages) {
        paginationHTML += `<li><a href="javascript:void(0);" class="t4s-pagination__item pagination__item--next pagination__item-arrow" data-page="${currentPageNum + 1}" aria-label="Next page">${arrowIcon}</a></li>`;
      }
      
      paginationHTML += '</ul></nav></div>';
      return paginationHTML;
    };

    // Show specified page of addresses
    const showAddressPage = (pageNum) => {
      const $addressCards = $('#account-addresses-list-container .account-address-card');
      const totalItems = $addressCards.length;
      
      // Hide all addresses first
      $addressCards.hide();
      
      // Check if pagination is needed: if addresses exceed per page count, paginate
      if (totalItems > addressesPerPage) {
        // Pagination needed
        const totalPages = Math.ceil(totalItems / addressesPerPage);
        currentAddressPage = Math.min(Math.max(1, pageNum), totalPages || 1);
        
        // Show current page addresses
        const startIndex = (currentAddressPage - 1) * addressesPerPage;
        const endIndex = startIndex + addressesPerPage;
        
        // Convert jQuery object to array, then use slice
        const addressCardsArray = $addressCards.toArray();
        const cardsToShow = addressCardsArray.slice(startIndex, endIndex);
        
        // Show current page addresses
        if (cardsToShow.length > 0) {
          $(cardsToShow).show();
        }
        
        // Show pagination
        const $pagination = $('.account-addresses-pagination');
        $pagination.html(generateAddressPagination(totalItems, currentAddressPage, addressesPerPage)).show();
      } else {
        // No pagination needed, show all addresses
        if (totalItems > 0 && $addressCards.length > 0) {
          $addressCards.show();
        }
        
        // Hide pagination
        const $pagination = $('.account-addresses-pagination');
        $pagination.hide();
      }
      
      return totalItems;
    };

    // Initialize: show first page
    showAddressPage(1);

    // Handle pagination clicks
    $(document).on('click', '.account-addresses-pagination .t4s-pagination__item[data-page]', function(e) {
      e.preventDefault();
      const pageNum = parseInt($(this).data('page'));
      if (pageNum && pageNum !== currentAddressPage) {
        showAddressPage(pageNum);
        // Scroll to top of address list
        const $container = $('#account-addresses-list-container');
        if ($container.length) {
          $('html, body').animate({
            scrollTop: $container.offset().top - 100
          }, 300);
        }
      }
    });
  });

  // Initialize Flatpickr for Date of Birth field in Profile Form
  let flatpickrInitialized = false;
  
  function initFlatpickr() {
    // Check if already initialized
    if (flatpickrInitialized) {
      return;
    }

    // Find the input field
    const dateInput = document.querySelector('input[name="text-1"]');
    if (!dateInput) {
      console.log('[Flatpickr] Input field not found');
      return false;
    }

    // Check if flatpickr is already attached
    if (dateInput._flatpickr) {
      flatpickrInitialized = true;
      console.log('[Flatpickr] Already initialized');
      return true;
    }

    // Check if flatpickr library is loaded
    if (typeof flatpickr === 'undefined') {
      console.log('[Flatpickr] Library not loaded yet');
      return false;
    }

    // Initialize flatpickr
    try {
      flatpickr(dateInput, {
        dateFormat: 'Y-m-d',
        maxDate: 'today',
        allowInput: true,
        clickOpens: true,
        openOnFocus: true,
        placeholder: 'Select date',
      // 移动端也显示日期表单
      // 修正: flatpickr 默认样式会被 hidden 覆盖，移动端需要强制显示日期选择器
      onOpen: function(selectedDates, dateStr, instance) {
        // 强制显示 flatpickr 弹窗，即使在移动端
        const fpCalendar = instance.calendarContainer;
        if (fpCalendar) {
          fpCalendar.style.display = 'block';
          fpCalendar.style.opacity = '1';
          fpCalendar.style.visibility = 'visible';
        }
      },
      });
      
      flatpickrInitialized = true;
      console.log('[Flatpickr] Initialized successfully for input[name="text-1"]');
      return true;
    } catch (error) {
      console.error('[Flatpickr] Initialization error:', error);
      return false;
    }
  }

  // Wait for page to fully load, then delay 2 seconds before initializing
  window.addEventListener('load', function() {
    console.log('[Flatpickr] Page loaded, waiting 2 seconds...');
    setTimeout(function() {
      console.log('[Flatpickr] Starting initialization after 2 second delay');
      
      // Function to wait for flatpickr library and then initialize
      function waitForLibraryAndInit() {
        let libCheckCount = 0;
        const maxLibChecks = 50; // 5 seconds max wait
        
        const libCheckInterval = setInterval(function() {
          libCheckCount++;
          
          // Check if library is loaded
          if (typeof flatpickr !== 'undefined') {
            clearInterval(libCheckInterval);
            console.log('[Flatpickr] Library loaded, initializing...');
            
            // Check if profile page is active
            const $profileBox = $('.account-content-profile');
            if ($profileBox.length && $profileBox.hasClass('active-box')) {
              initFlatpickr();
            } else {
              // If not active, set up observer and check periodically
              const observer = new MutationObserver(function(mutations) {
                if (flatpickrInitialized) {
                  return;
                }
                
                const dateInput = document.querySelector('input[name="text-1"]');
                if (dateInput && typeof flatpickr !== 'undefined') {
                  const $profileBox = $('.account-content-profile');
                  if ($profileBox.length && $profileBox.hasClass('active-box')) {
                    setTimeout(function() {
                      initFlatpickr();
                    }, 300);
                  }
                }
              });

              // Start observing
              const profileFormWrapper = document.querySelector('.account-profile-form-wrapper');
              if (profileFormWrapper) {
                observer.observe(profileFormWrapper, {
                  childList: true,
                  subtree: true
                });
              }

              observer.observe(document.body, {
                childList: true,
                subtree: true
              });

              // Periodic check every 2 seconds
              setInterval(function() {
                if (!flatpickrInitialized) {
                  const $profileBox = $('.account-content-profile');
                  if ($profileBox.length && $profileBox.hasClass('active-box')) {
                    initFlatpickr();
                  }
                }
              }, 2000);
            }

            // Check when profile page becomes active
            $(document).on('click', '.account-nav-url-profile', function() {
              setTimeout(function() {
                if (!flatpickrInitialized) {
                  initFlatpickr();
                }
              }, 1000);
            });
          } else if (libCheckCount >= maxLibChecks) {
            clearInterval(libCheckInterval);
            console.error('[Flatpickr] Library failed to load after 5 seconds');
          } else {
            console.log('[Flatpickr] Waiting for library... (' + libCheckCount + '/' + maxLibChecks + ')');
          }
        }, 100); // Check every 100ms
      }
      
      // Start waiting for library
      waitForLibraryAndInit();
    }, 2000); // 2 second delay after page load
  });
});
 



document.addEventListener('DOMContentLoaded', function() {
  const btn = document.getElementById('chat-trigger');

  // Wait until the official Inbox button loads
  function waitForInboxButton(callback) {
    const interval = setInterval(() => {
      const inboxBtn = document.querySelector('inbox-online-store-chat');
      if (inboxBtn) {
        clearInterval(interval);
        callback(inboxBtn);
      }
    }, 500);
  }

  // Show guidance tooltip (English, pointer svg, less prominent style)
  function showGuideTooltip(targetEl) {
    if (document.getElementById('inbox-chat-guide-tooltip')) return;

    const rect = targetEl.getBoundingClientRect();

    // Figma-style tooltip: English, pointer (arrow) svg, muted color, softer style
    const tooltip = document.createElement('div');
    tooltip.id = 'inbox-chat-guide-tooltip';
    tooltip.className = 'inbox-chat-guide-tooltip-figma';

    tooltip.innerHTML = `
      <span class="tooltip-text">Chat with us</span>
     
      <span class="tooltip-pointer">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 4L18 18" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/><path d="M7 18h11V7" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/></svg>
      </span>
    `;

    // Positioning (right of button, vertical alignment, with responsive fallback)
    let left = rect.left + rect.width + 10;
    let top = rect.top + Math.max(0, rect.height / 2 - 20);

    // 悬浮在 btn左上角 (float at the top-left of btn)
    // 让tooltip出现在btn左上角略偏（比如向上10px，向左10px）
    left = rect.left - tooltip.offsetWidth - 100;
    top = rect.top - tooltip.offsetHeight - 50;

    // 避免超出视口左上角
    if (left < 8) left = 8;
    if (top < 8) top = 8;

    // Muted, less prominent style
    tooltip.style.position = 'fixed';
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    tooltip.style.padding = '8px 15px 8px 12px';
    tooltip.style.background = 'rgba(60, 55, 48, 0.92)';
    tooltip.style.color = '#fff';
    tooltip.style.borderRadius = '8px';
    tooltip.style.boxShadow = '0px 1px 7px rgba(60, 49, 28, 0.10)';
    tooltip.style.fontWeight = 500;
    tooltip.style.fontSize = '14px';
    tooltip.style.lineHeight = '1.2';
    tooltip.style.zIndex = 9999;
    tooltip.style.display = 'flex';
    tooltip.style.alignItems = 'center';
    tooltip.style.gap = '7px';
    tooltip.style.opacity = 1;
    tooltip.style.animation = 'tooltip-fade-in-move 0.3s cubic-bezier(.25,.93,.58,.96)';

    // Insert/add muted pointer/arrow styling (weaker color, smaller arrow)
    const style = document.createElement('style');
    style.id = 'tooltip-figma-arrow-anim-style';
    style.innerHTML = `
      .inbox-chat-guide-tooltip-figma .tooltip-text {
        font-size:14px; font-weight:500; letter-spacing: 0.04em;
      }
       .inbox-chat-guide-tooltip-figma  {
     white-space: nowrap;
       }
      .inbox-chat-guide-tooltip-figma .tooltip-pointer {
        margin-left:3px;
        display:inline-flex;
        align-items:center;
        animation: tooltip-pointer-move 0.8s infinite alternate-reverse;
        filter: drop-shadow(0px 1px 2px rgba(0,0,0,0.04));
      }
      @keyframes tooltip-fade-in-move {
        0% {opacity:0; transform:translateY(-9px) scale(.96);}
        80% {opacity:1;}
        100%{opacity:1; transform:translateY(0) scale(1);}
      }
      @keyframes tooltip-arrow-dynamic {
        from {transform:translateY(-2px);}
        to {transform:translateY(3px);}
      }
      @keyframes tooltip-pointer-move {
        0% { transform: rotate(-7deg);}
        100% { transform: rotate(10deg);}
      }
    `;
    if (!document.getElementById('tooltip-figma-arrow-anim-style')) {
      document.head.appendChild(style);
    }

    document.body.appendChild(tooltip);

    // Auto fade out after animation
    let fadeTimeout = setTimeout(() => {
      tooltip.style.transition = 'opacity .35s cubic-bezier(.53,.06,.44,.99)';
      tooltip.style.opacity = '0';
      setTimeout(() => {
        if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      }, 350);
    }, 3200);

    // Hide when user clicks/mousedown
    function onHideTooltip() {
      clearTimeout(fadeTimeout);
      if (tooltip.style.opacity !== '0') {
        tooltip.style.transition = 'opacity .19s cubic-bezier(.53,.06,.44,.99)';
        tooltip.style.opacity = '0';
        setTimeout(() => {
          if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
        }, 190);
      }
      targetEl.removeEventListener('click', onHideTooltip, true);
      targetEl.removeEventListener('mousedown', onHideTooltip, true);
    }
    targetEl.addEventListener('click', onHideTooltip, true);
    targetEl.addEventListener('mousedown', onHideTooltip, true);
  }

  waitForInboxButton(function(inboxBtn) {
    if (!btn) return;
    btn.addEventListener('click', function() {
      showGuideTooltip(inboxBtn);
    });
  });
});

