class Parallax {
  constructor(element, options = {}) {
    this.element = element;
    this.speed = options.speed || 0.5;
    this.direction = options.direction || 'vertical';
    this.init();
  }
  init() {
    window.addEventListener('scroll', () => this.update());
    this.update();
  }
  update() {
    const rect = this.element.getBoundingClientRect();
    const scrolled = window.pageYOffset;
    if (this.direction === 'vertical') {
      this.element.style.transform = `translateY(${(rect.top + scrolled) * this.speed}px)`;
    } else {
      this.element.style.transform = `translateX(${(rect.top + scrolled) * this.speed}px)`;
    }
  }
  destroy() { window.removeEventListener('scroll', () => this.update()); }
}
export default Parallax;
