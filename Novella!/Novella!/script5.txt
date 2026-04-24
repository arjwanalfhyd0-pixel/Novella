/* نظام الوضع الليلي */
function darkMode() {
    let btn = document.getElementById("darkbtn");
    document.body.classList.toggle("dark");
    btn.innerText = document.body.classList.contains("dark") ? "🌙" : "☀️";
}

/* نظام الترجمة */
function toggleLang() {
    let btn = document.getElementById("langbtn");
    let htmlTag = document.getElementById("htmlTag");
    
    if (htmlTag.lang === "ar") {
        htmlTag.lang = "en";
        htmlTag.dir = "ltr";
        btn.innerText = "🌐 EN";
        updateTexts("en");
    } else {
        htmlTag.lang = "ar";
        htmlTag.dir = "rtl";
        btn.innerText = "🌐 AR";
        updateTexts("ar");
    }
}

function updateTexts(lang) {
    const translations = {
        en: {
            home: "Home", books: "Books", cat: "Categories", about: "About Us",
            contact: "Contact Us", login: "Login", title: "Contact Us 📩",
            name: "Name", email: "Email", msg: "Message", send: "Send",
            p_name: "Your Name", p_email: "Your Email", p_msg: "Your Message",
            footer: "©️ All Rights Reserved - Novella"
        },
        ar: {
            home: "الرئيسية", books: "الكتب", cat: "التصنيفات", about: "من نحن",
            contact: "تواصل معنا", login: "تسجيل الدخول", title: "تواصل معنا 📩",
            name: "الاسم", email: "الإيميل", msg: "رسالتك", send: "إرسال",
            p_name: "اسمك", p_email: "إيميلك", p_msg: "اكتب رسالتك",
            footer: "©️ جميع الحقوق محفوظة - Novella"
        }
    };

    const t = translations[lang];
    document.querySelector(".nav-home").innerText = t.home;
    document.querySelector(".nav-books").innerText = t.books;
    document.querySelector(".nav-cat").innerText = t.cat;
    document.querySelector(".nav-about").innerText = t.about;
    document.querySelector(".nav-contact").innerText = t.contact;
    document.querySelector(".nav-login").innerText = t.login;
    
    // نصوص الفورم
    if(document.querySelector(".contact-title")) document.querySelector(".contact-title").innerText = t.title;
    if(document.querySelector(".contact-name-label")) document.querySelector(".contact-name-label").innerText = t.name;
    if(document.querySelector(".contact-email-label")) document.querySelector(".contact-email-label").innerText = t.email;
    if(document.querySelector(".contact-message-label")) document.querySelector(".contact-message-label").innerText = t.msg;
    
    const inputs = document.querySelectorAll(".contact-form input, .contact-form textarea");
    if(inputs[0]) inputs[0].placeholder = t.p_name;
    if(inputs[1]) inputs[1].placeholder = t.p_email;
    if(inputs[2]) inputs[2].placeholder = t.p_msg;
    
    if(document.querySelector(".send-btn")) document.querySelector(".send-btn").innerText = t.send;
    document.querySelector(".footer-text").innerText = t.footer;
}

/* معالجة إرسال النموذج (السكربت الثاني المدمج) */
document.addEventListener("submit", function(e) {
    if (e.target.classList.contains("contact-form") || e.target.tagName === "FORM") {
        e.preventDefault();
        const lang = document.getElementById("htmlTag").lang;
        alert(lang === "ar" ? "تم إرسال رسالتك بنجاح ✅" : "Message sent successfully ✅");
        e.target.reset();
    }
});

function goToCart() { window.location.href = "c.html"; }