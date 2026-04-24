// --- الإعدادات الأولية ---
let currentLang = localStorage.getItem('novellaLang') || 'ar';
let isDark = localStorage.getItem('novellaDark') === 'true';

const translations = {
    ar: {
        home: "الرئيسية", books: "الكتب", cat: "التصنيفات", about: "من نحن", 
        contact: "تواصل معنا", login: "تسجيل الدخول", title: "التصنيفات",
        all: "جميع الكتب", rom: "روايات ثقافية", mys: "روايات غموض", 
        fan: "روايات خيال", self: "تطوير ذات", footer: "©️ جميع الحقوق محفوظة - Novella 2026",
        b1: "📖 قلب الليل", b4: "📖 نبضات قلب", b2: "🔍 الغموض المظلم", 
        b5: "🔍 سر الجزيرة المفقودة", b3: "✨ مملكة الأحلام", b6: "📘 طريق النجاح"
    },
    en: {
        home: "Home", books: "Books", cat: "Categories", about: "About Us", 
        contact: "Contact Us", login: "Login", title: "Categories",
        all: "All Books", rom: "Cultural Novels", mys: "Mystery Novels", 
        fan: "Fantasy Novels", self: "Self-Help", footer: "©️ All Rights Reserved - Novella 2026",
        b1: "📖 Heart of the Night", b4: "📖 Heartbeats", b2: "🔍 Dark Mystery", 
        b5: "🔍 Lost Island Secret", b3: "✨ Kingdom of Dreams", b6: "📘 Road to Success"
    }
};

window.onload = function() {
    // تطبيق الوضع الليلي المحفوظ
    if (isDark) document.body.classList.add('dark');
    document.getElementById('darkbtn').innerText = isDark ? '🌙' : '☀️';
    applyTranslations();
};

// وظيفة الفلترة (لتصفية الكتب في نفس الصفحة)
function filterBooks(event, category) {
    document.querySelectorAll('.cat-buttons button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const books = document.querySelectorAll('.book');
    books.forEach(book => {
        if (category === 'all' || book.classList.contains(category)) {
            book.style.display = 'block';
        } else {
            book.style.display = 'none';
        }
    });
}

// وظيفة الوضع الليلي
function darkMode() {
    isDark = !isDark;
    document.body.classList.toggle('dark');
    localStorage.setItem('novellaDark', isDark);
    document.getElementById('darkbtn').innerText = isDark ? '🌙' : '☀️';
}

// وظيفة الترجمة
function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('novellaLang', currentLang);
    applyTranslations();
}

function applyTranslations() {
    const t = translations[currentLang];
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langbtn').innerText = currentLang === 'ar' ? "🌐 EN" : "🌐 AR";

    // ترجمة الروابط
    document.getElementById('nav-home').innerText = t.home;
    document.getElementById('nav-books').innerText = t.books;
    document.getElementById('nav-cat').innerText = t.cat;
    document.getElementById('nav-about').innerText = t.about;
    document.getElementById('nav-contact').innerText = t.contact;
    document.getElementById('nav-login').innerText = t.login;

    // ترجمة العناوين والأزرار
    document.getElementById('cat-title').innerText = t.title;
    document.getElementById('btn-all').innerText = t.all;
    document.getElementById('btn-rom').innerText = t.rom;
    document.getElementById('btn-mys').innerText = t.mys;
    document.getElementById('btn-fan').innerText = t.fan;
    document.getElementById('btn-self').innerText = t.self;
    document.getElementById('footer-text').innerText = t.footer;

    // ترجمة أسماء الكتب
    document.getElementById('b1').innerText = t.b1;
    document.getElementById('b2').innerText = t.b2;
    document.getElementById('b3').innerText = t.b3;
    document.getElementById('b4').innerText = t.b4;
    document.getElementById('b5').innerText = t.b5;
    document.getElementById('b6').innerText = t.b6;
}

function goToCart() { window.location.href = "c.html"; }