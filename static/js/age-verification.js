document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, находимся ли мы на странице входа или регистрации (ищем поля пароля)
    const isAuthPage = document.querySelector('input[type="password"]');
    const isVerified = sessionStorage.getItem('age_verified');

    if (!isAuthPage || isVerified) return; // Если это не вход/регистрация или уже проверен — выходим

    // Создаем модальное окно
    const modalHtml = `
        <div id="age-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: flex; justify-content: center; align-items: center; z-index: 99999; backdrop-filter: blur(5px);">
            <div style="background: var(--bg-surface); padding: 2rem; border-radius: 12px; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.5); border: 1px solid var(--accent);">
                <h2 style="color: var(--accent-bright); margin-top: 0; border: none; font-size: 1.5rem;">Проверка возраста</h2>
                <p style="color: var(--text-primary); margin-bottom: 1.5rem;">Для использования сайта подтвердите, что вам есть 18 лет.</p>
                
                <input type="date" id="birthdate-input" style="width: 100%; padding: 10px; font-size: 1.1rem; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-surface-2); color: var(--text-primary); margin-bottom: 1rem;">
                
                <div id="age-error" style="color: #ff4d4d; font-size: 0.9rem; margin-bottom: 1rem; display: none;"></div>
                
                <button type="button" id="check-age-btn" class="btn" style="width: 100%;">Подтвердить</button>
            </div>
        </div>
    `;

    // Вставляем модалку в конец body
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const birthdateInput = document.getElementById('birthdate-input');
    const checkBtn = document.getElementById('check-age-btn');
    const errorDiv = document.getElementById('age-error');
    const modal = document.getElementById('age-modal');

    checkBtn.addEventListener('click', () => {
        const val = birthdateInput.value;
        if (!val) {
            errorDiv.textContent = 'Пожалуйста, выберите дату рождения.';
            errorDiv.style.display = 'block';
            return;
        }

        const birthDate = new Date(val);
        const today = new Date();

        // Считаем возраст
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        // Определяем день недели
        const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
        const dayOfWeek = days[birthDate.getDay()];

        if (age >= 18) {
            // Взрослый
            alert(`Доступ разрешен. Вы родились в: ${dayOfWeek}.`);
            sessionStorage.setItem('age_verified', 'true'); // Запоминаем, что проверили
            modal.remove(); // Закрываем модалку
        } else {
            // Несовершеннолетний
            alert('ВНИМАНИЕ! Вам нет 18 лет. Для использования сайта необходимо разрешение родителей.');
            errorDiv.textContent = 'Доступ заблокирован. Попросите родителей войти с вами.';
            errorDiv.style.display = 'block';
            // Можно сделать редирект на главную или оставить окно висеть
        }
    });
});