// Secondary School JS
const student_score_input = document.getElementById('student-score');
// console.log(student_score_input)
const check_grade_btn = document.getElementById('check-grade-btn');
const grade_output = document.getElementById('grade-output');

check_grade_btn.addEventListener('click', function () {
  const student_score = Number(student_score_input.value);

  let message = '';
  let colorClass = '';

  if (student_score >= 70 && student_score <= 100) {
  grade = 'A';
  message = 'Excellent! Keep dominating 🚀';
  colorClass = 'bg-green-100 text-green-800 border-green-400';
} 
else if (student_score >= 60 && student_score < 70) {
  grade = 'B';
  message = 'Very good. You’re close to excellence 💪';
  colorClass = 'bg-blue-100 text-blue-800 border-blue-400';
} 
else if (student_score >= 50 && student_score < 60) {
  grade = 'C';
  message = 'Good effort. More consistency needed 📈';
  colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-400';
} 
else if (student_score >= 45 && student_score < 50) {
  grade = 'D';
  message = 'Fair. You need serious revision ⚠️';
  colorClass = 'bg-orange-100 text-orange-800 border-orange-400';
} 
else if (student_score >= 40 && student_score < 45) {
  grade = 'E';
  message = 'Poor. Extra work required ❗';
  colorClass = 'bg-orange-100 text-orange-800 border-orange-400';
} 
else if (student_score >= 0 && student_score < 40) {
  grade = 'F';
  message = 'Fail. Don’t panic—start again properly 🔁';
  colorClass = 'bg-red-100 text-red-800 border-red-400';
} 
else {
  grade = '--';
  message = 'Invalid input';
  colorClass = 'bg-slate-100 text-slate-800 border-slate-400';
}


  // Reset previous styles
  grade_output.className =
    'rounded-lg p-6 min-h-[80px] flex items-center justify-center border-2 transition-all duration-300';

  // Apply new styles, 
  grade_output.classList.add(...colorClass.split(' '));

  // Show result
  grade_output.innerHTML = `
    <div class="text-center">
    <p class="text-4xl font-extrabold mb-2">Grade: ${grade}</p>
    <p class="text-lg font-semibold">${message}</p>
  `;
});

