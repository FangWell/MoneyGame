// 初始金额（人民币7千5000亿元）
const INITIAL_MONEY = 750_000_000_000;

// 默认年利率（按照3%计算，转为秒利率）
const DEFAULT_INTEREST_RATE = 0.05;
let currentInterestRate = DEFAULT_INTEREST_RATE;
const SECONDS_IN_YEAR = 365 * 24 * 60 * 60;

// 计算秒利率
function getInterestRatePerSecond() {
  return currentInterestRate / SECONDS_IN_YEAR;
}

// 显示的金额（用于动画）
let displayMoney = {
  remaining: INITIAL_MONEY,
  spent: 0,
  interest: 0
};

// 应用状态
let state = {
  money: INITIAL_MONEY,
  spent: 0,
  items: {},
  interestPerSecond: 0,
  lastSaved: Date.now()
};

// 当前选中的类别
let currentCategory = 'all';

// DOM元素
const moneyRemainingElement = document.getElementById('money-remaining');
const moneySpentElement = document.getElementById('money-spent');
const interestRateElement = document.getElementById('interest-rate');
const itemsContainerElement = document.getElementById('items-container');
const itemsCountElement = document.getElementById('items-count');

// 格式化金额
function formatMoney(amount) {
  // 确保显示两位小数并进行零填充
  const formattedAmount = amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return '<span class="currency">¥</span><span class="money-value">' + formattedAmount + '</span>';
}

