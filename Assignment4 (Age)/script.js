const form = document.getElementById('ageForm');
const birthDateInput = document.getElementById('birthDate');
const error = document.getElementById('error');
const status = document.getElementById('status');

const ageYears = document.getElementById('ageYears');
const ageMonths = document.getElementById('ageMonths');
const ageDays = document.getElementById('ageDays');
const totalDays = document.getElementById('totalDays');

let ageChart;

function dateOnlyFromInput(value) 
{
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function calculateAge(birth, today) 
{
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) 
  {
    months--;
    const daysInPreviousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += daysInPreviousMonth;
  }

  if (months < 0) 
  {
    years--;
    months += 12;
  }

  const elapsedDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
  return { years, months, days, elapsedDays };
}

function updateChart(years, months, days) 
{
  const values = [years, months, days];
  if (ageChart) 
  {
    ageChart.data.datasets[0].data = values;
    ageChart.update();
    return;
  }

  ageChart = new Chart(document.getElementById('ageChart'), 
  {
    type: 'bar',
    data: 
    {
      labels: ['Years', 'Months', 'Days'],
      datasets: 
      [{
        label: 'Age value',
        data: values,
        backgroundColor: ['#8179ff', '#50c5a5', '#ffb765'],
        hoverBackgroundColor: ['#6d63f5', '#2cae8b', '#f39a37'],
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 34
      }]
    },
    options: 
    {
      responsive: true,
      maintainAspectRatio: true,
      plugins: 
      {
        legend: 
        { 
          display: false 
        },
        tooltip: 
        { 
          callbacks: 
          { 
            label: 
            context => ` ${context.parsed.y}` 
          } 
        }
      },
      scales: 
      {
        y: 
        {
          beginAtZero: true,
          ticks: 
          { 
            color: '#929bad', precision: 0 
          },
          grid: 
          { 
            color: '#edf0f6', drawBorder: false 
          }
        },
        x: 
        {
          ticks: 
          { 
            color: '#59647a', font: { weight: '600' } 
          },
          grid: 
          { 
            display: false 
          }
        }
      }
    }
  });
}

function showError(message) 
{
  error.textContent = message;
  status.textContent = 'Please correct the date before calculating.';
  status.classList.add('invalid');
}

function calculate() 
{
  const value = birthDateInput.value;
  if (!value) 
  {
    showError('Please select your date of birth.');
    return;
  }

  const birth = dateOnlyFromInput(value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(birth.getTime())) 
  {
    showError('Please enter a valid date.');
    return;
  }
  if (birth > today) 
  {
    showError('Date of birth cannot be in the future.');
    return;
  }

  const result = calculateAge(birth, today);
  ageYears.textContent = result.years;
  ageMonths.textContent = result.months;
  ageDays.textContent = result.days;
  totalDays.textContent = result.elapsedDays.toLocaleString('en-US');

  updateChart(result.years, result.months, result.days);
  error.textContent = '';
  status.textContent = 'Age calculated successfully.';
  status.classList.remove('invalid');
}

form.addEventListener('submit', event => 
{
  event.preventDefault();
  calculate();
});

document.getElementById('resetBtn').addEventListener('click', () => 
{
  birthDateInput.value = '2000-12-20';
  calculate();
});

calculate();
