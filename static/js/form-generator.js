document.addEventListener('DOMContentLoaded', () => {
    const enableCheckbox = document.getElementById('enable-generator');
    const panel = document.getElementById('generator-panel');
    const createBtn = document.getElementById('create-element-btn');
    const output = document.getElementById('generated-elements');

    if (!enableCheckbox) return; // Защита, если элемент не найден

    // Загрузка сохраненных элементов
    loadElements();

    // Показ панели
    enableCheckbox.addEventListener('change', () => {
        panel.style.display = enableCheckbox.checked ? 'block' : 'none';
    });

    // Создание
    createBtn.addEventListener('click', () => {
        const attrs = {
            name: document.getElementById('attr-name').value.trim(),
            placeholder: document.getElementById('attr-placeholder').value.trim(),
            maxlength: document.getElementById('attr-maxlength').value.trim(),
            minlength: document.getElementById('attr-minlength').value.trim(),
            pattern: document.getElementById('attr-pattern').value.trim(),
            required: document.getElementById('attr-required').checked
        };

        let inputHtml = '<input type="password"';
        if (attrs.name) inputHtml += ` name="${attrs.name}"`;
        if (attrs.placeholder) inputHtml += ` placeholder="${attrs.placeholder}"`;
        if (attrs.maxlength) inputHtml += ` maxlength="${attrs.maxlength}"`;
        if (attrs.minlength) inputHtml += ` minlength="${attrs.minlength}"`;
        if (attrs.pattern) inputHtml += ` pattern="${attrs.pattern}"`;
        if (attrs.required) inputHtml += ` required`;
        inputHtml += '>';

        addElementToDOM(inputHtml);
        saveElements();
    });

    function addElementToDOM(inputHtml) {
        const wrapper = document.createElement('div');
        wrapper.style.cssText = 'display: flex; align-items: center; gap: 15px; padding: 1rem; background: var(--bg-surface-2); border: 1px solid var(--border); border-radius: 8px;';

        wrapper.innerHTML = `
            <div style="flex: 1;">${inputHtml}</div>
            <button type="button" class="btn" style="background: #c9354b; color: white; border: none; padding: 0.5rem 1rem;">Удалить</button>
        `;

        wrapper.querySelector('button').addEventListener('click', () => {
            wrapper.remove();
            saveElements();
        });

        output.appendChild(wrapper);
    }

    function saveElements() {
        const elements = [];
        output.querySelectorAll('input[type="password"]').forEach(input => {
            elements.push(input.outerHTML);
        });
        localStorage.setItem('generatedPasswordInputs', JSON.stringify(elements));
    }

    function loadElements() {
        const saved = JSON.parse(localStorage.getItem('generatedPasswordInputs') || '[]');
        saved.forEach(html => addElementToDOM(html));
    }
});