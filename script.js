document.addEventListener("DOMContentLoaded", function () {
    
    // 1. تحديد تاريخ انطلاق الفعالية (30 أبريل 2026)
    const countdownDate = new Date("April 30, 2026 18:30:00").getTime();

    // 2. تحديث العداد التنازلي كل ثانية
    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        // حساب الأيام، الساعات، الدقائق، والثواني
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // ربط العداد بالعنصر الموجود في الصفحة
        const timerElement = document.getElementById("countdown-timer");
        
        if (timerElement) {
            if (distance < 0) {
                timerElement.innerHTML = "بدأت شعفة الآن! حياكم الله";
            } else {
                //عرض العداد 
                timerElement.innerHTML = `${days} يوم و ${hours} ساعة و ${minutes} دقيقة و ${seconds} ثانية`;
            }
        }
    };

    // تشغيل العداد فوراً وتكراره كل ثانية
    updateCountdown();
    setInterval(updateCountdown, 1000);

    
});