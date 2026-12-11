
document.addEventListener('DOMContentLoaded', function () {

    const elements = document.querySelectorAll('.product-card__reveal');

    // Если элементов нет, ничего не делаем
    if (!elements.length) return;

    // Проверяем поддержку анимации
    if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
    ) {
        elements.forEach(function (element) {
            element.classList.add('active');
        });
        return;
    }

    // Разрешаем CSS скрывать элементы
    document.documentElement.classList.add('js-scroll-ready');

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add('active');

                } else {

                    entry.target.classList.remove('active');

                }

            });

        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    elements.forEach(function (element) {
        observer.observe(element);
    });

});
