// 1. قاموس الترجمة الشامل لكل عناصر الصفحة
const translations = {
    ar: {
        title: "Novella | سلة المشتريات",
        home: "الرئيسية",
        books: "الكتب",
        cat: "التصنيفات",
        about: "من نحن",
        contact: "تواصل معنا",
        login: "تسجيل الدخول",
        cartTitle: "🛒 سلة المشتريات",
        total: "الإجمالي: ",
        currency: "ريال",
        payment: "طريقة الدفع",
        cash: "💵 كاش عند الاستلام",
        back: "العودة للمتجر",
        footer: "©️ جميع الحقوق محفوظة - Novella",
        empty: "السلة فارغة",
        remove: "حذف",
        langBtn: "🌐 EN"
    },
    en: {
        title: "Novella | Cart",
        home: "Home",
        books: "Books",
        cat: "Categories",
        about: "About Us",
        contact: "Contact Us",
        login: "Login",
        cartTitle: "🛒 Shopping Cart",
        total: "Total: ",
        currency: "SAR",
        payment: "Payment Method",
        cash: "💵 Cash on Delivery",
        back: "Back to Shop",
        footer: "©️ All rights reserved - Novella",
        empty: "Cart is empty",
        remove: "Remove",
        langBtn: "🌐 AR"
    }
};

// 2. جلب حالة السلة واللغة من الذاكرة
let cart = JSON.parse(localStorage.getItem('novellaCart')) || [];
let currentLang = localStorage.getItem('novellaLang') || 'ar';

// 3. وظيفة تطبيق الترجمة على كامل الواجهة
function applyTranslations() {
    const t = translations[currentLang];
    
    // ضبط اتجاه الصفحة
    const html = document.getElementById('htmlTag');
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    html.lang = currentLang;

    // تحديث النصوص
    document.getElementById('page-title').innerText = t.title;
    document.getElementById('nav-home').innerText = t.home;
    document.getElementById('nav-books').innerText = t.books;
    document.getElementById('nav-cat').innerText = t.cat;
    document.getElementById('nav-about').innerText = t.about;
    document.getElementById('nav-contact').innerText = t.contact;
    document.getElementById('nav-login').innerText = t.login;
    document.getElementById('cart-title').innerText = t.cartTitle;
    document.getElementById('payment-title').innerText = t.payment;
    document.getElementById('cash-btn').innerText = t.cash;
    document.getElementById('back-btn').innerText = t.back;
    document.getElementById('footer-text').innerText = t.footer;
    document.getElementById('langbtn').innerText = t.langBtn;
}

// 4. وظيفة عرض محتويات السلة
function displayCart() {
    const cartContainer = document.getElementById('cartItems');
    const totalDisplay = document.getElementById('totalPrice');
    const t = translations[currentLang];
    let total = 0;
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `<div style="text-align:center; padding:20px;">${t.empty}</div>`;
        totalDisplay.innerText = `${t.total} 0 ${t.currency}`;
        return;
    }

    cart.forEach((item, index) => {
        let price = Number(item.price) || 0;
        total += price;
        cartContainer.innerHTML += `
            <div class="cart-item" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding:10px; border-bottom:1px solid #eee;">
                <span>${currentLang === 'ar' ? item.name : (item.enName || item.name)} - ${price} ${t.currency}</span>
                <button onclick="removeFromCart(${index})" style="background:red; color:white; border:none; padding:5px 10px; border-radius:3px; cursor:pointer;">${t.remove}</button>
            </div>`;
    });
    totalDisplay.innerText = `${t.total} ${total} ${t.currency}`;
}

// 5. تبديل اللغة
function toggleLang() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('novellaLang', currentLang);
    applyTranslations();
    displayCart();
}

// 6. الوضع الليلي
function darkMode() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('novellaDark', isDark);
    document.getElementById('darkbtn').innerText = isDark ? "🌙" : "☀️";
}

// 7. حذف وإتمام طلب
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('novellaCart', JSON.stringify(cart));
    displayCart();
}

function pay(method) {
    if (cart.length === 0) {
        alert(currentLang === 'ar' ? "سلتك فارغة!" : "Your cart is empty!");
        return;
    }
    const msg = currentLang === 'ar' ? "✅ تم استلام طلبك، شكراً لك!" : "✅ Order received, thank you!";
    alert(msg);
    cart = [];
    localStorage.setItem('novellaCart', JSON.stringify(cart));
    displayCart();
}

function goToCart() { location.href = 'c.html'; }

// تشغيل الوظائف عند فتح الصفحة
window.onload = () => {
    if (localStorage.getItem('novellaDark') === 'true') {
        document.body.classList.add('dark');
        document.getElementById('darkbtn').innerText = "🌙";
    }
    applyTranslations();
    displayCart();
};