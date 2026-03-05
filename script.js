// 创建彩色纸屑效果
function createConfetti() {
    const confettiContainer = document.querySelector('.confetti');
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';

        // 随机颜色
        const color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.backgroundColor = color;

        // 随机位置和大小
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';

        // 随机动画时长和延迟
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 5;
        confetti.style.animationDuration = duration + 's';
        confetti.style.animationDelay = delay + 's';

        confettiContainer.appendChild(confetti);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 创建纸屑效果
    createConfetti();

    // 添加一些交互效果
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 添加页面滚动效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有section
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// RSVP确认函数
function confirmAttendance(response) {
    const message = response === 'yes'
        ? '感谢您的确认！我们期待在派对上见到您！'
        : '很遗憾您无法参加，希望下次有机会再聚！';

    // 创建确认弹窗
    const popup = document.createElement('div');
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.backgroundColor = '#1a3a6c';
    popup.style.color = '#ffd700';
    popup.style.padding = '30px';
    popup.style.borderRadius = '15px';
    popup.style.zIndex = '1000';
    popup.style.textAlign = 'center';
    popup.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.5)';
    popup.style.border = '2px solid #ffd700';
    popup.style.maxWidth = '80%';

    popup.innerHTML = `
        <h3>感谢您的回复</h3>
        <p>${message}</p>
        <button onclick="this.parentElement.parentElement.removeChild(this.parentElement)"
                style="margin-top: 20px; padding: 10px 20px; background: #ffd700; color: #0a1929; border: none; border-radius: 5px; cursor: pointer;">
            确定
        </button>
    `;

    document.body.appendChild(popup);
}

// 添加页面加载时的标题动画
window.addEventListener('load', function() {
    const title = document.querySelector('.title');
    setTimeout(() => {
        title.style.opacity = 1;
    }, 500);
});