let result = document.getElementById('result');

function add() {
  let num1 = Number(document.getElementById('num1').value);
  let num2 = Number(document.getElementById('num2').value);
  const add = num1 + num2;

  result.value = add;
}
function subtract() {
  let num1 = Number(document.getElementById('num1').value);
  let num2 = Number(document.getElementById('num2').value);
  const subtract = num1 - num2;

  result.value = subtract;
}
function multiply() {
  let num1 = Number(document.getElementById('num1').value);
  let num2 = Number(document.getElementById('num2').value);
  const multiply = num1 * num2;

  result.value = multiply;
}
function divide() {
  let num1 = Number(document.getElementById('num1').value);
  let num2 = Number(document.getElementById('num2').value);
  const divide = num1 / num2;

  result.value = divide;
}
