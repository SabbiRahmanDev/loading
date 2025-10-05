const cursor = document.querySelector('.cursor');
const heading = document.querySelector('h1');

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;
const speed = 0.12; // smooth follow delay

function animate() {
  currentX += (mouseX - currentX) * speed;
  currentY += (mouseY - currentY) * speed;
  cursor.style.left = `${currentX - cursor.offsetWidth / 2}px`;
  cursor.style.top = `${currentY - cursor.offsetHeight / 2}px`;
  requestAnimationFrame(animate);
}

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

heading.addEventListener('mouseenter', () => {
  cursor.classList.add('active');
});

heading.addEventListener('mouseleave', () => {
  cursor.classList.remove('active');
});

animate();
// ---------- Loader control ----------
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
  }, 1500); // loader show time (1.5s)
});
