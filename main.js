// 心桥对话 - 主JavaScript文件

// 移动端导航切换
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarNav = document.querySelector('.navbar-nav');
  
  if (navbarToggle) {
    navbarToggle.addEventListener('click', function() {
      navbarNav.classList.toggle('active');
    });
  }
  
  // 点击导航链接后关闭菜单
  const navLinks = document.querySelectorAll('.navbar-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        navbarNav.classList.remove('active');
      }
    });
  });
  
  // FAQ手风琴
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const answer = this.nextElementSibling;
      const icon = this.querySelector('.faq-icon');
      
      // 切换当前FAQ
      answer.classList.toggle('active');
      
      if (icon) {
        icon.style.transform = answer.classList.contains('active') 
          ? 'rotate(180deg)' 
          : 'rotate(0deg)';
      }
    });
  });
  
  // 时间段选择
  const timeSlots = document.querySelectorAll('.time-slot');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', function() {
      // 移除其他选中状态
      timeSlots.forEach(s => s.classList.remove('selected'));
      // 添加当前选中状态
      this.classList.add('selected');
    });
  });
  
  // 表单验证
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // 简单的表单验证示例
      const inputs = form.querySelectorAll('input[required], textarea[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--error)';
        } else {
          input.style.borderColor = 'var(--neutral-200)';
        }
      });
      
      if (isValid) {
        // 显示成功消息
        showNotification('提交成功！我们会尽快与您联系。', 'success');
        form.reset();
      } else {
        showNotification('请填写所有必填字段。', 'error');
      }
    });
  });
  
  // 邮件订阅表单
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      
      if (emailInput && emailInput.value.includes('@')) {
        showNotification('订阅成功！欢迎加入心桥对话社区！', 'success');
        form.reset();
      } else {
        showNotification('请输入有效的邮箱地址。', 'error');
      }
    });
  });
  
  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  
  // 高亮当前导航
  highlightCurrentNav();
});

// 显示通知消息
function showNotification(message, type = 'success') {
  // 创建通知元素
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 16px 24px;
    background-color: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
    color: white;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-lg);
    z-index: 9999;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;
  notification.textContent = message;
  
  // 添加动画样式
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(notification);
  
  // 3秒后移除
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// 高亮当前页面的导航链接
function highlightCurrentNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav a');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// 数字滚动动画（用于信任指标）
function animateNumber(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = Math.floor(target).toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// 当信任指标进入视口时触发动画
const observerOptions = {
  threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numbers = entry.target.querySelectorAll('.trust-number');
      numbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        if (target) {
          animateNumber(num, target);
        }
      });
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// 观察所有信任指标容器
document.addEventListener('DOMContentLoaded', () => {
  const trustContainers = document.querySelectorAll('.trust-indicators');
  trustContainers.forEach(container => {
    observer.observe(container);
  });
});

// 产品过滤（用于商店页面）
function filterProducts(category) {
  const products = document.querySelectorAll('.product-card');
  
  products.forEach(product => {
    if (category === 'all' || product.dataset.category === category) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
  
  // 更新过滤按钮状态
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    if (btn.dataset.filter === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// 搜索功能
function searchContent(query) {
  const searchQuery = query.toLowerCase().trim();
  const items = document.querySelectorAll('.searchable-item');
  let foundCount = 0;
  
  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(searchQuery) || searchQuery === '') {
      item.style.display = 'block';
      foundCount++;
    } else {
      item.style.display = 'none';
    }
  });
  
  // 显示搜索结果计数
  const resultCount = document.querySelector('.search-result-count');
  if (resultCount) {
    if (searchQuery === '') {
      resultCount.textContent = '';
    } else {
      resultCount.textContent = `找到 ${foundCount} 个结果`;
    }
  }
}

// 模态框功能
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// 点击模态框外部关闭
window.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});
