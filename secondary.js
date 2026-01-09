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
    message = 'Excellent! Keep dominating 🚀';
    colorClass = 'bg-green-100 text-green-800 border-green-400';
  } 
  else if (student_score >= 60 && student_score <= 69) {
    message = 'Very good. You’re close to excellence 💪';
    colorClass = 'bg-blue-100 text-blue-800 border-blue-400';
  } 
  else if (student_score >= 50 && student_score <= 59) {
    message = 'Good effort. More consistency needed 📈';
    colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-400';
  } 
  else if (student_score >= 45 && student_score <= 49) {
    message = 'Fair. You need serious revision ⚠️';
    colorClass = 'bg-orange-100 text-orange-800 border-orange-400';
  } 
  else if (student_score >= 40 && student_score <= 44) {
    message = 'Poor. Extra work required ❗';
    colorClass = 'bg-orange-100 text-orange-800 border-orange-400';
  } 
  else if (student_score >= 0 && student_score <= 39) {
    message = 'Fail. Don’t panic—start again properly 🔁';
    colorClass = 'bg-red-100 text-red-800 border-red-400';
  } 
  else {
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
    <p class="text-xl font-bold text-center">${message}</p>
  `;
});

