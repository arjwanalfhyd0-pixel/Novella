/* --- 1. إعدادات القاموس والبيانات --- */
const translations = {
    ar: {
        navHome: "الرئيسية", navBooks: "الكتب", navCat: "التصنيفات", navAbout: "من نحن",
        navContact: "تواصل معنا", navLogin: "تسجيل الدخول", authLogin: "تسجيل الدخول",
        authRegister: "إنشاء حساب جديد", emailPlaceholder: "البريد الإلكتروني",
        passPlaceholder: "كلمة المرور", confirmPlaceholder: "تأكيد كلمة المرور",
        showPass: "إظهار كلمة المرور", btnLogin: "دخول", btnRegister: "تسجيل",
        toggleToReg: 'ليس لديك حساب؟ <b onclick="toggleAuthMode()">إنشاء حساب جديد</b>',
        toggleToLog: 'لديك حساب؟ <b onclick="toggleAuthMode()">دخول</b>',
        footer: "©️ جميع الحقوق محفوظة - Novella", emptyErr: "يرجى تعبئة جميع البيانات",
        loginSuccess: "تم الدخول بنجاح ✅", registerSuccess: "تم إنشاء الحساب بنجاح ✅"
    },
    en: {
        navHome: "Home", navBooks: "Books", navCat: "Categories", navAbout: "About Us",
        navContact: "Contact Us", navLogin: "Login", authLogin: "Login",
        authRegister: "Create Account", emailPlaceholder: "Email Address",
        passPlaceholder: "Password", confirmPlaceholder: "Confirm Password",
        showPass: "Show Password", btnLogin: "Sign In", btnRegister: "Sign Up",
        toggleToReg: 'No account? <b onclick="toggleAuthMode()">Create Account</b>',
        toggleToLog: 'Have an account? <b onclick="toggleAuthMode()">Login</b>',
        footer: "©️ All Rights Reserved - Novella", emptyErr: "Please fill in all data",
        loginSuccess: "Success ✅", registerSuccess: "Account Created ✅"
    }
};

let currentLang = localStorage.getItem("lang") || "ar";
let isLoginMode = true;

/* --- 2. وظيفة الترجمة الشاملة --- */
function updatePageContent() {
    const t = translations[currentLang];
    const html = document.getElementById("htmlTag");
    
    // تحديث الاتجاه واللغة
    html.lang = currentLang;
    html.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.getElementById("langbtn").innerText = currentLang === "ar" ? "🌐 AR" : "🌐 EN";

    // ترجمة القائمة
    document.querySelector('.nav-home').textContent = t.navHome;
    document.querySelector('.nav-books').textContent = t.navBooks;
    document.querySelector('.nav-cat').textContent = t.navCat;
    document.querySelector('.nav-about').textContent = t.navAbout;
    document.querySelector('.nav-contact').textContent = t.navContact;
    document.querySelector('.nav-login').textContent = t.navLogin;

    // ترجمة نموذج الدخول/التسجيل بناءً على الوضع الحالي
    const title = document.getElementById("auth-title");
    const mainBtn = document.getElementById("mainBtn");
    const toggleLink = document.getElementById("toggle-text");

    if (isLoginMode) {
        title.innerText = t.authLogin;
        mainBtn.innerText = t.btnLogin;
        toggleLink.innerHTML = t.toggleToReg;
    } else {
        title.innerText = t.authRegister;
        mainBtn.innerText = t.btnRegister;
        toggleLink.innerHTML = t.toggleToLog;
    }

    // الحقول والفوتر
    document.getElementById('email').placeholder = t.emailPlaceholder;
    document.getElementById('password').placeholder = t.passPlaceholder;
    document.getElementById('confirm-pass').placeholder = t.confirmPlaceholder;
    document.querySelector('.footer-text').textContent = t.footer;
    
    // تحديث تسمية إظهار كلمة المرور مع الحفاظ على الـ checkbox
    const showPassCheck = document.getElementById("showPass");
    const isChecked = showPassCheck ? showPassCheck.checked : false;
    document.querySelector('.show-pass').innerHTML = `<input type="checkbox" id="showPass" ${isChecked ? 'checked' : ''}> ${t.showPass}`;
    
    // إعادة ربط حدث النقر بعد إعادة إنشاء الـ checkbox
    attachShowPassEvent();
}

function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem("lang", currentLang);
    updatePageContent();
}

/* --- 3. تبديل وضع (دخول / تسجيل) --- */
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    const confirmField = document.getElementById("confirm-field");
    confirmField.style.display = isLoginMode ? "none" : "block";
    updatePageContent(); // لتحديث النصوص فوراً
}

/* --- 4. الوضع الليلي --- */
function darkMode() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    document.getElementById("darkbtn").innerText = isDark ? "🌙" : "☀️";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

/* --- 5. وظائف إظهار كلمة المرور والتحقق --- */
function attachShowPassEvent() {
    const showPass = document.getElementById("showPass");
    if(showPass) {
        showPass.onclick = function() {
            const passInput = document.getElementById("password");
            const confirmInput = document.getElementById("confirm-pass");
            const type = showPass.checked ? "text" : "password";
            if(passInput) passInput.type = type;
            if(confirmInput) confirmInput.type = type;
        };
    }
}

window.onload = function() {
    // تطبيق الثيم المحفوظ
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        document.getElementById("darkbtn").innerText = "🌙";
    }

    // تطبيق اللغة المحفوظة والنصوص
    updatePageContent();

    // برمجة زر الدخول الرئيسي
    const mainBtn = document.getElementById("mainBtn");
    mainBtn.onclick = function() {
        const email = document.getElementById("email").value;
        const msg = document.getElementById("msg");
        const t = translations[currentLang];

        if(email.trim() === "") {
            msg.style.color = "red";
            msg.innerText = t.emptyErr;
        } else {
            msg.style.color = "green";
            msg.innerText = isLoginMode ? t.loginSuccess : t.registerSuccess;
        }
    };
};

function goToCart() { window.location.href = "c.html"; }