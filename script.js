
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const pageIndicator = document.getElementById('pageIndicator');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function updateSlider() {
  // Ocultar todas las diapositivas
  slides.forEach((slide, index) => {
    slide.classList.remove('active');
  });

  // Mostrar la diapositiva actual
  slides[currentSlide].classList.add('active');

  // Actualizar el número de página (ej. 1 / 12)
  pageIndicator.textContent = `${currentSlide + 1} / ${slides.length}`;

  // Mostrar u ocultar botones de flecha en la primera y última diapositiva
  if (currentSlide === 0) {
    prevBtn.style.visibility = 'hidden';
  } else {
    prevBtn.style.visibility = 'visible';
  }

  if (currentSlide === slides.length - 1) {
    nextBtn.style.visibility = 'hidden';
  } else {
    nextBtn.style.visibility = 'visible';
  }
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateSlider();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlider();
  }
}

// Inicializar la primera vista
updateSlider();

// Función para abrir/cerrar la carta de la Diapositiva 4
function toggleEnvelope(element) {
  element.classList.toggle('open');
}

// Abrir el modal con la imagen especial
function openImageModal() {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.add('active');
  }
}

// Cerrar el modal al tocar fuera o presionar la X
function closeImageModal() {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.remove('active');
  }
}