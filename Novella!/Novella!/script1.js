/* =========================
   🌙 الوضع الليلي
========================= */
function darkMode() {
    let btn = document.getElementById("darkbtn");
    document.body.classList.toggle("dark");
    btn.innerText = document.body.classList.contains("dark") ? "🌙" : "☀️";
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

/* =========================
   🌐 نظام الترجمة
========================= */

const translations = {
    ar: {
        logo: "Novella",
        home: "الرئيسية",
        books: "الكتب",
        categories: "التصنيفات",
        about: "من نحن",
        contact: "تواصل معنا",
        login: "تسجيل الدخول",
        welcome_title: "مرحباً بك في مكتبة Novella",
        welcome_desc: "اكتشف أفضل الكتب والروايات",
        rights: "©️ جميع الحقوق محفوظة - Novella"
    },

    en: {
        logo: "Novella",
        home: "Home",
        books: "Books",
        categories: "Categories",
        about: "About Us",
        contact: "Contact Us",
        login: "Login",
        welcome_title: "Welcome to Novella Library",
        welcome_desc: "Discover the best books and novels",
        rights: "©️ All Rights Reserved - Novella"
    }
};

function toggleLang() {
    let html = document.documentElement;
    let btn = document.getElementById("langbtn");

    let newLang = html.lang === "ar" ? "en" : "ar";
    html.lang = newLang;
    html.dir = newLang === "ar" ? "rtl" : "ltr";

    btn.innerText = newLang === "ar" ? "🌐 AR" : "🌐 EN";

    applyTranslation();
}

function applyTranslation() {
    let lang = document.documentElement.lang;

    document.querySelectorAll("[data-translate]").forEach(el => {
        let key = el.getAttribute("data-translate");
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
}

/* =========================
   🛒 الذهاب للسلة
========================= */
function goToCart() {
    window.location.href = "c.html";
}

/* =========================
   🚀 عند تحميل الصفحة
========================= */
window.onload = function () {

    // الوضع الليلي
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        document.getElementById("darkbtn").innerText = "🌙";
    }

    // الترجمة
    applyTranslation();
};
