
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("vinForm");
    const vinInput = document.getElementById("vinInput");
    const button = document.getElementById("vinButton");

    const status = document.getElementById("vinStatus");
    const result = document.getElementById("vinResult");
    const resultData = document.getElementById("vinResultData");

    // Если на странице нет формы, прекращаем выполнение
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Получаем VIN и переводим буквы в верхний регистр
        const vin = vinInput.value.trim().toUpperCase();

        // Проверяем формат VIN
        const vinPattern = /^[A-HJ-NPR-Z0-9]{17}$/;

        if (!vinPattern.test(vin)) {
            status.textContent =
                "Ошибка: VIN должен содержать 17 символов. Буквы I, O и Q не допускаются.";

            result.hidden = true;
            return;
        }

        // Показываем состояние загрузки
        button.disabled = true;
        button.textContent = "Проверка...";
        status.textContent = "Отправка запроса к NHTSA...";
        result.hidden = true;
        resultData.innerHTML = "";

        try {
            // Формируем адрес внешнего API
            const apiUrl =
                `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/${vin}?format=json`;

            // Отправляем HTTP-запрос
            const response = await fetch(apiUrl);

            // Проверяем HTTP-ответ
            if (!response.ok) {
                throw new Error("Сервер API вернул ошибку");
            }

            // Получаем JSON
            const data = await response.json();

            // Извлекаем результат
            const vehicle = data.Results && data.Results[0];

            if (!vehicle) {
                throw new Error("Информация об автомобиле не найдена");
            }

            // Проверяем код ошибки самого декодирования VIN
            if (vehicle.ErrorCode && vehicle.ErrorCode !== "0") {
                status.textContent =
                    "API вернул предупреждение или ошибку: " +
                    (vehicle.ErrorText || vehicle.ErrorCode);

                // При этом ниже всё равно покажем доступные данные
            } else {
                status.textContent = "Данные успешно получены из NHTSA.";
            }

            // Поля, которые будем отображать
            const fields = [
                ["VIN", vehicle.VIN],
                ["Марка", vehicle.Make],
                ["Модель", vehicle.Model],
                ["Год выпуска", vehicle.ModelYear],
                ["Тип кузова", vehicle.BodyClass],
                ["Количество цилиндров", vehicle.EngineCylinders],
                ["Тип топлива", vehicle.FuelTypePrimary],
                ["Тип привода", vehicle.DriveType],
                ["Производитель", vehicle.Manufacturer]
            ];

            // Создаём HTML-элементы для результата
            fields.forEach(function ([label, value]) {
                if (value && value !== "Not Applicable") {
                    const row = document.createElement("div");
                    row.className = "vin-checker__row";

                    const title = document.createElement("strong");
                    title.textContent = label + ":";

                    const text = document.createElement("span");
                    text.textContent = value;

                    row.appendChild(title);
                    row.appendChild(text);

                    resultData.appendChild(row);
                }
            });

            if (!resultData.hasChildNodes()) {
                status.textContent =
                    "API не вернуло доступных характеристик для этого VIN.";
            }

            result.hidden = false;

        } catch (error) {
            console.error("Ошибка VIN API:", error);

            status.textContent =
                "Не удалось получить данные. Проверьте подключение к интернету и попробуйте ещё раз.";

            result.hidden = true;

        } finally {
            // Возвращаем кнопку в исходное состояние
            button.disabled = false;
            button.textContent = "Проверить";
        }
    });
});
