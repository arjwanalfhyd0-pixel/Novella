// --- 1. الحالة والبيانات ---
let cart = JSON.parse(localStorage.getItem('novellaCart')) || [];
let currentLang = localStorage.getItem('novellaLang') || 'ar';
let isDark = localStorage.getItem('novellaDark') === 'true';

const translations = {
    ar: {
        navHome: "الرئيسية", navBooks: "الكتب", navCat: "التصنيفات", navAbout: "من نحن",
        navContact: "تواصل معنا", navLogin: "تسجيل الدخول", catHead: "التصنيفات",
        catAll: "جميع الكتب", catRom: "روايات ثقافية", catMys: "روايات غموض",
        catFan: "روايات خيال", catSelf: "تطوير ذات", booksHead: "الكتب المميزة",
        addBtn: "أضف للسلة", footer: "©️ جميع الحقوق محفوظة - Novella 2026",
        successAdd: "✅ تم إضافة الكتاب بنجاح: "
    },
    en: {
        navHome: "Home", navBooks: "Books", navCat: "Categories", navAbout: "About Us",
        navContact: "Contact Us", navLogin: "Login", catHead: "Categories",
        catAll: "All Books", catRom: "Cultural", catMys: "Mystery",
        catFan: "Fantasy", catSelf: "Self Help", booksHead: "Featured Books",
        addBtn: "Add to Cart", footer: "©️ All Rights Reserved - Novella 2026",
        successAdd: "✅ Book added successfully: "
    }
};

// --- 2. التحميل الأولي ---
window.onload = function() {
    if (isDark) document.body.classList.add('dark');
    document.getElementById('darkbtn').innerText = isDark ? '🌙' : '☀️';
    applyTranslations();

    // خاصية الانتقال لكتاب محدد بالـ Hash
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const el = document.getElementById(targetId);
        if (el) {
            setTimeout(() => {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.style.boxShadow = "0 0 20px #5c3d2e";
                setTimeout(() => el.style.boxShadow = "none", 2500);
            }, 500);
        }
    }
};

// --- 3. وظيفة الترجمة ---
function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('novellaLang', currentLang);
    applyTranslations();
}

function applyTranslations() {
    const t = translations[currentLang];
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langbtn').innerText = currentLang === 'ar' ? "🌐 EN" : "🌐 AR";

    // ترجمة الهيدر والسايد بار
    document.getElementById('nav-home').innerText = t.navHome;
    document.getElementById('nav-books').innerText = t.navBooks;
    document.getElementById('nav-cat').innerText = t.navCat;
    document.getElementById('nav-about').innerText = t.navAbout;
    document.getElementById('nav-contact').innerText = t.navContact;
    document.getElementById('nav-login').innerText = t.navLogin;
    document.getElementById('cat-head').innerText = t.catHead;
    document.getElementById('cat-all').innerText = t.catAll;
    document.getElementById('cat-rom').innerText = t.catRom;
    document.getElementById('cat-mys').innerText = t.catMys;
    document.getElementById('cat-fan').innerText = t.catFan;
    document.getElementById('cat-self').innerText = t.catSelf;
    document.getElementById('books-head').innerText = t.booksHead;
    document.getElementById('footer-text').innerText = t.footer;

    // ترجمة الكروت
    document.querySelectorAll('.book-card').forEach(card => {
        const title = card.querySelector('.book-name');
        const btn = card.querySelector('.add-btn');
        title.innerText = title.getAttribute(`data-${currentLang}`);
        btn.innerText = t.addBtn;
    });
}

// --- 4. الوضع الليلي ---
function darkMode() {
    isDark = !isDark;
    document.body.classList.toggle('dark');
    localStorage.setItem('novellaDark', isDark);
    document.getElementById('darkbtn').innerText = isDark ? '🌙' : '☀️';
}

// --- 5. الإضافة للسلة ---
function addToCart(bookArName, price) {
    const bookTitleElement = document.querySelector(`h3[data-ar="${bookArName}"]`);
    const bookEnName = bookTitleElement ? bookTitleElement.getAttribute('data-en') : bookArName;
    
    cart.push({ name: bookArName, enName: bookEnName, price: price });
    localStorage.setItem('novellaCart', JSON.stringify(cart));
    
    const displayName = (currentLang === 'ar') ? bookArName : bookEnName;
    alert(translations[currentLang].successAdd + '"' + displayName + '"');
}

// --- 6. الفلترة والذهاب للسلة ---
function filterBooks(category) {
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('.book-card').forEach(book => {
        const bookCat = book.getAttribute('data-category');
        book.style.display = (category === 'all' || bookCat === category) ? 'block' : 'none';
    });
}

function goToCart() { window.location.href = "c.html"; }