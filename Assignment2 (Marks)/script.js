const form = document.getElementById('marksForm');
const errorMessage = document.getElementById('errorMessage');
const totalEl = document.getElementById('total');
const percentageEl = document.getElementById('percentage');
const averageEl = document.getElementById('average');
const statusBadge = document.getElementById('statusBadge');
const resultMessage = document.getElementById('resultMessage');

const exampleMarks = { physics: 89, chemistry: 98, maths: 87 };
let marksChart;

function getMarks() 
{
  const fields = ['physics', 'chemistry', 'maths'];
  const marks = {};
  for (const field of fields) 
    {
        const input = document.getElementById(field);
        const raw = input.value.trim();
        if (raw === '') throw new Error(`Please enter marks for ${field.charAt(0).toUpperCase() + field.slice(1)}.`);
        const value = Number(raw);
        if (!Number.isFinite(value) || !Number.isInteger(value)) 
            {
                throw new Error('Please enter whole-number marks only.');
            }
        if (value < 0) throw new Error('Marks cannot be negative.');
        if (value > 100) throw new Error('Each subject mark must be between 0 and 100.');
        marks[field] = value;
    }
  return marks;
}

function updateChart(marks) 
{
  const labels = ['Physics', 'Chemistry', 'Maths'];
  const values = [marks.physics, marks.chemistry, marks.maths];
  if (marksChart) 
  {
    marksChart.data.datasets[0].data = values;
    marksChart.update();
    return;
  }
  const ctx = document.getElementById('marksChart');
  marksChart = new Chart(ctx, 
    {
        type: 'bar',
        data: 
        {
            labels,
            datasets: 
            [{
                label: 'Marks',
                data: values,
                backgroundColor: ['#8179ff', '#50c5a5', '#ffb765'],
                hoverBackgroundColor: ['#6c63ff', '#26ad8a', '#f39a37'],
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 34
            }]
        },
    options: 
    {
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 450 },
      plugins: 
      {
        legend: { display: false },
        tooltip: { callbacks: { label: context => ` ${context.parsed.y} / 100 marks` } }
      },
      scales: 
      {
        y: 
        {
          beginAtZero: true,
          max: 100,
          ticks: { stepSize: 20, color: '#929bad', font: { family: 'DM Sans' } },
          grid: { color: '#edf0f6', drawBorder: false }
        },
        x: 
        {
          ticks: { color: '#59647a', font: { family: 'DM Sans', weight: '600' } },
          grid: { display: false }
        }
      }
    }
  });
}

function calculate(marks) 
{
  const values = Object.values(marks);
  const total = values.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 3;
  const average = total / values.length;
  const passed = values.every(mark => mark >= 35);

  totalEl.textContent = total;
  percentageEl.textContent = `${percentage.toFixed(2)}%`;
  averageEl.textContent = average.toFixed(2);
  statusBadge.textContent = passed ? 'PASS' : 'FAIL';
  statusBadge.classList.toggle('fail', !passed);
  resultMessage.classList.toggle('fail', !passed);
  resultMessage.textContent = passed
    ? 'Great work! You passed all subjects.'
    : 'You have failed one or more subjects. Each subject needs at least 35 marks.';
  updateChart(marks);
  errorMessage.textContent = '';
}

form.addEventListener('submit', event => 
{
  event.preventDefault();
  try {
    calculate(getMarks());
  } catch (error) {
    errorMessage.textContent = error.message;
  }
});

document.getElementById('resetBtn').addEventListener('click', () => 
{
  for (const [subject, mark] of Object.entries(exampleMarks)) 
  {
    document.getElementById(subject).value = mark;
  }
  calculate(exampleMarks);
});

calculate(exampleMarks);
