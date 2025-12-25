// نجيب العنصر اللي اسمه container من صفحة HTML
const container = document.querySelector('.container');

// نجيب زر التسجيل (Register) من الصفحة
const registerBtn = document.querySelector('.register-btn');

// نجيب زر تسجيل الدخول (Login) من الصفحة
const loginBtn = document.querySelector('.login-btn');

// لما المستخدم يضغط على زر Register
registerBtn.addEventListener('click', () => {

    // نضيف كلاس اسمه active للـ container
    // عادةً الكلاس هذا يُستخدم في CSS باش يشغل أنيميشن أو يبدل الواجهة
    container.classList.add('active');

});

// لما المستخدم يضغط على زر Login
loginBtn.addEventListener('click', () => {

    // نشيل كلاس active من الـ container
    // يرجّع الواجهة لحالة تسجيل الدخول
    container.classList.remove('active');

});