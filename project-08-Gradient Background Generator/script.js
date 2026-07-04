const generateBtn = document.getElementById('generate-btn');
const cssCode = document.getElementById('css-code');

function getRandomColor() {
  const chars = '0123456789abcdef';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += chars[Math.floor(Math.random() * 16)];
  }
  return color;
}

function generateGradient() {
  const color1 = getRandomColor();
  const color2 = getRandomColor();

  const gradientString = `linear-gradient(to right, ${color1}, ${color2})`;
  const fullCssText = `background: ${gradientString};`;

  document.body.style.background = gradientString;
  cssCode.innerText = fullCssText;
}

generateBtn.addEventListener('click', generateGradient);
