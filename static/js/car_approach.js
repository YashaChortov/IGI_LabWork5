
/* =====================================================
   ПРИБЛИЖЕНИЕ АВТОМОБИЛЯ ПРИ ПРОКРУТКЕ СТРАНИЦЫ
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

    const scene = document.getElementById('carApproach');

    if (!scene) return;

    const car = scene.querySelector('.car-approach__car');

    if (!car) return;

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
        car.style.transform =
            'translate(-50%, -50%) scale(1)';
        return;
    }

    let ticking = false;

    function updateCar() {

        const rect = scene.getBoundingClientRect();

        // Длина прокрутки внутри сцены
        const scrollDistance = rect.height - window.innerHeight;

        if (scrollDistance <= 0) return;

        // Прогресс от 0 до 1
        let progress = -rect.top / scrollDistance;

        progress = Math.max(0, Math.min(1, progress));

        // Начальный и конечный размеры автомобиля
        const startScale = 0.25;
        const endScale = 1.35;

        // Плавное увеличение
        const scale =
            startScale + (endScale - startScale) * progress;

        // Автомобиль постепенно приближается к переднему плану
        const startY = -45;
        const endY = 65;

        const translateY =
            startY + (endY - startY) * progress;

        // Применяем трансформацию
        car.style.transform =
            `translate(-50%, -50%) translateY(${translateY}px) scale(${scale})`;

        ticking = false;
    }

    function requestUpdate() {

        if (!ticking) {
            window.requestAnimationFrame(updateCar);
            ticking = true;
        }

    }

    // Обновление при прокрутке
    window.addEventListener('scroll', requestUpdate, {
        passive: true
    });

    // Обновление при изменении размера окна
    window.addEventListener('resize', requestUpdate);

    // Начальная установка
    updateCar();

});
