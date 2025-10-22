// 获取北京时间
function getBeijingTime() {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const beijingTime = new Date(utc + (8 * 3600000));
    return beijingTime;
}

// 更新时间显示
function updateTime() {
    const beijingTime = getBeijingTime();
    const hours = String(beijingTime.getHours()).padStart(2, '0');
    const minutes = String(beijingTime.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    
    // 更新锁屏时间
    document.querySelector('.lock-time').textContent = timeString;
    
    // 更新状态栏时间
    document.querySelector('.status-bar .time').textContent = timeString;
    
    // 更新锁屏日期
    const month = beijingTime.getMonth() + 1;
    const date = beijingTime.getDate();
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekday = weekdays[beijingTime.getDay()];
    document.querySelector('.lock-date').textContent = `${month}月${date}日 ${weekday}`;
}

// 初始化时间并每秒更新
updateTime();
setInterval(updateTime, 1000);

// 滑动解锁功能
const slider = document.getElementById('slider');
const lockScreen = document.getElementById('lockScreen');
let startX = 0;
let isDragging = false;

// 触摸开始
slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
});

// 触摸移动
slider.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    
    const currentX = e.touches[0].clientX;
    const diffX = currentX - startX;
    
    if (diffX > 0 && diffX < 210) {
        slider.style.left = diffX + 'px';
        slider.style.transition = 'none';
    }
});

// 触摸结束
slider.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    
    const finalLeft = parseInt(slider.style.left || 0);
    
    if (finalLeft > 160) {
        lockScreen.classList.add('unlocked');
    } else {
        slider.style.transition = 'left 0.3s';
        slider.style.left = '0px';
    }
    
    isDragging = false;
});

// 鼠标事件
slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const currentX = e.clientX;
    const diffX = currentX - startX;
    
    if (diffX > 0 && diffX < 210) {
        slider.style.left = diffX + 'px';
        slider.style.transition = 'none';
    }
});

document.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    
    const finalLeft = parseInt(slider.style.left || 0);
    
    if (finalLeft > 160) {
        lockScreen.classList.add('unlocked');
    } else {
        slider.style.transition = 'left 0.3s';
        slider.style.left = '0px';
    }
    
    isDragging = false;
});

// APP点击
document.querySelectorAll('.app-icon').forEach(icon => {
    icon.addEventListener('click', function() {
        const appName = this.querySelector('span').textContent;
        alert(`打开${appName}`);
    });
});
// 设置电池电量百分比
function updateBatteryPercentage(percentage) {
    const batteryLevel = document.querySelector('.battery-level');
    const batteryPercentage = document.getElementById('battery-percentage');
    
    // 更新电池的充电量
    batteryLevel.style.width = percentage + '%';
    
    // 更新电池百分比显示
    batteryPercentage.textContent = percentage;  // 只显示数值，不加百分号
}

// 示例：设置电池电量为 50%
updateBatteryPercentage(100);// ========== 新增：壁纸功能 ==========

// 获取页面元素
const settingsPage = document.getElementById('settingsPage');
const wallpaperPage = document.getElementById('wallpaperPage');
const backToHome = document.getElementById('backToHome');
const backToSettings = document.getElementById('backToSettings');
const wallpaperSetting = document.getElementById('wallpaperSetting');
const uploadBtn = document.getElementById('uploadBtn');
const wallpaperInput = document.getElementById('wallpaperInput');
const previewImage = document.getElementById('previewImage');
const applyBtn = document.getElementById('applyBtn');
const homeButton = document.querySelector('.home-button');

// 存储选中的壁纸
let selectedWallpaper = null;

// 点击设置图标，打开设置页面
document.querySelector('[data-app="settings"]').addEventListener('click', function(e) {
    e.stopPropagation();
    settingsPage.classList.add('active');
});

// 点击壁纸选项，打开壁纸页面
wallpaperSetting.addEventListener('click', function() {
    wallpaperPage.classList.add('active');
});

// 返回主屏幕按钮
backToHome.addEventListener('click', function() {
    settingsPage.classList.remove('active');
});

// 返回设置页面按钮
backToSettings.addEventListener('click', function() {
    wallpaperPage.classList.remove('active');
});

// Home键返回主屏幕
homeButton.addEventListener('click', function() {
    settingsPage.classList.remove('active');
    wallpaperPage.classList.remove('active');
});

// 点击选择照片按钮
uploadBtn.addEventListener('click', function() {
    wallpaperInput.click();
});

// 当用户选择图片时
wallpaperInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            selectedWallpaper = event.target.result;
            previewImage.style.backgroundImage = `url(${selectedWallpaper})`;
            applyBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }
});

// 应用壁纸按钮
applyBtn.addEventListener('click', function() {
    if (selectedWallpaper) {
        // 应用到锁屏
        lockScreen.style.backgroundImage = `url(${selectedWallpaper})`;
        lockScreen.style.backgroundSize = 'cover';
        lockScreen.style.backgroundPosition = 'center';
        
        // 应用到主屏幕
        const homeScreen = document.querySelector('.home-screen');
        homeScreen.style.backgroundImage = `url(${selectedWallpaper})`;
        homeScreen.style.backgroundSize = 'cover';
        homeScreen.style.backgroundPosition = 'center';
        
        // 保存到浏览器本地存储
        localStorage.setItem('myWallpaper', selectedWallpaper);
        
        // 显示提示
        alert('壁纸已应用！');
        
        // 返回主屏幕
        wallpaperPage.classList.remove('active');
        settingsPage.classList.remove('active');
    }
});

// 页面加载时，恢复上次的壁纸
window.addEventListener('load', function() {
    const savedWallpaper = localStorage.getItem('myWallpaper');
    if (savedWallpaper) {
        // 恢复锁屏壁纸
        lockScreen.style.backgroundImage = `url(${savedWallpaper})`;
        lockScreen.style.backgroundSize = 'cover';
        lockScreen.style.backgroundPosition = 'center';
        
        // 恢复主屏幕壁纸
        const homeScreen = document.querySelector('.home-screen');
        homeScreen.style.backgroundImage = `url(${savedWallpaper})`;
        homeScreen.style.backgroundSize = 'cover';
        homeScreen.style.backgroundPosition = 'center';
        
        // 恢复预览图
        previewImage.style.backgroundImage = `url(${savedWallpaper})`;
        selectedWallpaper = savedWallpaper;
    }
});

// 修改原有的APP点击事件，设置除外
document.querySelectorAll('.app-icon').forEach(icon => {
    if (icon.getAttribute('data-app') !== 'settings') {
        icon.addEventListener('click', function() {
            const appName = this.querySelector('span').textContent;
            alert(`打开${appName}`);
        });
    }
});