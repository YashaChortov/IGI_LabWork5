document.addEventListener('DOMContentLoaded', () => {
    // Находим все карточки товаров на странице
    const cards = document.querySelectorAll('.product-card');

    // Максимальный угол наклона (в градусах)
    const maxTilt = 10;

    cards.forEach(card => {
        // При движении мыши над карточкой
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();

            // Вычисляем положение курсора относительно центра карточки
            // от -0.5 до 0.5
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            // Вычисляем углы наклона
            const rotateX = (y * maxTilt * -1).toFixed(2); // Инвертируем, чтобы было естественно
            const rotateY = (x * maxTilt).toFixed(2);

            // Применяем трансформацию
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            // Передаем координаты для блика (CSS-переменные)
            card.style.setProperty('--mouse-x', `${(e.clientX - rect.left)}px`);
            card.style.setProperty('--mouse-y', `${(e.clientY - rect.top)}px`);
        });

        // Когда мышь уходит с карточки — плавно возвращаем в исходное положение
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            // Убираем блик
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
        });
    });
});