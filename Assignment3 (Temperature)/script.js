const form = document.querySelector("#converterForm");
const input = document.querySelector("#tempInput");
const resetBtn = document.querySelector("#resetBtn");
const error = document.querySelector("#error");
const statusText = document.querySelector("#status");
const kelvinValue = document.querySelector("#kelvinValue");
const fahrenheitValue = document.querySelector("#fahrenheitValue");
const chartCanvas = document.querySelector("#temperatureChart");

let temperatureChart;

function formatTemperature(value) 
{
  return Number(value).toFixed(2);
}

function setStatus(message, isInvalid = false) 
{
  statusText.textContent = message;
  statusText.classList.toggle("invalid", isInvalid);
}

function updateChart(celsius, kelvin, fahrenheit) 
{
  if (typeof Chart === "undefined") 
  {
    return;
  }

  const data = [celsius, kelvin, fahrenheit];

  if (!temperatureChart) 
  {
    temperatureChart = new Chart(chartCanvas, 
    {
      type: "bar",
      data: 
      {
        labels: ["Celsius", "Kelvin", "Fahrenheit"],
        datasets: 
        [
          {
            label: "Temperature",
            data,
            backgroundColor: ["#2563eb", "#0f766e", "#f59e0b"],
            borderRadius: 6,
          },
        ],
      },
      options: 
      {
        responsive: true,
        maintainAspectRatio: false,
        plugins: 
        {
          legend: 
          {
            display: false,
          },
        },
        scales: 
        {
          y: 
          {
            beginAtZero: Math.min(...data) >= 0,
          },
        },
      },
    });
    return;
  }

  temperatureChart.data.datasets[0].data = data;
  temperatureChart.options.scales.y.beginAtZero = Math.min(...data) >= 0;
  temperatureChart.update();
}

function convertTemperature() 
{
  const celsius = Number(input.value);

  if (input.value.trim() === "" || Number.isNaN(celsius)) 
  {
    error.textContent = "Please enter a valid Celsius temperature.";
    kelvinValue.textContent = "--";
    fahrenheitValue.textContent = "--";
    setStatus("Conversion paused until a valid number is entered.", true);
    return;
  }

  const kelvin = celsius + 273.15;
  const fahrenheit = (celsius * 9) / 5 + 32;

  error.textContent = "";
  kelvinValue.textContent = formatTemperature(kelvin);
  fahrenheitValue.textContent = formatTemperature(fahrenheit);
  setStatus("Conversion complete. Your input is valid.");
  updateChart(celsius, kelvin, fahrenheit);
}

form.addEventListener("submit", (event) => 
{
  event.preventDefault();
  convertTemperature();
});

resetBtn.addEventListener("click", () => 
{
  input.value = "100";
  convertTemperature();
  input.focus();
});

convertTemperature();
