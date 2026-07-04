function result() {
  const markBan = Number(document.getElementById('bangla').value);
  const markEnglish = Number(document.getElementById('english').value);
  const markMath = Number(document.getElementById('math').value);
  const resultContainer = document.getElementById('result-container');
  if (markBan > 100 || markEnglish > 100 || markMath > 100) {
    alert('Marks should be 100 or below 100');
  } else {
    const totalMarks = markBan + markEnglish + markMath;
    const averageMarks = totalMarks / 3;
    if (averageMarks >= 80) {
      grade = 'A+';
    } else if (averageMarks >= 70) {
      grade = 'A';
    } else if (averageMarks >= 60) {
      grade = 'A-';
    } else if (averageMarks >= 50) {
      grade = 'B';
    } else if (averageMarks >= 40) {
      grade = 'C';
    } else if (averageMarks >= 33) {
      grade = 'D';
    } else {
      grade = 'F';
    }
    const resultP = document.createElement('p');
    resultP.classList.add('resultStyle');
    resultP.innerHTML = `Total: <span style='color:red;'>${totalMarks}</span>, Average: <span style='color:red;'>${averageMarks}</span> Grade: <span style='color:red;'>${grade}</span>`;

    resultContainer.appendChild(resultP);
  }
}