// 格式化金额为纯文本（用于通知）
function formatMoneyPlainText(amount) {
  return '¥' + amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// 计算当前的秒利息
function calculateInterestPerSecond() {
  return state.money * getInterestRatePerSecond();
}

// 数值平滑动画，使用缓动函数提高视觉体验
function animateValue(obj, prop, start, end, duration, skipAnimation = false) {
  // 如果要跳过动画或者重置过程中，直接设置最终值
  if (skipAnimation || window._skipAnimations) {
    obj[prop] = end;
    return;
  }
  
  const startTime = Date.now();
  const changeInValue = end - start;
  
  // 缓动函数，使动画更自然
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  
  // 存储每个动画的ID，以便可以在需要时取消
  let animationId;
  
  const animateStep = () => {
    // 如果设置了跳过动画标志，立即完成动画
    if (window._skipAnimations) {
      obj[prop] = end;
      return;
    }
    
    const currentTime = Date.now();
    const elapsedTime = currentTime - startTime;
    
    if (elapsedTime < duration) {
      // 使用缓动函数而非线性变化
      const progress = easeOutCubic(elapsedTime / duration);
      obj[prop] = start + (changeInValue * progress);
      animationId = requestAnimationFrame(animateStep);
    } else {
      obj[prop] = end;
    }
  };
  
  // 如果变化不大，直接设置值避免不必要的动画
  if (Math.abs(changeInValue) < 0.1) {
    obj[prop] = end;
  } else {
    animationId = requestAnimationFrame(animateStep);
  }
  
  // 返回动画ID，以便可以在需要时取消
  return animationId;
}

// 获取物品总数
function getTotalItemsCount() {
  return Object.values(state.items).reduce((sum, count) => sum + count, 0);
}

// 更新UI显示
function updateUI(forceFullUpdate = false) {
  // 更新金额显示动画
  animateValue(displayMoney, 'remaining', displayMoney.remaining, state.money, 500);
  animateValue(displayMoney, 'spent', displayMoney.spent, state.spent, 500);
  
  // 更新利息显示
  state.interestPerSecond = calculateInterestPerSecond();
  animateValue(displayMoney, 'interest', displayMoney.interest, state.interestPerSecond, 500);
  
  // 更新已购物品计数
  itemsCountElement.textContent = getTotalItemsCount();
  
  // 更新进度条
  const percentage = (state.spent / INITIAL_MONEY) * 100;
  document.getElementById('progress-bar').style.width = `${percentage}%`;
  
  // 根据百分比大小动态调整小数位数，但不使用科学计数法
  let formattedPercentage;
  if (percentage < 0.0001) {
    formattedPercentage = percentage.toFixed(8); // 非常小的值显示8位小数
  } else if (percentage < 0.001) {
    formattedPercentage = percentage.toFixed(6); // 极小值显示6位小数
  } else if (percentage < 0.01) {
    formattedPercentage = percentage.toFixed(5); // 小值显示5位小数
  } else if (percentage < 0.1) {
    formattedPercentage = percentage.toFixed(4); // 较小值显示4位小数
  } else if (percentage < 1) {
    formattedPercentage = percentage.toFixed(3); // 小于1%显示3位小数
  } else if (percentage < 10) {
    formattedPercentage = percentage.toFixed(2); // 较大值显示2位小数
  } else {
    formattedPercentage = percentage.toFixed(1); // 大值显示1位小数
  }
  
  // 确保不显示为0.00000000%（完全为0）的情况
  if (percentage > 0 && parseFloat(formattedPercentage) === 0) {
    document.getElementById('progress-percentage').textContent = '基本为0%';
  } else {
    document.getElementById('progress-percentage').textContent = `${formattedPercentage}%`;
  }
  
  // 实时更新显示的金额
  const updateDisplayValues = () => {
    // 使用HTML来分离货币符号和数值，以应用不同样式
    moneyRemainingElement.innerHTML = formatMoney(displayMoney.remaining);
    moneySpentElement.innerHTML = formatMoney(displayMoney.spent);
    
    // 利息格式化，与其他金额保持一致
    const interestValue = formatMoney(displayMoney.interest);
    interestRateElement.innerHTML = interestValue + '/秒 (' + (currentInterestRate * 100).toFixed(2) + '%/年)';
    
    if (Math.abs(displayMoney.remaining - state.money) > 0.01 || 
        Math.abs(displayMoney.spent - state.spent) > 0.01 || 
        Math.abs(displayMoney.interest - state.interestPerSecond) > 0.01) {
      // 保存动画帧ID，以便在需要时取消
      window._animationFrameId = requestAnimationFrame(updateDisplayValues);
    } else {
      // 动画完成后清除ID
      window._animationFrameId = null;
    }
  };
  
  // 如果有正在运行的动画，先取消它
  if (window._animationFrameId) {
    cancelAnimationFrame(window._animationFrameId);
  }
  
  // 启动新的动画序列
  window._animationFrameId = requestAnimationFrame(updateDisplayValues);
  
  // 商品按钮状态更新 - 在强制更新时始终更新，但在常规更新中只定期更新
  // 这样减少不必要的DOM更新，同时确保立即反馈（例如在点击加减按钮后）
  if (forceFullUpdate || !updateUI.lastFullUpdate || (Date.now() - updateUI.lastFullUpdate) > 2000) {
    updateUI.lastFullUpdate = Date.now();
    
    // 更新所有商品的按钮状态
    document.querySelectorAll('.item-card').forEach(card => {
      const itemId = parseInt(card.dataset.itemId);
      const item = products.find(p => p.id === itemId);
      
      // 获取减号按钮
      const minusBtn = card.querySelector('.minus-btn');
      // 获取加号按钮
      const plusBtn = card.querySelector('.plus-btn');
      // 获取数量显示
      const quantityElement = card.querySelector('.item-quantity');
      
      // 当前数量
      const quantity = state.items[itemId] || 0;
      
      // 更新卡片的数量属性用于样式
      card.dataset.quantity = quantity;
      quantityElement.textContent = quantity;
      
      // 更新减号按钮状态
      minusBtn.disabled = !state.items[itemId] || state.items[itemId] <= 0;
      
      // 更新加号按钮状态
      plusBtn.disabled = item.price > state.money;
    });
  }
}

// 设置分类
function setCategory(category) {
  currentCategory = category;
  
  // 更新按钮状态
  document.querySelectorAll('.category-btn').forEach(btn => {
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // 重新渲染产品
  renderProducts();
}

// 添加商品卡片动画效果
function animateItemCard(itemId, action) {
  const itemCard = document.querySelector(`.item-card[data-item-id="${itemId}"]`);
  if (!itemCard) return;
  
  // 添加动画类
  itemCard.classList.add(action === 'add' ? 'pulse-green' : 'pulse-red');
  
  // 动画结束后移除类
  setTimeout(() => {
    itemCard.classList.remove('pulse-green', 'pulse-red');
  }, 700);
}

// 创建一个浮动提示
function createFloatingNotification(text, x, y, color = '#333') {
  const notification = document.createElement('div');
  notification.innerText = text;
  notification.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    background-color: rgba(255,255,255,0.9);
    padding: 5px 10px;
    border-radius: 4px;
    font-weight: bold;
    color: ${color};
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    pointer-events: none;
    z-index: 1000;
    transition: opacity 1s ease, transform 1s ease;
  `;
  
  document.body.appendChild(notification);
  
  // 动画效果
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-30px)';
  }, 100);
  
  // 移除元素
  setTimeout(() => {
    document.body.removeChild(notification);
  }, 1100);
}

// 添加商品
function addItem(itemId, event) {
  const item = products.find(p => p.id === itemId);
  
  if (!item) return;
  if (item.price > state.money) return;
  
  // 增加商品数量
  state.items[itemId] = (state.items[itemId] || 0) + 1;
  
  // 更新金额
  state.money -= item.price;
  state.spent += item.price;
  
  // 立即更新当前卡片的数量显示（立即反馈）
  updateItemCardQuantity(itemId, state.items[itemId]);
  
  // 添加视觉反馈，确保使用纯文本格式
  if (event) {
    // 简化格式化，直接显示两位小数
    const formattedPrice = '¥' + item.price.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    createFloatingNotification(`-${formattedPrice}`, event.clientX, event.clientY, '#f44336');
  }
  
  // 动画效果
  animateItemCard(itemId, 'add');
  
  // 更新其他UI元素
  updateUI();
  saveGameState();
}

// 移除商品
function removeItem(itemId, event) {
  const item = products.find(p => p.id === itemId);
  
  if (!item) return;
  if (!state.items[itemId] || state.items[itemId] <= 0) return;
  
  // 减少商品数量
  state.items[itemId]--;
  
  // 更新金额
  state.money += item.price;
  state.spent -= item.price;
  
  // 立即更新当前卡片的数量显示（立即反馈）
  updateItemCardQuantity(itemId, state.items[itemId]);
  
  // 添加视觉反馈，确保使用纯文本格式
  if (event) {
    // 简化格式化，直接显示两位小数
    const formattedPrice = '¥' + item.price.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    createFloatingNotification(`+${formattedPrice}`, event.clientX, event.clientY, '#4caf50');
  }
  
  // 动画效果
  animateItemCard(itemId, 'remove');
  
  // 更新其他UI元素
  updateUI();
  saveGameState();
}

// 立即更新特定商品卡片的数量显示（用于立即反馈）
function updateItemCardQuantity(itemId, newQuantity) {
  // 查找对应的商品卡片
  const card = document.querySelector(`.item-card[data-item-id="${itemId}"]`);
  if (!card) return;
  
  // 获取商品信息用于按钮状态更新
  const item = products.find(p => p.id === itemId);
  if (!item) return;
  
  // 获取需要更新的元素
  const quantityElement = card.querySelector('.item-quantity');
  const minusBtn = card.querySelector('.minus-btn');
  const plusBtn = card.querySelector('.plus-btn');
  
  // 只有当数量实际变化时才添加动画
  if (quantityElement.textContent !== newQuantity.toString()) {
    // 添加数量变化动画
    quantityElement.classList.add('quantity-change');
    setTimeout(() => {
      quantityElement.classList.remove('quantity-change');
    }, 500);
  }
  
  // 更新数量显示
  quantityElement.textContent = newQuantity;
  
  // 更新卡片的数量属性（用于CSS样式）
  card.dataset.quantity = newQuantity;
  
  // 更新减号按钮状态
  minusBtn.disabled = newQuantity <= 0;
  
  // 更新加号按钮状态
  plusBtn.disabled = item.price > state.money;
}

// 渲染商品列表
function renderProducts() {
  itemsContainerElement.innerHTML = '';
  
  // 筛选当前类别的产品
  const filteredProducts = currentCategory === 'all' 
    ? products 
    : products.filter(item => item.category === currentCategory);
  
  // 如果筛选后没有商品，显示提示
  if (filteredProducts.length === 0) {
    itemsContainerElement.innerHTML = '<div class="no-items-message">该分类下暂无商品</div>';
    return;
  }    filteredProducts.forEach((item, index) => {
    const itemElement = document.createElement('div');
    itemElement.className = 'item-card fade-in';
    // 添加延迟动画类
    if (index % 4 === 0) itemElement.classList.add('fade-in-delay-1');
    if (index % 4 === 1) itemElement.classList.add('fade-in-delay-2');
    if (index % 4 === 2) itemElement.classList.add('fade-in-delay-3');
    if (index % 4 === 3) itemElement.classList.add('fade-in-delay-4');
    
    itemElement.dataset.itemId = item.id;
    itemElement.dataset.category = item.category;
    
    // 计算购买数量
    const quantity = state.items[item.id] || 0;
    
    // 计算通过利息回收此物品价格需要多长时间
    const recoveryTimeInSeconds = calculateRecoveryTime(item.price);
    const recoveryTimeText = formatRecoveryTime(recoveryTimeInSeconds);
    
    // 使用固定结构HTML，避免每次重新加载图片
    itemElement.innerHTML = `
      <div class="category-tag">${getCategoryName(item.category)}</div>
      <div class="image-container">
        <img src="${item.image}" alt="${item.name}" class="item-image" loading="lazy" onerror="this.src='images/placeholder.jpg'">
      </div>
      <h3 class="item-name">${item.name}</h3>
      <p class="item-price">${formatMoney(item.price)}</p>
      <div class="item-controls">
        <button class="control-btn minus-btn" aria-label="减少"></button>
        <span class="item-quantity">${quantity}</span>
        <button class="control-btn plus-btn" aria-label="增加"></button>
      </div>
      <div class="interest-time-tooltip">利息回收时间: ${recoveryTimeText}</div>
    `;
    
    // 添加按钮事件监听
    const minusBtn = itemElement.querySelector('.minus-btn');
    const plusBtn = itemElement.querySelector('.plus-btn');
    
    minusBtn.addEventListener('click', (e) => removeItem(item.id, e));
    plusBtn.addEventListener('click', (e) => addItem(item.id, e));
    
    // 如果数量为0，禁用减号按钮
    if (quantity <= 0) {
      minusBtn.disabled = true;
    }
    
    // 如果金额不足，禁用加号按钮
    if (item.price > state.money) {
      plusBtn.disabled = true;
    }
    
    itemsContainerElement.appendChild(itemElement);
  });
}

// 获取分类中文名称
function getCategoryName(category) {
  const categories = {
    'food': '食物',
    'daily': '日常用品',
    'tech': '科技产品',
    'vehicle': '交通工具',
    'luxury': '奢侈品',
    'property': '资产投资'
  };
  return categories[category] || '其他';
}

// 保存游戏状态到本地
function saveGameState() {
  const gameState = {
    money: state.money,
    spent: state.spent,
    items: state.items,
    interestRate: currentInterestRate,
    lastSaved: Date.now()
  };
  
  localStorage.setItem('spendMoneyGameState', JSON.stringify(gameState));
}

// 加载游戏状态
function loadGameState() {
  const savedState = localStorage.getItem('spendMoneyGameState');
  
  if (savedState) {
    try {
      const gameState = JSON.parse(savedState);
      
      state.money = gameState.money;
      state.spent = gameState.spent;
      state.items = gameState.items || {};
      currentInterestRate = gameState.interestRate || DEFAULT_INTEREST_RATE;
      state.lastSaved = gameState.lastSaved || Date.now();
      
      displayMoney.remaining = state.money;
      displayMoney.spent = state.spent;
      
      return true;
    } catch (e) {
      console.error('Failed to load game state:', e);
      return false;
    }
  }
  
  return false;
}

// 显示加载动画
function showLoading() {
  document.getElementById('loading').style.opacity = '1';
  document.getElementById('loading').style.display = 'flex';
}

// 隐藏加载动画
function hideLoading() {
  document.getElementById('loading').style.opacity = '0';
  setTimeout(() => {
    document.getElementById('loading').style.display = 'none';
  }, 500);
}

// 处理利息增长
function handleInterest() {
  // 增加利息
  const interest = calculateInterestPerSecond();
  state.money += interest;
  
  // 每分钟保存一次游戏状态
  if (Date.now() - state.lastSaved > 60000) {
    saveGameState();
    state.lastSaved = Date.now();
  }
  
  // 追踪计数器，每5次执行才进行一次完整更新
  handleInterest.counter = (handleInterest.counter || 0) + 1;
  
  // 更新UI，只有在计数器是5的倍数时才进行全面更新
  updateUI(handleInterest.counter % 5 === 0);
}

// 调整利率
function adjustInterestRate(newRate) {
  if (newRate >= 0 && newRate <= 0.2) {  // 限制利率范围在0-20%
    currentInterestRate = newRate;
    updateUI();
    return true;
  }
  return false;
}

// 创建利率控制器
function createInterestRateControls() {
  const interestControlsDiv = document.createElement('div');
  interestControlsDiv.className = 'interest-controls';
  interestControlsDiv.innerHTML = `
    <label for="interest-rate-slider">年利率: <span id="interest-rate-value">${(currentInterestRate * 100).toFixed(2)}%</span></label>
    <input type="range" id="interest-rate-slider" min="0" max="20" step="0.1" value="${currentInterestRate * 100}">
  `;
  
  document.querySelector('.interest-info').appendChild(interestControlsDiv);
  
  const interestSlider = document.getElementById('interest-rate-slider');
  const interestValue = document.getElementById('interest-rate-value');
  
  interestSlider.addEventListener('input', (e) => {
    const newRate = parseFloat(e.target.value) / 100;
    if (adjustInterestRate(newRate)) {
      interestValue.textContent = (newRate * 100).toFixed(2) + '%';
      saveGameState();
    }
  });
}

// 重置游戏
function resetGame() {
  console.log('resetGame function called');
  
  // 使用原生confirm弹窗
  const confirmReset = confirm('确定要重置游戏吗？这将清空你的所有购买记录和余额。');
  
  if (confirmReset) {
    try {
      console.log('重置游戏确认');
      
      // 设置跳过动画的标志
      window._skipAnimations = true;
      
      // 如果有正在执行的动画帧，取消它
      if (window._animationFrameId) {
        cancelAnimationFrame(window._animationFrameId);
        window._animationFrameId = null;
      }
      
      // 重置所有状态
      state.money = INITIAL_MONEY;
      state.spent = 0;
      state.items = {};
      state.interestPerSecond = calculateInterestPerSecond();
      currentInterestRate = DEFAULT_INTEREST_RATE;
      
      // 重置显示金额 - 立即更新，不使用动画
      displayMoney.remaining = INITIAL_MONEY;
      displayMoney.spent = 0;
      displayMoney.interest = 0;
      
      // 清除本地存储并保存新状态
      localStorage.clear(); // 清除所有本地存储
      localStorage.removeItem('spendMoneyGameState');
      saveGameState();
      
      // 立即更新DOM元素，不通过动画过渡
      moneyRemainingElement.innerHTML = formatMoney(INITIAL_MONEY);
      moneySpentElement.innerHTML = formatMoney(0);
      itemsCountElement.textContent = '0';
      
      // 重置进度条
      document.getElementById('progress-bar').style.width = '0%';
      document.getElementById('progress-percentage').textContent = '0.00%';
      
      // 重置利息显示
      interestRateElement.innerHTML = formatMoney(calculateInterestPerSecond()) + '/秒 (' + (currentInterestRate * 100).toFixed(2) + '%/年)';
      
      // 重置滑块位置
      const interestSlider = document.getElementById('interest-rate-slider');
      if (interestSlider) {
        interestSlider.value = currentInterestRate * 100;
      }
      
      const interestValue = document.getElementById('interest-rate-value');
      if (interestValue) {
        interestValue.textContent = (currentInterestRate * 100).toFixed(2) + '%';
      }
      
      // 重新渲染产品列表
      renderProducts();
      
      // 强制全量更新UI，但不触发金额的动画过渡
      updateUIWithoutAnimation();
      
      // 重置动画跳过标志
      setTimeout(() => {
        window._skipAnimations = false;
      }, 100);
      
      console.log('游戏已重置');
      alert('游戏已重置！');
    } catch (error) {
      console.error('重置游戏时发生错误:', error);
      alert('重置游戏失败，请刷新页面再试。');
      // 确保出错时也重置动画跳过标志
      window._skipAnimations = false;
    }
  }
}

// 不使用动画更新UI的辅助函数
function updateUIWithoutAnimation() {
  // 更新已购物品计数
  itemsCountElement.textContent = getTotalItemsCount();
  
  // 更新进度条
  const percentage = (state.spent / INITIAL_MONEY) * 100;
  document.getElementById('progress-bar').style.width = `${percentage}%`;
  
  // 格式化百分比
  let formattedPercentage = '0.00';
  document.getElementById('progress-percentage').textContent = `${formattedPercentage}%`;
  
  // 立即更新金额显示，不使用动画
  moneyRemainingElement.innerHTML = formatMoney(state.money);
  moneySpentElement.innerHTML = formatMoney(state.spent);
  interestRateElement.innerHTML = formatMoney(state.interestPerSecond) + '/秒 (' + (currentInterestRate * 100).toFixed(2) + '%/年)';
  
  // 更新所有商品的按钮状态
  document.querySelectorAll('.item-card').forEach(card => {
    const itemId = parseInt(card.dataset.itemId);
    const item = products.find(p => p.id === itemId);
    
    // 获取减号按钮
    const minusBtn = card.querySelector('.minus-btn');
    // 获取加号按钮
    const plusBtn = card.querySelector('.plus-btn');
    // 获取数量显示
    const quantityElement = card.querySelector('.item-quantity');
    
    // 当前数量
    const quantity = state.items[itemId] || 0;
    
    // 更新卡片的数量属性用于样式
    card.dataset.quantity = quantity;
    quantityElement.textContent = quantity;
    
    // 更新减号按钮状态
    minusBtn.disabled = !state.items[itemId] || state.items[itemId] <= 0;
    
    // 更新加号按钮状态
    plusBtn.disabled = item.price > state.money;
  });
}

// 处理头部滚动效果
function handleHeaderScroll() {
  const header = document.querySelector('header');
  const scrollY = window.scrollY;
  
  if (scrollY > 50) {
    header.classList.add('header-scrolled');
  } else {
    header.classList.remove('header-scrolled');
  }
}

// 处理返回顶部按钮
function handleBackToTopButton() {
  const backToTopBtn = document.getElementById('back-to-top');
  const scrollY = window.scrollY;
  
  if (scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// 处理页面滚动进度条
function handleScrollProgress() {
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  if (!scrollProgressBar) return;
  
  // 计算滚动进度百分比
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  
  // 更新进度条宽度
  scrollProgressBar.style.width = `${scrollPercentage}%`;
}

// 处理分类过滤器的滚动阴影
function handleCategoryFilterScrollShadow() {
  const categoryFilter = document.querySelector('.category-filter');
  if (!categoryFilter) return;
  
  const { scrollLeft, scrollWidth, clientWidth } = categoryFilter;
  
  // 如果有横向滚动，添加阴影类
  if (scrollLeft > 5) {
    categoryFilter.classList.add('shadow-left');
  } else {
    categoryFilter.classList.remove('shadow-left');
  }
  
  if (scrollLeft < scrollWidth - clientWidth - 5) {
    categoryFilter.classList.add('shadow-right');
  } else {
    categoryFilter.classList.remove('shadow-right');
  }
}

// 计算通过利息回收商品价格需要的时间（秒）
function calculateRecoveryTime(price) {
  // 如果没有利息收入，返回无限大
  if (state.interestPerSecond <= 0) {
    return Infinity;
  }
  
  // 计算需要多少秒才能赚回这个价格
  return price / state.interestPerSecond;
}

// 格式化回收时间
function formatRecoveryTime(seconds) {
  if (!isFinite(seconds) || seconds <= 0) {
    return "∞";
  }
  
  const days = Math.floor(seconds / (24 * 3600));
  seconds = seconds % (24 * 3600);
  const hours = Math.floor(seconds / 3600);
  seconds = seconds % 3600;
  const minutes = Math.floor(seconds / 60);
  seconds = Math.floor(seconds % 60);
  
  if (days > 365) {
    const years = (days / 365).toFixed(1);
    return `${years} 年`;
  } else if (days > 30) {
    const months = (days / 30).toFixed(1);
    return `${months} 月`;
  } else if (days > 0) {
    return `${days} 天 ${hours} 小时`;
  } else if (hours > 0) {
    return `${hours} 小时 ${minutes} 分钟`;
  } else if (minutes > 0) {
    return `${minutes} 分钟 ${seconds} 秒`;
  } else {
    return `${seconds} 秒`;
  }
}

// 初始化应用
function init() {
  // 显示加载动画
  showLoading();
  
  // 尝试加载保存的游戏状态
  const loaded = loadGameState();
  
  // 渲染产品和控制器
  setTimeout(() => {
    renderProducts();
    createInterestRateControls();
    updateUI();
    
    // 绑定分类按钮事件
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        // 切换分类时添加过渡效果
        itemsContainerElement.style.opacity = '0.5';
        setTimeout(() => {
          setCategory(btn.dataset.category);
          setTimeout(() => {
            itemsContainerElement.style.opacity = '1';
          }, 100);
        }, 300);
      });
    });
    
    // 设置利息计时器（每秒增加一次）
    setInterval(handleInterest, 1000);
    
    // 在页面关闭前保存游戏状态
    window.addEventListener('beforeunload', saveGameState);
    
    // 添加重置按钮事件监听 - 多种方式确保绑定成功
    try {
      const resetBtn = document.getElementById('reset-game');
      if (resetBtn) {
        resetBtn.onclick = function() { 
          console.log('重置按钮通过onclick触发');
          resetGame();
          return false;
        };
        
        console.log('重置按钮事件已绑定');
      } else {
        console.warn('未找到重置按钮元素');
      }
    } catch (e) {
      console.error('绑定重置按钮事件失败:', e);
    }
    
    // 添加滚动事件监听
    window.addEventListener('scroll', () => {
      handleHeaderScroll();
      handleBackToTopButton();
      handleScrollProgress();
    });
    
    // 绑定分类过滤器的滚动事件
    const categoryFilter = document.querySelector('.category-filter');
    if (categoryFilter) {
      categoryFilter.addEventListener('scroll', handleCategoryFilterScrollShadow);
      // 初始化检查一次
      handleCategoryFilterScrollShadow();
    }

    // 初始化返回顶部按钮和滚动进度
    handleBackToTopButton();
    handleScrollProgress();
    
    // 隐藏加载动画
    hideLoading();
    
    // 如果成功加载了游戏状态
    if (loaded) {
      console.log('游戏状态已加载');
    }
  }, 1000); // 添加一点延迟以展示加载动画
}

// 启动应用
document.addEventListener('DOMContentLoaded', function() {
  // 初始化游戏
  init();
});
