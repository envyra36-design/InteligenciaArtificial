const modal = document.querySelector('.modal');
const openBtn = document.querySelector('.open-modal');
const closeBtn = document.querySelector('.close-modal');
const layers = document.querySelectorAll('.depth-layer');
const backdrop = document.querySelector('.modal-backdrop');

// Abrir modal
openBtn.onclick = () => {
  modal.classList.add('show');
  layers.forEach(l => l.style.opacity = "1");
  backdrop.style.opacity = "1";
};

// Cerrar modal
closeBtn.onclick = () => {
  modal.classList.remove('show');
  layers.forEach(l => l.style.opacity = "0");
  backdrop.style.opacity = "0";
};

// Parallax del modal
window.addEventListener("mousemove", (e) => {
  if (!modal.classList.contains("show")) return;

  const x = (e.clientX - window.innerWidth / 2) / 50;
  const y = (e.clientY - window.innerHeight / 2) / 50;

  modal.style.transform = 
    `translate(-50%, -50%) translate(${x}px, ${y}px) scale(1)`;
});
