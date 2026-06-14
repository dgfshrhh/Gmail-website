// ========== تهيئة مكتبة EmailJS ==========
// تم وضع الـ Public Key الخاص بكِ هنا لربط الموقع بحسابكِ بشكل آمن
emailjs.init("0LcHc_AFJfiolSZ7-");

// ========== إعدادات المسؤول ==========
let adminEmail = '';

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const savedEmail = localStorage.getItem('adminEmail');
    if (savedEmail) {
        adminEmail = savedEmail;
        // إخفاء قسم الإعدادات بعد تعيين البريد
        document.getElementById('adminSection').style.display = 'none';
    }
});

// دالة لحفظ البريد الإلكتروني للمسؤول
function setAdminEmail() {
    const email = document.getElementById('adminEmail').value.trim();
    if (!validateEmail(email)) {
        showAlert('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    adminEmail = email;
    localStorage.setItem('adminEmail', email);
    document.getElementById('adminSection').style.display = 'none';
    showAlert('تم تعيين البريد الإلكتروني بنجاح ✅', 'success');
}

// التحقق من صحة الإيميل
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========== معالجة نموذج التسجيل ==========
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // التحقق من وجود بريد المسؤول
    if (!adminEmail) {
        showAlert('يرجى أولاً تعيين بريد المسؤول في القسم السفلي', 'error');
        return;
    }

    // جمع البيانات من حقول الإدخال
    const formData = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        category: document.getElementById('category').value,
        reason: document.getElementById('reason').value.trim(),
        email: document.getElementById('email').value.trim() || 'غير مذكور'
    };

    // التحقق من صحة الحقول الأساسية
    if (!formData.name || !formData.phone || !formData.category || !formData.reason) {
        showAlert('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }

    // التحقق من رقم الهاتف (أرقام فقط، 10 أرقام تبدأ بـ 05)
    if (!/^05\d{8}$/.test(formData.phone)) {
        showAlert('رقم الهاتف غير صحيح (مثال: 0512345678)', 'error');
        return;
    }

    // إرسال البريد عبر EmailJS
    sendEmailToAdmin(formData);
});

// دالة إرسال البريد
function sendEmailToAdmin(data) {
    // معاملات القالب من EmailJS (المتغيرات التي ستُرسل للموقع)
    const templateParams = {
        to_email: adminEmail,
        user_name: data.name,
        user_phone: data.phone,
        user_category: data.category,
        user_reason: data.reason,
        user_email: data.email
    };

    // تم وضع الـ Service ID والـ Template ID الخاصين بكِ بنجاح هنا
    emailjs.send('service_tno665i', 'template_fb0hj8m', templateParams)
        .then(function(response) {
            showAlert('تم التسجيل بنجاح! سيتم التواصل معك قريباً ✅', 'success');
            document.getElementById('registrationForm').reset();
        }, function(error) {
            showAlert('حدث خطأ أثناء الإرسال. حاول مرة أخرى ⚠️', 'error');
            console.error('EmailJS error:', error);
        });
}

// دالة عرض التنبيهات للمستخدم
function showAlert(message, type) {
    const alertDiv = document.getElementById('alert');
    alertDiv.textContent = message;
    alertDiv.className = 'alert ' + type;
    alertDiv.style.display = 'block';

    // إخفاء التنبيه تلقائياً بعد 5 ثوان
    setTimeout(() => {
        alertDiv.style.display = 'none';
    }, 5000);
}