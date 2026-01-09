// Polytechnic / Monotechnic JS
const student_score_input = document.getElementById('student-score');
const check_grade_btn = document.getElementById('check-grade-btn');
const grade_output = document.getElementById('grade-output');

check_grade_btn.addEventListener('click', function () {
  const student_score = Number(student_score_input.value);

  let message = '';
  let colorClass = '';

  if (student_score >= 75 && student_score <= 100) {
    message = 'Grade A';
    colorClass = 'bg-green-100 text-green-800 border-green-400';
  } 
  else if (student_score >= 70 && student_score < 75) {
    message = 'Grade AB';
    colorClass = 'bg-emerald-100 text-emerald-800 border-emerald-400';
  } 
  else if (student_score >= 65 && student_score < 70) {
    message = 'Grade B';
    colorClass = 'bg-blue-100 text-blue-800 border-blue-400';
  } 
  else if (student_score >= 60 && student_score < 65) {
    message = 'Grade BC';
    colorClass = 'bg-sky-100 text-sky-800 border-sky-400';
  } 
  else if (student_score >= 55 && student_score < 60) {
    message = 'Grade C';
    colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-400';
  } 
  else if (student_score >= 50 && student_score < 55) {
    message = 'Grade CD';
    colorClass = 'bg-amber-100 text-amber-800 border-amber-400';
  } 
  else if (student_score >= 45 && student_score < 50) {
    message = 'Grade D';
    colorClass = 'bg-orange-100 text-orange-800 border-orange-400';
  } 
  else if (student_score >= 40 && student_score < 45) {
    message = 'Grade E';
    colorClass = 'bg-orange-200 text-orange-900 border-orange-500';
  } 
  else if (student_score >= 0 && student_score < 40) {
    message = 'Grade F';
    colorClass = 'bg-red-100 text-red-800 border-red-400';
  } 
  else {
    message = 'Invalid input';
    colorClass = 'bg-slate-100 text-slate-800 border-slate-400';
  }

  // Reset base styles
  grade_output.className =
    'rounded-lg p-6 min-h-[80px] flex items-center justify-center border-2 transition-all duration-300';

  // Apply grade colors
  grade_output.classList.add(...colorClass.split(' '));

  // Display result
  grade_output.innerHTML = `
    <p class="text-xl font-bold">${message}</p>
  `;
});
