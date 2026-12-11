class Slider {
  constructor(element) {
    this.root = element;
    this.slides = [...this.root.querySelectorAll('.slide')];
    this.current = 0;
    this.loop = this.root.dataset.loop !== 'false';
    this.navs = this.root.dataset.navs !== 'false';
    this.pags = this.root.dataset.pags !== 'false';
    this.auto = this.root.dataset.auto !== 'false';
    this.delay = (parseInt(this.root.dataset.delay, 10) || 5) * 1000;
    this.stopHover = this.root.dataset.stopHover === 'true';

    this.prevBtn = this.root.querySelector('.slider-prev');
    this.nextBtn = this.root.querySelector('.slider-next');
    this.pagination = this.root.querySelector('.slider-pagination');
    this.counter = this.root.querySelector('.slider-counter');

    this.timer = null;
    this.hovered = false;

    this.init();
  }

  init() {
    if (!this.slides.length) return;
    if (!this.navs) {
      if (this.prevBtn) this.prevBtn.style.display = 'none';
      if (this.nextBtn) this.nextBtn.style.display = 'none';
    }
    if (!this.pags) {
      if (this.pagination) this.pagination.style.display = 'none';
    }
    this.buildPagination();
    this.bindEvents();
    this.goTo(0);
    if (this.auto) this.startAuto();
  }

  buildPagination() {
    if (!this.pagination) return;
    this.pagination.innerHTML = '';
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.addEventListener('click', () => this.goTo(i));
      this.pagination.appendChild(dot);
    });
  }

  bindEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }
    if (this.stopHover) {
      this.root.addEventListener('mouseenter', () => { this.hovered = true; });
      this.root.addEventListener('mouseleave', () => { this.hovered = false; });
    }
    this.slides.forEach(slide => {
      slide.addEventListener('click', () => {
        const link = slide.dataset.link;
        if (link) window.location.href = link;
      });
    });
  }

  goTo(index) {
    if (index < 0) index = this.loop ? this.slides.length - 1 : 0;
    if (index >= this.slides.length) index = this.loop ? 0 : this.slides.length - 1;
    this.current = index;
    this.slides.forEach((s, i) => {
      s.style.display = i === index ? 'block' : 'none';
    });
    this.updatePagination();
    this.updateCounter();
  }

  next() {
    this.goTo(this.current + 1);
  }

  prev() {
    this.goTo(this.current - 1);
  }

  updatePagination() {
    if (!this.pagination) return;
    [...this.pagination.children].forEach((dot, i) => {
      dot.classList.toggle('active', i === this.current);
    });
  }

  updateCounter() {
    if (this.counter) {
      this.counter.textContent = `${this.current + 1} / ${this.slides.length}`;
    }
  }

  startAuto() {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (this.stopHover && this.hovered) return;
      this.next();
    }, this.delay);
  }

  stopAuto() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.slider').forEach(el => new Slider(el));
});