 const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const icon = themeToggle.querySelector('.icon');

// التحقق من الثيم المفضل المخزن سابقاً
const savedTheme = localStorage.getItem('vortex-theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    let currentTheme = htmlElement.getAttribute('data-theme');
    let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // تغيير الثيم
    htmlElement.setAttribute('data-theme', newTheme);
    
    // حفظ الاختيار في المتصفح
    localStorage.setItem('vortex-theme', newTheme);
    
    // تحديث الأيقونة
    updateIcon(newTheme);
});

function updateIcon(theme) {
    if (theme === 'dark') {
        icon.innerText = '🌙';
        themeToggle.style.boxShadow = "0 0 10px #00f2ff";
    } else {
        icon.innerText = '☀️';
        themeToggle.style.boxShadow = "none";
    }
}