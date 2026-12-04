const form = document.getElementById("calculator-form");

const money = (value) =>
  new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 0
  }).format(value) + " тг";

let capitalChart;

function calculateCapital() {
  const adBudget = Number(document.getElementById("adBudget").value);
  const growthPercent = Number(document.getElementById("incomeGrowth").value);
  const financialResult = Number(document.getElementById("financialResult").value);
  const initialCapital = Number(document.getElementById("initialCapital").value);

  if (![adBudget, growthPercent, financialResult, initialCapital].every(Number.isFinite)) {
    alert("Пожалуйста, проверьте введённые числа.");
    return;
  }

  const labels = ["Старт"];
  const capitalValues = [initialCapital];

  let currentCapital = initialCapital;
  let weeklyResult = financialResult;

  for (let week = 1; week <= 12; week++) {
    weeklyResult *= 1 + growthPercent / 100;
    currentCapital += weeklyResult;

    labels.push(`${week}-я неделя`);
    capitalValues.push(Math.round(currentCapital * 100) / 100);
  }

  document.getElementById("budgetOutput").textContent = money(adBudget);
  document.getElementById("growthOutput").textContent = `${growthPercent}%`;
  document.getElementById("resultOutput").textContent = money(financialResult);
  document.getElementById("capitalOutput").textContent = money(initialCapital);
  document.getElementById("finalCapital").textContent = money(currentCapital);

  if (capitalChart) {
    capitalChart.destroy();
  }

  capitalChart = new Chart(document.getElementById("capitalChart"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Капитал (тг)",
        data: capitalValues,
        borderWidth: 3,
        tension: 0.25,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: "index"
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) =>
              `Капитал: ${money(context.parsed.y)}`
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: (value) =>
              new Intl.NumberFormat("ru-RU").format(value)
          }
        }
      }
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateCapital();
});

calculateCapital();
