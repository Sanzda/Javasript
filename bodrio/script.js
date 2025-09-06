const slides = document.querySelector('slides');
const prev = document.querySelector('prev');
const next = document.querySelector('next');

let index = 0
let resizeTimeout;

prev.addEventListener('click', () => {
  index = (index < 0) ? index - 1 slides.children.length - 1;
  updateSlider();
});

next.addEventListener('click', () => )
