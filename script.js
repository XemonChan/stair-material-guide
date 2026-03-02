// 楼梯踏步石网站交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动导航
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算固定导航栏的高度偏移
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // 更新活动导航链接（可选）
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // 材质卡片悬停效果增强
    const materialCards = document.querySelectorAll('.material-card');
    
    materialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // 动态更新统计条（示例）
    function animateStats() {
        const statBars = document.querySelectorAll('.stat-fill');
        
        statBars.forEach(bar => {
            const originalWidth = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.transition = 'width 1.5s ease-in-out';
                bar.style.width = originalWidth;
            }, 300);
        });
    }
    
    // 当材质部分进入视口时触发动画
    const materialsSection = document.getElementById('materials');
    
    if (materialsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(materialsSection);
    }
    
    // 移动设备导航菜单切换（如果需要的话）
    function setupMobileMenu() {
        // 如果导航项太多，可以添加移动端菜单切换
        // 目前响应式设计已经足够，这里预留功能
    }
    
    // 图片懒加载占位符（未来替换真实图片）
    const imagePlaceholders = document.querySelectorAll('.material-image, .gallery-image');
    
    imagePlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const materialName = this.closest('.material-card') 
                ? this.closest('.material-card').querySelector('h3').textContent 
                : this.closest('.gallery-item').querySelector('.gallery-caption').textContent;
            
            alert(`这是一个占位符。实际网站中，这里会显示${materialName}的真实图片。\n\n您可以在以下网站搜索相关图片：\n- Unsplash.com\n- Pexels.com\n- 百度图片`);
        });
        
        // 添加提示效果
        placeholder.style.cursor = 'pointer';
        placeholder.title = '点击查看图片信息';
    });
    
    // 比较表格行高亮
    const tableRows = document.querySelectorAll('table tbody tr');
    
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f7ff';
            this.style.transition = 'background-color 0.3s ease';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
    // 价格标签颜色编码
    const priceTags = document.querySelectorAll('.price-tag');
    
    priceTags.forEach(tag => {
        const priceText = tag.textContent.trim();
        
        // 根据价格符号数量设置不同颜色
        if (priceText === '$$$') {
            tag.style.backgroundColor = '#e74c3c'; // 红色 - 昂贵
        } else if (priceText === '$$') {
            tag.style.backgroundColor = '#f39c12'; // 橙色 - 中等
        } else if (priceText === '$') {
            tag.style.backgroundColor = '#2ecc71'; // 绿色 - 经济
        }
    });
    
    // 添加回到顶部按钮
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTopButton);
    
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.backgroundColor = '#2980b9';
    });
    
    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.backgroundColor = '#3498db';
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 显示/隐藏回到顶部按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopButton.style.display = 'flex';
            backToTopButton.style.alignItems = 'center';
            backToTopButton.style.justifyContent = 'center';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // 初始化移动端菜单
    setupMobileMenu();
    
    // 控制台欢迎信息
    console.log('%c🏠 楼梯踏步石材质指南 🏠', 'color: #3498db; font-size: 18px; font-weight: bold;');
    console.log('%c感谢访问本网站！本网站提供了六种常见楼梯踏步石材质的详细比较。', 'color: #2c3e50;');
    console.log('%c您可以在浏览器控制台查看详细技术信息。', 'color: #7f8c8d;');
    
    // 显示网站信息
    console.group('网站信息');
    console.log('页面标题:', document.title);
    console.log('材质数量:', document.querySelectorAll('.material-card').length);
    console.log('最后更新:', document.querySelector('.footer-bottom p').textContent);
    console.groupEnd();
});

// 添加窗口调整大小时的处理
window.addEventListener('resize', function() {
    // 可以添加响应式调整的代码
    console.log('窗口大小已调整:', window.innerWidth, 'x', window.innerHeight);
});

// 添加键盘快捷键支持
document.addEventListener('keydown', function(e) {
    // Alt+1 跳转到简介部分
    if (e.altKey && e.key === '1') {
        e.preventDefault();
        document.querySelector('#introduction').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Alt+2 跳转到材质比较部分
    if (e.altKey && e.key === '2') {
        e.preventDefault();
        document.querySelector('#materials').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Alt+3 跳转到选择建议部分
    if (e.altKey && e.key === '3') {
        e.preventDefault();
        document.querySelector('#selection').scrollIntoView({ behavior: 'smooth' });
    }
});