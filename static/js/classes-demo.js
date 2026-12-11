// ==========================================
// ВАРИАНТ 1: ФУНКЦИОНАЛЬНЫЙ СТИЛЬ (ПРОТОТИПЫ)
// ==========================================

// Базовый класс (Ученик)
function Student(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
}

// Метод 1: Геттер (получение полного имени)
Student.prototype.getName = function() {
    return `${this.firstName} ${this.lastName}`;
};

// Метод 2: Сеттер (изменение имени)
Student.prototype.setName = function(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
};

// Метод 3: Добавление объекта с использованием формы
Student.prototype.addFromForm = function(data) {
    this.setName(data.firstName, data.lastName);
};

// Метод 4: Вывод на страницу всех объектов в массиве
Student.prototype.renderAll = function(array, container) {
    container.innerHTML = '<h4>Все ученики (Базовый класс):</h4>';
    array.forEach(s => {
        container.innerHTML += `<p>${s.getName()}</p>`;
    });
};

// Метод 5: Вывод результата на страницу
Student.prototype.renderResult = function(array, container) {
    container.innerHTML = '<p>Базовый класс не имеет оценок для анализа.</p>';
};

// Класс-наследник (Ученик с оценками)
function GradedStudent(firstName, lastName, phys, math, lit) {
    Student.call(this, firstName, lastName); // Вызов конструктора родителя
    this.phys = phys;
    this.math = math;
    this.lit = lit;
}

// Настройка прототипного наследования
GradedStudent.prototype = Object.create(Student.prototype);
GradedStudent.prototype.constructor = GradedStudent;

// Переопределяем метод добавления
GradedStudent.prototype.addFromForm = function(data) {
    this.setName(data.firstName, data.lastName);
    this.phys = data.phys;
    this.math = data.math;
    this.lit = data.lit;
};

// Переопределяем метод вывода всех
GradedStudent.prototype.renderAll = function(array, container) {
    container.innerHTML = '<h4>Все ученики (с оценками):</h4>';
    array.forEach(s => {
        container.innerHTML += `<p>${s.getName()} | Физика: ${s.phys}, Математика: ${s.math}, Литература: ${s.lit}</p>`;
    });
};

// Переопределяем метод вывода результата (алгоритм)
GradedStudent.prototype.renderResult = function(array, container) {
    // Фильтруем учеников с оценками >= 4 по всем предметам
    const excellent = array.filter(s => s.phys >= 8 && s.math >= 8 && s.lit >= 8);

    container.innerHTML = '<h4>Результат отбора:</h4>';
    if (excellent.length === 0) {
        container.innerHTML += '<p>Нет учеников с оценками не ниже 8 по всем предметам.</p>';
    } else {
        container.innerHTML += '<p>Ученики, имеющие оценки не ниже 8 по всем предметам:</p><ul>';
        excellent.forEach(s => {
            container.innerHTML += `<li><strong>${s.getName()}</strong></li>`;
        });
        container.innerHTML += '</ul>';
    }
};


// ==========================================
// ВАРИАНТ 2: ES6 КЛАССЫ (CLASS / EXTENDS)
// ==========================================

class ES6Student {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getName() { return `${this.firstName} ${this.lastName}`; } // 1. Геттер
    setName(firstName, lastName) { this.firstName = firstName; this.lastName = lastName; } // 2. Сеттер
    addFromForm(data) { this.setName(data.firstName, data.lastName); } // 3. Добавление
    renderAll(array, container) { // 4. Вывод всех
        container.innerHTML = '<h4>Все ученики (Базовый класс):</h4>';
        array.forEach(s => { container.innerHTML += `<p>${s.getName()}</p>`; });
    }
    renderResult(array, container) { // 5. Вывод результата
        container.innerHTML = '<p>Базовый класс не имеет оценок для анализа.</p>';
    }
}

