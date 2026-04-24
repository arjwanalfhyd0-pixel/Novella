// --- 1. الوضع الليلي ---
function darkMode() {
    document.body.classList.toggle("dark");
    const btn = document.getElementById("darkbtn");
    // تغيير الأيقونة بناءً على الوضع
    if (document.body.classList.contains("dark")) {
        btn.innerText = "🌙";
    } else {
        btn.innerText = "☀️";
    }
}

// --- 2. الترجمة (تبديل اللغة) ---
const translations = {
    en: {
        home: "Home",
        books: "Books",
        categories: "Categories",
        about: "About Us",
        contact: "Contact",
        login: "Login",
        about_title: "Project Idea",
        about_p1: "Novella is a digital library providing a variety of books in different fields.",
        goal_title: "Library Goal",
        goal_p1: "We strive to spread reading culture and facilitate access to books.",
        who_title: "Who We Are",
        who_p1: "We are a passionate team dedicated to making reading accessible for everyone.",
        explore_btn: "Explore More"
    },
    ar: {
        home: "الرئيسية",
        books: "الكتب",
        categories: "التصنيفات",
        about: "من نحن",
        contact: "تواصل معنا",
        login: "تسجيل الدخول",
        about_title: "فكرة المشروع",
        about_p1: "نوفيلا هي مكتبة رقمية توفر مجموعة متنوعة من الكتب في مختلف المجالات.",
        goal_title: "هدف المكتبة",
        goal_p1: "نسعى إلى نشر ثقافة القراءة، وتسهيل الوصول إلى الكتب.",
        who_title: "من نحن",
        who_p1: "نحن فريق شغوف بالكتب والمعرفة، نعمل لخدمة كل قارئ.",
        explore_btn: "استكشف معنا"
    }
};

function toggleLang() {
    const htmlTag = document.getElementById("htmlTag");
    const langBtn = document.getElementById("langbtn");
    const newLang = htmlTag.lang === "ar" ? "en" : "ar";
    
    // تغيير خصائص الصفحة
    htmlTag.lang = newLang;
    htmlTag.dir = newLang === "ar" ? "rtl" : "ltr";
    langBtn.innerText = newLang === "ar" ? "🌐 EN" : "🌐 AR";

    // تحديث كل العناصر التي تحمل data-translate
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (translations[newLang][key]) {
            el.innerText = translations[newLang][key];
        }
    });
}

function showMessage() {
    const lang = document.getElementById("htmlTag").lang;
    alert(lang === "en" ? "Welcome to Novella!" : "مرحباً بك في نوفيلا!");
}

function goToCart() {
    window.location.href = "c.html";
}