function toggleLanguage() {
    // الحصول على وسم body
    const body = document.body; 
    
    // تحديد جميع العناصر الإنجليزية
    const enElements = document.querySelectorAll('.about-en, .portfolio-en, .services-en, .contact-en, .tagline-en, .item-en');
    // تحديد جميع العناصر العربية
    const arElements = document.querySelectorAll('.about-ar, .portfolio-ar, .services-ar, .contact-ar, .tagline-ar, .item-ar');

    // التحقق مما إذا كانت الصفحة حاليًا باللغة العربية (لها الكلاس 'arabic')
    if (body.classList.contains('arabic')) {
        // التحويل إلى الإنجليزية: إزالة كلاس 'arabic' وإظهار العناصر الإنجليزية
        body.classList.remove('arabic');
        enElements.forEach(el => el.style.display = 'block');
        arElements.forEach(el => el.style.display = 'none');
    } else {
        // التحويل إلى العربية: إضافة كلاس 'arabic' وإظهار العناصر العربية
        body.classList.add('arabic');
        enElements.forEach(el => el.style.display = 'none');
        arElements.forEach(el => el.style.display = 'block');
    }
}
