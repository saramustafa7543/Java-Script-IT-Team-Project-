function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
return `rgb(${r}, ${g}, ${b})`;
}

function createColorBox(color) {
const box = document.createElement('div');
box.classList.add('box');
box.style.background = color;
box.textContent = color;

box.addEventListener('click', () => {
    navigator.clipboard.writeText(color);
    alert('Color copied!');
});

return box;
}

function generatePalette() {
const palette = document.getElementById('palette');
palette.innerHTML = "";

for (let i = 0; i < 5; i++) {
    const color = getRandomColor();
    const box = createColorBox(color);
    palette.appendChild(box);
}
}