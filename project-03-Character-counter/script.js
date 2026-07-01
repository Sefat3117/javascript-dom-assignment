let inputTextArea = document.getElementById('input-textarea');
let characterCount = document.getElementById('charac-count');
let wordCount = document.getElementById('word-count');

inputTextArea.addEventListener('input', () => {
  // Counts the number of characters
  characterCount.textContent = inputTextArea.value.length;
  // Removes whitespaces from both the sides of the string
  let txt = inputTextArea.value.trim();
  // Split text at spaces into array of substrings
  // Filter empty string
  // Count length of this array
  wordCount.textContent = txt.split(/\s+/).filter((item) => item).length;
});
