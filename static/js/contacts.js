class ContactsTable {
  constructor() {
    this.table = document.getElementById('contacts-table');
    if (!this.table) return;

    this.tbody = document.getElementById('contacts-tbody');
    this.rows = [...this.tbody.querySelectorAll('tr[data-id]')];
    this.filteredRows = [...this.rows];
    this.currentPage = 1;
    this.perPage = 3;
    this.sortColumn = null;
    this.sortAsc = true;

    this.filterInput = document.getElementById('filter-input');
    this.filterBtn = document.getElementById('filter-btn');
    this.pagination = document.getElementById('pagination');
    this.selectAll = document.getElementById('select-all');
    this.bonusBtn = document.getElementById('bonus-btn');
    this.bonusMessage = document.getElementById('bonus-message');
    this.detailBlock = document.getElementById('detail-block');
    this.preloader = document.getElementById('preloader');

    this.addBtn = document.getElementById('add-contact-btn');
    this.addForm = document.getElementById('add-contact-form');
    this.contactForm = document.getElementById('contact-form');
    this.cancelAdd = document.getElementById('cancel-add');
    this.validationMsg = document.getElementById('validation-message');
    this.submitBtn = this.contactForm?.querySelector('button[type="submit"]');

    this.init();
  }

  init() {
    this.loadFromStorage();
    this.bindSorting();
    this.bindFilter();
    this.bindRowClick();
    this.bindCheckboxes();
    this.bindBonus();
    this.bindAddForm();
    this.render();
  }

  // --- Управление прелоадером ЛР2 ---
  showPreloader() {
    if(this.preloader) this.preloader.style.display = 'flex';
  }
  hidePreloader() {
    if(this.preloader) this.preloader.style.display = 'none';
  }

  loadFromStorage() {
    const saved = JSON.parse(localStorage.getItem('customContacts') || '[]');
    saved.forEach(data => {
      const newRow = this.createRowHTML(data);
      this.rows.push(newRow);
    });
    this.filteredRows = [...this.rows];
  }

  saveToStorage(data) {
    const saved = JSON.parse(localStorage.getItem('customContacts') || '[]');
    saved.push(data);
    localStorage.setItem('customContacts', JSON.stringify(saved));
  }

  createRowHTML(data) {
    const newRow = document.createElement('tr');
    newRow.dataset.id = 'new-' + Date.now() + Math.random();
    newRow.dataset.full_name = data.full_name;
    newRow.dataset.description = data.description || '';
    newRow.dataset.phone = data.phone || '';
    newRow.dataset.email = data.email;

    const photoUrl = data.photo || 'https://i.pravatar.cc/150?u=' + Date.now();

    newRow.innerHTML = `
      <td><input type="checkbox" class="row-checkbox"></td>
      <td>${data.full_name}</td>
      <td><img src="${photoUrl}" alt="Фото"></td>
      <td>${data.description || '—'}</td>
      <td>${data.phone || '—'}</td>
      <td>${data.email}</td>
    `;
    return newRow;
  }

  bindSorting() {
    this.table.querySelectorAll('th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        this.showPreloader(); // Показываем прелоадер при сортировке

        setTimeout(() => {
            const col = th.dataset.sort;
            if (this.sortColumn === col) this.sortAsc = !this.sortAsc;
            else { this.sortColumn = col; this.sortAsc = true; }

            this.table.querySelectorAll('.sort-indicator').forEach(el => el.textContent = '');
            th.querySelector('.sort-indicator').textContent = this.sortAsc ? '▲' : '▼';

            this.filteredRows.sort((a, b) => {
              const aVal = (a.dataset[col] || '').toLowerCase();
              const bVal = (b.dataset[col] || '').toLowerCase();
              if (aVal < bVal) return this.sortAsc ? -1 : 1;
              if (aVal > bVal) return this.sortAsc ? 1 : -1;
              return 0;
            });
            this.currentPage = 1;
            this.render();
        }, 400); // Задержка для видимости прелоадера
      });
    });
  }

  bindFilter() {
    const doFilter = () => {
      this.showPreloader(); // Прелоадер при поиске

      setTimeout(() => {
          const query = this.filterInput.value.trim().toLowerCase();
          this.filteredRows = this.rows.filter(row => {
            const text = (row.dataset.full_name + ' ' + row.dataset.description + ' ' + row.dataset.phone + ' ' + row.dataset.email).toLowerCase();
            return text.includes(query);
          });
          this.currentPage = 1;
          this.render();
      }, 400);
    };
    this.filterBtn.addEventListener('click', doFilter);
    this.filterInput.addEventListener('keyup', e => { if (e.key === 'Enter') doFilter(); });
  }

  render() {
    // Прелоадер при рендере пагинации
    this.showPreloader();

    setTimeout(() => {
        const totalPages = Math.ceil(this.filteredRows.length / this.perPage) || 1;
        if (this.currentPage > totalPages) this.currentPage = totalPages;

        this.tbody.innerHTML = '';
        const start = (this.currentPage - 1) * this.perPage;
        const pageRows = this.filteredRows.slice(start, start + this.perPage);

        if (!pageRows.length) {
          this.tbody.innerHTML = '<tr><td colspan="6">Ничего не найдено</td></tr>';
        } else {
          pageRows.forEach(row => this.tbody.appendChild(row));
        }

        this.pagination.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
          const btn = document.createElement('button');
          btn.textContent = i;
          btn.classList.toggle('active', i === this.currentPage);
          btn.addEventListener('click', () => { this.currentPage = i; this.render(); });
          this.pagination.appendChild(btn);
        }
        this.hidePreloader();
    }, 300);
  }

  bindRowClick() {
    this.tbody.addEventListener('click', e => {
      const row = e.target.closest('tr[data-id]');
      if (!row || e.target.type === 'checkbox') return;
      this.detailBlock.style.display = 'block';

      const imgSrc = row.querySelector('img') ? row.querySelector('img').src : '';
      this.detailBlock.innerHTML = `
        <h3 style="margin-top:0;">${row.dataset.full_name}</h3>
        ${imgSrc ? `<img src="${imgSrc}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 10px;">` : ''}
        <p><strong>Описание:</strong> ${row.dataset.description || '—'}</p>
        <p><strong>Телефон:</strong> ${row.dataset.phone || '—'}</p>
        <p><strong>Почта:</strong> ${row.dataset.email}</p>
      `;
    });
  }

  bindCheckboxes() {
    this.selectAll.addEventListener('change', () => {
      this.tbody.querySelectorAll('.row-checkbox').forEach(cb => cb.checked = this.selectAll.checked);
    });
  }

  bindBonus() {
    this.bonusBtn.addEventListener('click', () => {
      // Собираем имена выбранных сотрудников
      const selected = [...this.tbody.querySelectorAll('.row-checkbox:checked')].map(cb => cb.closest('tr').dataset.full_name);

      if (!selected.length) {
        this.bonusMessage.textContent = 'Выберите хотя бы одного сотрудника.';
        this.bonusMessage.style.color = 'var(--accent)';
        return;
      }

      this.showPreloader(); // Показываем прелоадер
      this.bonusMessage.textContent = ''; // Очищаем старое сообщение

      setTimeout(() => {
          this.hidePreloader();
          this.bonusMessage.style.color = 'var(--success)'; // Зеленый цвет для успеха

          // Формируем фамилии через запятую
          let namesText = selected.join(', ');

          // Текст строго по заданию: указание фамилий премируемых в тексте
          this.bonusMessage.innerHTML = `Премия начислена следующим сотрудникам: <strong>${namesText}</strong>.`;
      }, 800); // Прелоадер крутится 0.8 секунды
    });
  }

  bindAddForm() {
    if (!this.addBtn) return;

    this.addBtn.addEventListener('click', () => this.addForm.classList.add('show'));
    this.cancelAdd.addEventListener('click', () => {
      this.addForm.classList.remove('show');
      this.contactForm.reset();
      this.validationMsg.textContent = '';
      this.submitBtn.disabled = true;
      this.contactForm.phone.classList.remove('invalid');
      this.contactForm.photo.classList.remove('invalid');
    });

    // МАСКА ТЕЛЕФОНА
    this.contactForm.phone.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length === 0) { e.target.value = ''; return; }

      if (val.startsWith('375')) val = '+' + val;
      else if (val.startsWith('80')) val = '+375' + val.substring(2);
      else if (val.startsWith('8')) val = '+375' + val.substring(1);
      else if (val.startsWith('29') || val.startsWith('33') || val.startsWith('44') || val.startsWith('25')) val = '+375' + val;

      let formatted = '';
      if (val.startsWith('+375')) {
          let rest = val.substring(4);
          formatted = '+375 ';
          if (rest.length > 0) formatted += '(' + rest.substring(0, 2) + ') ';
          if (rest.length > 2) formatted += rest.substring(2, 5) + '-';
          if (rest.length > 5) formatted += rest.substring(5, 7) + '-';
          if (rest.length > 7) formatted += rest.substring(7, 9);
      } else {
          formatted = val;
      }
      e.target.value = formatted;
      validate();
    });

    const validate = () => {
      const url = this.contactForm.photo.value.trim();
      const phone = this.contactForm.phone.value.trim();
      let valid = true;
      let msgs = [];

      if (url && !/^https?:\/\/.+\.(php|html|png|jpg|jpeg)(\?.*)?$/i.test(url)) {
        valid = false;
        msgs.push('URL должен начинаться с http:// и заканчиваться на .php, .html или быть картинкой (.png, .jpg)');
        this.contactForm.photo.classList.add('invalid');
      } else {
        this.contactForm.photo.classList.remove('invalid');
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phone && phoneDigits.length < 12) {
        valid = false;
        msgs.push('Введите телефон полностью');
        this.contactForm.phone.classList.add('invalid');
      } else {
        this.contactForm.phone.classList.remove('invalid');
      }

      const requiredFilled = this.contactForm.full_name.value.trim() && this.contactForm.email.value.trim();
      this.submitBtn.disabled = !(valid && requiredFilled);
      this.validationMsg.textContent = msgs.join('; ');
    };

    this.contactForm.addEventListener('input', validate);

    this.contactForm.addEventListener('submit', e => {
      e.preventDefault();
      this.showPreloader(); // Прелоадер при добавлении

      setTimeout(() => {
          const fd = new FormData(this.contactForm);
          const data = {
            full_name: fd.get('full_name'),
            photo: fd.get('photo'),
            description: fd.get('description'),
            phone: fd.get('phone'),
            email: fd.get('email')
          };

          this.saveToStorage(data);
          const newRow = this.createRowHTML(data);
          this.rows.push(newRow);
          this.filteredRows = [...this.rows];

          this.render();
          this.addForm.classList.remove('show');
          this.contactForm.reset();
          this.submitBtn.disabled = true;
      }, 600);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => new ContactsTable());