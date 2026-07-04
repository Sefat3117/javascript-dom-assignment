const textInput = document.getElementById('text-input');
const textPreview = document.getElementById('text-preview');

textPreview.classList.add('placeholder-style');

textInput.addEventListener('input', () => {
  const value = textInput.value.trim();

  if (value === '') {
    textPreview.textContent = 'Type Something...';
    textPreview.classList.add('placeholder-style');
  } else {
    textPreview.textContent = textInput.value;
    textPreview.classList.remove('placeholder-style');
  }
});
