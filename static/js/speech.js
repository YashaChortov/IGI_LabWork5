// Web Speech API

document.addEventListener('DOMContentLoaded', function () {

    const synth = window.speechSynthesis;

    // Проверяем поддержку API
    if (!synth) {
        console.error('Web Speech API не поддерживается');
        return;
    }

    // Озвучивание товара
    document.addEventListener('click', function (event) {

        const button = event.target.closest('.speak-car');

        if (!button) return;

        // Останавливаем предыдущую речь
        synth.cancel();

        const text = button.dataset.speech;

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.lang = 'ru-RU';
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;

        synth.speak(utterance);

    });

    // Остановка речи
    document.addEventListener('click', function (event) {

        if (event.target.closest('.stop-speech')) {
            synth.cancel();
        }

    });

});