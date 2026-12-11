document.addEventListener('DOMContentLoaded', () => {
    // Ищем контейнер с товарами (класс из твоего catalog.css)
    const grid = document.querySelector('.catalog-grid');
    if (!grid) return;

    // Получаем все карточки товаров
    const items = [...grid.children];
    if (items.length === 0) return;

    const perPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(items.length / perPage);

    // Ищем или создаем контейнер для пагинации
    let pagination = document.getElementById('catalog-pagination');
    if (!pagination) {
        pagination = document.createElement('div');
        pagination.id = 'catalog-pagination';
        pagination.className = 'pagination';
        // Вставляем пагинацию сразу после сетки товаров
        grid.parentNode.insertBefore(pagination, grid.nextSibling);
    }

    function render() {
        // Показываем только элементы текущей страницы
        items.forEach((item, index) => {
            if (index >= (currentPage - 1) * perPage && index < currentPage * perPage) {
                item.style.display = ''; // Возвращаем стандартное отображение
            } else {
                item.style.display = 'none'; // Скрываем
            }
        });

        // Отрисовываем кнопки
        pagination.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement('button');
            btn.textContent = i;
            btn.className = i === currentPage ? 'active' : '';
            btn.addEventListener('click', () => {
                currentPage = i;
                render();
                // Плавно скроллим к началу каталога при переключении
                window.scrollTo({ top: grid.offsetTop - 100, behavior: 'smooth' });
            });
            pagination.appendChild(btn);
        }
    }

    // Первый запуск
    render();
});