class ES6GradedStudent extends ES6Student {
    constructor(firstName, lastName, phys, math, lit) {
        super(firstName, lastName);
        this.phys = phys;
        this.math = math;
        this.lit = lit;
    }
    // Переопределение 3-го метода
    addFromForm(data) {
        super.setName(data.firstName, data.lastName);
        this.phys = data.phys;
        this.math = data.math;
        this.lit = data.lit;
    }
    // Переопределение 4-го метода
    renderAll(array, container) {
        container.innerHTML = '<h4>Все ученики (с оценками):</h4>';
        array.forEach(s => {
            container.innerHTML += `<p>${s.getName()} | Физика: ${s.phys}, Математика: ${s.math}, Литература: ${s.lit}</p>`;
        });
    }
    // Переопределение 5-го метода
    renderResult(array, container) {
        const excellent = array.filter(s => s.phys >= 8 && s.math >= 8 && s.lit >= 8);
        container.innerHTML = '<h4>Результат отбора:</h4>';
        if (excellent.length === 0) {
            container.innerHTML += '<p>Нет учеников с оценками не ниже 8 по всем предметам.</p>';
        } else {
            container.innerHTML += '<p>Ученики, имеющие оценки не ниже 8 по всем предметам:</p><ul>';
            excellent.forEach(s => {
                container.innerHTML += `<li><strong>${s.getName()}</strong></li>`;
            });
            container.innerHTML += '</ul>';
        }
    }
}


// ==========================================
// ИНИЦИАЛИЗАЦИЯ И ОБРАБОТКА ФОРМ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация массивов с тестовыми данными
    const protoArray = [
        new GradedStudent('Иван', 'Иванов', 5, 4, 5),
        new GradedStudent('Петр', 'Петров', 3, 10, 8),
        new GradedStudent('Анна', 'Сидорова', 9, 10, 8)
    ];

    const es6Array = [
        new ES6GradedStudent('Иван', 'Иванов', 5, 4, 5),
        new GradedStudent('Петр', 'Петров', 3, 10, 8),
        new GradedStudent('Анна', 'Сидорова', 9, 10, 8)
    ];

    // --- Обработчики для прототипов ---
    const protoForm = document.getElementById('proto-form');
    if (protoForm) {
        document.getElementById('proto-add').addEventListener('click', () => {
            if(!protoForm.checkValidity()) return protoForm.reportValidity();
            const data = {
                firstName: document.getElementById('proto-fname').value,
                lastName: document.getElementById('proto-lname').value,
                phys: parseInt(document.getElementById('proto-phys').value),
                math: parseInt(document.getElementById('proto-math').value),
                lit: parseInt(document.getElementById('proto-lit').value)
            };
            const newStudent = new GradedStudent();
            newStudent.addFromForm(data); // Используем метод 3
            protoArray.push(newStudent);
            protoForm.reset();
        });

        document.getElementById('proto-render-all').addEventListener('click', () => {
            // Создаем временный объект для вызова метода из прототипа
            const temp = new GradedStudent();
            temp.renderAll(protoArray, document.getElementById('proto-output')); // Используем метод 4
        });

        document.getElementById('proto-render-res').addEventListener('click', () => {
            const temp = new GradedStudent();
            temp.renderResult(protoArray, document.getElementById('proto-output')); // Используем метод 5
        });
    }

    // --- Обработчики для ES6 ---
    const es6Form = document.getElementById('es6-form');
    if (es6Form) {
        document.getElementById('es6-add').addEventListener('click', () => {
            if(!es6Form.checkValidity()) return es6Form.reportValidity();
            const data = {
                firstName: document.getElementById('es6-fname').value,
                lastName: document.getElementById('es6-lname').value,
                phys: parseInt(document.getElementById('es6-phys').value),
                math: parseInt(document.getElementById('es6-math').value),
                lit: parseInt(document.getElementById('es6-lit').value)
            };
            const newStudent = new ES6GradedStudent();
            newStudent.addFromForm(data);
            es6Array.push(newStudent);
            es6Form.reset();
        });

        document.getElementById('es6-render-all').addEventListener('click', () => {
            const temp = new ES6GradedStudent();
            temp.renderAll(es6Array, document.getElementById('es6-output'));
        });

        document.getElementById('es6-render-res').addEventListener('click', () => {
            const temp = new ES6GradedStudent();
            temp.renderResult(es6Array, document.getElementById('es6-output'));
        });
    }
});