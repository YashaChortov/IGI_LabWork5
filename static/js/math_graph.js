
document.addEventListener('DOMContentLoaded', function () {

    const EPS = 1e-10;
    const MAX_ITERATIONS = 100000;

    const table = document.getElementById('mathTable');
    const canvas = document.getElementById('mathChart');

    if (!table || !canvas) return;

    // Вычисление arcsin(x) через степенной ряд
    function calculateSeries(x) {

        let sum = 0;
        let term = x;
        let n = 0;

        while (n < MAX_ITERATIONS) {

            sum += term;
            n++;

            const nextTerm = term * x * x *
                Math.pow(2 * n - 1, 2) /
                ((2 * n) * (2 * n + 1));

            if (Math.abs(nextTerm) < EPS) {
                break;
            }

            term = nextTerm;
        }

        return {
            value: sum,
            n: n
        };
    }

    // Формирование таблицы
    for (let i = -9; i <= 9; i++) {

        const x = i / 10;

        const result = calculateSeries(x);

        const exact = Math.asin(x);

        const error = Math.abs(result.value - exact);

        const row = document.createElement('tr');

        const values = [
            x.toFixed(1),
            result.n,
            result.value.toFixed(10),
            exact.toFixed(10),
            error.toExponential(4)
        ];

        values.forEach(function (value) {

            const cell = document.createElement('td');

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);
    }

    // Подготовка данных графиков
    const seriesData = [];
    const mathData = [];

    for (let i = -99; i <= 99; i++) {

        const x = i / 100;

        seriesData.push({
            x: x,
            y: calculateSeries(x).value
        });

        mathData.push({
            x: x,
            y: Math.asin(x)
        });
    }

    // Регистрация плагина аннотаций
    if (window.ChartAnnotation) {
        Chart.register(window.ChartAnnotation);
    }

    // Создание графика
    const chart = new Chart(canvas, {

        type: 'line',

        data: {
            datasets: [

                {
                    label: 'F(x) — разложение в ряд',
                    data: seriesData,
                    borderColor: '#2979ff',
                    backgroundColor: '#2979ff',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                },

                {
                    label: 'Math.asin(x) — точная функция',
                    data: mathData,
                    borderColor: '#ff4545',
                    backgroundColor: '#ff4545',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                }

            ]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: 'index',
                intersect: false
            },

            plugins: {

                legend: {
                    display: true,
                    position: 'top'
                },

                title: {
                    display: true,
                    text: 'График функции arcsin(x)'
                },

                tooltip: {
                    enabled: true
                },

                annotation: {

                    annotations: {

                        xAxis: {
                            type: 'line',
                            xMin: 0,
                            xMax: 0,
                            borderColor: '#777',
                            borderWidth: 2
                        },

                        yAxis: {
                            type: 'line',
                            yMin: 0,
                            yMax: 0,
                            borderColor: '#777',
                            borderWidth: 2
                        },

                        note: {
                            type: 'label',
                            xValue: 0.5,
                            yValue: 0.2,
                            content: [
                                'Сравнение функций',
                                'Погрешность стремится к нулю'
                            ],
                            backgroundColor: 'rgba(255, 220, 80, 0.9)',
                            color: '#222',
                            font: {
                                size: 11
                            },
                            padding: 6
                        }

                    }

                }

            },

            scales: {

                x: {
                    type: 'linear',
                    min: -1,
                    max: 1,

                    title: {
                        display: true,
                        text: 'x — значение аргумента'
                    },

                    grid: {
                        color: 'rgba(128,128,128,0.2)'
                    }
                },

                y: {

                    title: {
                        display: true,
                        text: 'F(x) — значение функции'
                    },

                    grid: {
                        color: 'rgba(128,128,128,0.2)'
                    }
                }

            }

        }

    });

    // Сохранение графика
    document
        .getElementById('saveMathChart')
        .addEventListener('click', function () {

            const link = document.createElement('a');

            link.download = 'arcsin_graph.png';

            link.href = chart.toBase64Image();

            link.click();

        });

});
